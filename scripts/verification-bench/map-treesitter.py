#!/usr/bin/env python3
"""Map a Rust, C, JavaScript or TypeScript project for the Verification Bench
viewer (/misc/verification-bench/).

    pip install tree-sitter tree-sitter-rust tree-sitter-c tree-sitter-javascript tree-sitter-typescript
    python3 map-treesitter.py REPO --out map.json
    python3 map-treesitter.py REPO --trace-chrome trace.json --out map.json
    python3 map-treesitter.py REPO --trace-chrome vb-trace.json --binary ./app --out map.json

Writes the graph format in docs/authoring/verification-bench.md, the same one
map-python.py writes (that script is its twin for Python; each stays a single
file so it can be downloaded on its own, so the node and edge helpers are
repeated there on purpose). Only the languages whose grammar is installed are
read; --lang picks one or more (rust, c, javascript, typescript).

Classes: Rust impl blocks, traits and inline modules; JS/TS classes. C has
none, so its functions sit directly in their files.

Calls are matched by name, since none of these languages are resolved here:
- a call to a function in the same file, to self./this. in the same class, or
  to Type::method with Type in the project, is exact;
- a C call to a function defined once in the project is exact (C links by name);
- anything else that matches exactly one function in the project is drawn as
  a guess (dashed in the viewer); a name that matches several is counted in
  `unresolved`; a name the project doesn't define is someone else's code.

A recorded run comes in as Chrome trace-event JSON (--trace-chrome), which
`uftrace dump --chrome` writes for C, C++ and Rust on Linux, and which
trace-hooks.c (beside this script) writes for C on Linux and macOS. That hook
records function offsets, not names, so pass --binary to resolve them from
the program's symbol table with `nm`.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

FORMAT = "verification-bench/graph@1"
SKIP_DIRS = {"node_modules", "target", "build", "dist", "vendor", "out", "coverage", "__pycache__"}
MAX_EVENTS = 4000
# x.f() on one of these is the platform's code, never the project's, however
# unique f's name is in the project (console.log is not Cart.log).
GLOBAL_OBJECTS = {"console", "Math", "JSON", "Object", "Array", "Number", "String", "Promise", "Reflect", "Date",
                  "document", "window", "globalThis", "process", "navigator", "localStorage", "sessionStorage", "performance"}
EXTENSIONS = {
    "rust": (".rs",),
    "c": (".c", ".h"),
    "javascript": (".js", ".mjs", ".cjs", ".jsx"),
    "typescript": (".ts", ".mts", ".cts", ".tsx"),
}


def load_language(lang: str, suffix: str):
    """The tree-sitter Language for a file, or None when its grammar isn't installed."""
    from tree_sitter import Language
    try:
        if lang == "rust":
            import tree_sitter_rust as grammar
            return Language(grammar.language())
        if lang == "c":
            import tree_sitter_c as grammar
            return Language(grammar.language())
        if lang == "javascript":
            import tree_sitter_javascript as grammar
            return Language(grammar.language())
        import tree_sitter_typescript as grammar
        return Language(grammar.language_tsx() if suffix == ".tsx" else grammar.language_typescript())
    except ImportError:
        return None


def text(node) -> str:
    return node.text.decode("utf-8", errors="replace") if node is not None else ""


def lines_of(node) -> int:
    return node.end_point[0] - node.start_point[0] + 1


# ---- what counts as a definition, per language ------------------------------

def c_declarator_name(node) -> str | None:
    while node is not None:
        if node.type in ("identifier", "field_identifier"):
            return text(node)
        node = node.child_by_field_name("declarator")
    return None


def definition(lang: str, node) -> tuple[str, str, object] | None:
    """(kind, name, body) when node defines a class or function, else None."""
    t = node.type
    if lang == "rust":
        if t == "function_item":
            return "function", text(node.child_by_field_name("name")), node.child_by_field_name("body")
        if t == "impl_item":
            type_name = re.split(r"[<\s]", text(node.child_by_field_name("type")))[0]
            return "class", type_name, node.child_by_field_name("body")
        if t in ("trait_item", "mod_item") and node.child_by_field_name("body") is not None:
            return "class", text(node.child_by_field_name("name")), node.child_by_field_name("body")
        return None
    if lang == "c":
        if t == "function_definition":
            name = c_declarator_name(node.child_by_field_name("declarator"))
            return ("function", name, node.child_by_field_name("body")) if name else None
        return None
    if t in ("function_declaration", "generator_function_declaration", "method_definition"):
        return "function", text(node.child_by_field_name("name")), node.child_by_field_name("body")
    if t in ("class_declaration", "abstract_class_declaration", "class") and node.child_by_field_name("name") is not None:
        return "class", text(node.child_by_field_name("name")), node.child_by_field_name("body")
    if t in ("variable_declarator", "public_field_definition", "field_definition"):
        value = node.child_by_field_name("value")
        name = node.child_by_field_name("name") or node.child_by_field_name("property")
        if value is not None and name is not None and value.type in ("arrow_function", "function_expression", "function"):
            return "function", text(name), value.child_by_field_name("body") or value
    return None


def rust_macro_calls(token_tree) -> list[tuple[str, str, str | None]]:
    """name( … ) inside a macro's tokens, with a::b:: or self./x. in front."""
    kids = token_tree.children
    found = []
    for i, kid in enumerate(kids[:-1]):
        nxt = kids[i + 1]
        if kid.type != "identifier" or nxt.type != "token_tree" or not text(nxt).startswith("("):
            continue
        before = kids[i - 1].type if i else ""
        if before == "::" and i >= 2 and kids[i - 2].type == "identifier":
            found.append((text(kid), "path", text(kids[i - 2])))
        elif before == ".":
            found.append((text(kid), "self" if i >= 2 and text(kids[i - 2]) == "self" else "member", None))
        else:
            found.append((text(kid), "plain", None))
    return found


def call_target(lang: str, node) -> tuple[str, str, str | None] | None:
    """(name, form, qualifier) for a call: form is "plain" (f()), "self"
    (self./this.), "path" (Type::f) or "member" (x.f())."""
    if node.type == "new_expression":
        ctor = node.child_by_field_name("constructor")
        return (text(ctor), "new", None) if ctor is not None and ctor.type == "identifier" else None
    if node.type != "call_expression":
        return None
    fn = node.child_by_field_name("function")
    if fn is None:
        return None
    if fn.type == "generic_function":
        fn = fn.child_by_field_name("function")
    if fn.type == "identifier":
        return text(fn), "plain", None
    if fn.type == "scoped_identifier":
        path = fn.child_by_field_name("path")
        return text(fn.child_by_field_name("name")), "path", text(path).split("::")[-1] if path is not None else None
    if fn.type in ("field_expression", "member_expression"):
        obj = fn.child_by_field_name("value") or fn.child_by_field_name("argument") or fn.child_by_field_name("object")
        prop = fn.child_by_field_name("field") or fn.child_by_field_name("property")
        if prop is None:
            return None
        return text(prop), "self" if text(obj) in ("self", "this") else "member", text(obj)
    return None


class V0Path:
    """Rust's v0 symbol mangling (RFC 2603), read just far enough to recover a
    symbol's path: `_RNvMNtCs…_6ledger7accountNtB2_7Account3new` is
    ledger::account::Account::new. Types and generic arguments are parsed only
    to skip them. Raises ValueError on anything it doesn't follow."""

    BASIC = set("abcdefhijlmnostuvxyz") | {"p"}

    def __init__(self, symbol: str):
        if not symbol.startswith("_R"):
            raise ValueError("not v0")
        self.s = symbol[2:]
        self.i = 0
        self.depth = 0

    def peek(self) -> str:
        return self.s[self.i] if self.i < len(self.s) else ""

    def take(self) -> str:
        ch = self.peek()
        if not ch:
            raise ValueError("ran out")
        self.i += 1
        return ch

    def base62(self) -> int:
        if self.peek() == "_":
            self.i += 1
            return 0
        value = 0
        while (ch := self.take()) != "_":
            value = value * 62 + "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ".index(ch)
        return value + 1

    def decimal(self) -> int:
        start = self.i
        while self.peek().isdigit():
            self.i += 1
        if start == self.i:
            raise ValueError("expected a number")
        return int(self.s[start:self.i])

    def identifier(self) -> str:
        if self.peek() == "s":
            self.i += 1
            self.base62()
        if self.peek() == "u":
            self.i += 1
        length = self.decimal()
        if self.peek() == "_":
            self.i += 1
        word = self.s[self.i:self.i + length]
        self.i += length
        return word

    def at(self, position: int, parse):
        if self.depth > 40:
            raise ValueError("too deep")
        saved, self.i = self.i, position
        self.depth += 1
        try:
            return parse()
        finally:
            self.depth -= 1
            self.i = saved

    def path(self) -> list[str]:
        tag = self.take()
        if tag == "C":
            return [self.identifier()]
        if tag == "N":
            namespace = self.take()
            inner = self.path()
            name = self.identifier()
            return inner + [name or ("{closure}" if namespace == "C" else "")]
        if tag == "M":
            if self.peek() == "s":
                self.i += 1
                self.base62()
            self.path()
            return self.type_()
        if tag == "X":
            if self.peek() == "s":
                self.i += 1
                self.base62()
            self.path()
            own = self.type_()
            self.path()
            return own
        if tag == "Y":
            own = self.type_()
            self.path()
            return own
        if tag == "I":
            inner = self.path()
            while self.peek() != "E":
                self.generic_arg()
            self.i += 1
            return inner
        if tag == "B":
            return self.at(self.base62_index(), self.path)
        raise ValueError(f"unknown path tag {tag}")

    def base62_index(self) -> int:
        # A backref's number is a byte offset into the symbol after "_R".
        if self.peek() == "_":
            self.i += 1
            return 0
        value = 0
        while (ch := self.take()) != "_":
            value = value * 62 + "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ".index(ch)
        return value + 1

    def generic_arg(self) -> None:
        if self.peek() == "L":
            self.i += 1
            self.base62()
        elif self.peek() == "K":
            self.i += 1
            self.const()
        else:
            self.type_()

    def const(self) -> None:
        if self.peek() == "p":
            self.i += 1
            return
        if self.peek() == "B":
            self.i += 1
            self.base62_index()
            return
        self.type_()
        if self.peek() == "n":
            self.i += 1
        while self.take() != "_":
            pass

    def type_(self) -> list[str]:
        ch = self.peek()
        if ch in self.BASIC:
            self.i += 1
            return []
        if ch in "CNMXYI":
            return self.path()
        self.i += 1
        if ch == "B":
            return self.at(self.base62_index(), self.type_)
        if ch in "RQ":
            if self.peek() == "L":
                self.i += 1
                self.base62()
            return self.type_()
        if ch in "PO":
            return self.type_()
        if ch == "A":
            inner = self.type_()
            self.const()
            return inner
        if ch == "S":
            return self.type_()
        if ch == "T":
            while self.peek() != "E":
                self.type_()
            self.i += 1
            return []
        if ch == "F":
            if self.peek() == "G":
                self.i += 1
                self.base62()
            if self.peek() == "U":
                self.i += 1
            if self.peek() == "K":
                self.i += 1
                if self.peek() == "C":
                    self.i += 1
                else:
                    self.identifier()
            while self.peek() != "E":
                self.type_()
            self.i += 1
            self.type_()
            return []
        if ch == "D":
            if self.peek() == "G":
                self.i += 1
                self.base62()
            while self.peek() != "E":
                self.path()
                while self.peek() == "p":
                    self.i += 1
                    self.identifier()
                    self.type_()
            self.i += 1
            if self.peek() == "L":
                self.i += 1
                self.base62()
            return []
        raise ValueError(f"unknown type tag {ch}")


def symbol_path(raw: str) -> list[str]:
    """A symbol's path segments, from a v0-mangled or a readable name."""
    if raw.startswith("_R"):
        try:
            return [seg for seg in V0Path(raw).path() if seg]
        except (ValueError, IndexError):
            return []
    name = re.sub(r"::h[0-9a-f]{16}$", "", raw)       # Rust's legacy hash suffix
    for _ in range(3):
        name = re.sub(r"<[^<>]*>", "", name)          # generics, one level at a time
    return [seg for seg in re.split(r"::|\.", name.split("(")[0].strip()) if seg]


# ---- the map ---------------------------------------------------------------

class Mapper:
    def __init__(self, repo: Path, langs: set[str]):
        self.repo = repo
        self.langs = langs
        self.nodes: dict[str, dict] = {}
        self.edges: dict[tuple[str, str], dict] = {}
        self.unresolved = 0
        self.seen_langs: set[str] = set()
        self.calls: list[tuple[str, str, str, str, str | None, str | None]] = []  # caller, file, name, form, qualifier, class
        self.functions_by_name: dict[str, list[str]] = {}
        self.top_by_file: dict[tuple[str, str], str] = {}
        self.classes_by_name: dict[str, list[str]] = {}
        self.imports: dict[str, dict[str, tuple[str, str | None]]] = {}  # file -> local name -> (file, exported name; None for * as ns)

    def add(self, node_id: str, parent: str | None, kind: str, name: str, lines: int, line: int | None = None) -> None:
        if node_id in self.nodes:
            self.nodes[node_id]["lines"] += lines  # a second impl block for the same type, say
            return
        self.nodes[node_id] = {"id": node_id, "parent": parent, "kind": kind, "name": name, "lines": lines, **({"line": line} if line else {})}

    def ensure_dirs(self, rel: Path) -> str:
        parent = "."
        for i in range(len(rel.parts) - 1):
            dir_id = Path(*rel.parts[: i + 1]).as_posix()
            if dir_id not in self.nodes:
                self.add(dir_id, parent, "dir", rel.parts[i], 0)
            parent = dir_id
        return parent

    def scan(self) -> None:
        from tree_sitter import Parser
        self.add(".", None, "dir", self.repo.resolve().name, 0)
        parsers: dict[tuple[str, str], object] = {}
        for path in sorted(self.repo.rglob("*")):
            rel = path.relative_to(self.repo)
            lang = next((l for l in self.langs if path.suffix in EXTENSIONS[l]), None)
            if not lang or not path.is_file() or any(p in SKIP_DIRS or p.startswith(".") for p in rel.parts[:-1]):
                continue
            key = (lang, path.suffix)
            if key not in parsers:
                language = load_language(lang, path.suffix)
                parsers[key] = Parser(language) if language else None
            parser = parsers[key]
            if parser is None:
                continue
            source = path.read_bytes()
            tree = parser.parse(source)
            self.seen_langs.add(lang)
            file_id = rel.as_posix()
            self.add(file_id, self.ensure_dirs(rel), "file", rel.name, max(1, source.count(b"\n") + 1))
            if lang in ("javascript", "typescript"):
                self.imports[file_id] = self.js_imports(tree.root_node, rel)
            self.collect_calls(lang, tree.root_node, file_id, file_id, None)
            self.walk(lang, tree.root_node, file_id, file_id, None)

    JS_SUFFIXES = ("", ".ts", ".tsx", ".js", ".mjs", ".jsx", "/index.ts", "/index.tsx", "/index.js")

    def js_module_file(self, rel: Path, source: str) -> str | None:
        """The project file a relative import names, trying the usual suffixes
        (and .ts for a .js specifier, as TypeScript's ESM imports write it)."""
        if not source.startswith("."):
            return None
        base = (self.repo / rel).parent / source
        stems = [base, base.with_suffix("")] if base.suffix in (".js", ".mjs") else [base]
        for stem in stems:
            for suffix in self.JS_SUFFIXES:
                candidate = Path(str(stem) + suffix)
                if candidate.is_file():
                    return candidate.resolve().relative_to(self.repo.resolve()).as_posix()
        return None

    def js_imports(self, root, rel: Path) -> dict[str, tuple[str, str | None]]:
        found: dict[str, tuple[str, str | None]] = {}
        for stmt in root.named_children:
            if stmt.type != "import_statement":
                continue
            source = stmt.child_by_field_name("source")
            target = self.js_module_file(rel, text(source).strip("'\"`")) if source is not None else None
            if not target:
                continue
            for clause in (c for c in stmt.named_children if c.type == "import_clause"):
                for part in clause.named_children:
                    if part.type == "identifier":
                        found[text(part)] = (target, "default")
                    elif part.type == "namespace_import":
                        alias = next((c for c in part.named_children if c.type == "identifier"), None)
                        if alias is not None:
                            found[text(alias)] = (target, None)
                    elif part.type == "named_imports":
                        for spec in part.named_children:
                            name = spec.child_by_field_name("name")
                            alias = spec.child_by_field_name("alias")
                            if name is not None:
                                found[text(alias if alias is not None else name)] = (target, text(name))
        return found

    def walk(self, lang: str, node, file_id: str, container: str, class_id: str | None) -> None:
        """Finds definitions; each one's own calls are collected once, from its body."""
        for child in node.named_children:
            found = definition(lang, child)
            if not found or not found[1]:
                self.walk(lang, child, file_id, container, class_id)
                continue
            kind, name, body = found
            node_id = f"{file_id}::{name}" if container == file_id else f"{container}.{name}"
            self.add(node_id, container, kind, name, lines_of(child), child.start_point[0] + 1)
            index = self.classes_by_name if kind == "class" else self.functions_by_name
            if node_id not in index.setdefault(name, []):
                index[name].append(node_id)
            if kind == "function":
                if container == file_id:
                    self.top_by_file[(file_id, name)] = node_id
            if body is None:
                continue
            inner_class = node_id if kind == "class" else class_id
            self.collect_calls(lang, body, file_id, node_id, inner_class)
            self.walk(lang, body, file_id, node_id, inner_class)

    def collect_calls(self, lang: str, node, file_id: str, caller: str, class_id: str | None) -> None:
        """Calls in node's own code. Nested definitions are skipped: they're callers in their own right."""
        stack = [node]
        while stack:
            current = stack.pop()
            if current is not node and definition(lang, current):
                continue
            found = call_target(lang, current)
            if found:
                self.calls.append((caller, file_id, *found, class_id))
            if lang == "rust" and current.type == "token_tree":
                self.calls += [(caller, file_id, *call, class_id) for call in rust_macro_calls(current)]
            stack.extend(current.named_children)

    def resolve(self) -> None:
        for caller, file_id, name, form, qualifier, class_id in self.calls:
            target, is_guess = self.resolve_one(file_id, name, form, qualifier, class_id)
            if not target or target == caller:
                continue
            edge = self.edges.setdefault((caller, target), {"from": caller, "to": target, "count": 0})
            edge["count"] += 1
            if is_guess:
                edge["guess"] = True

    def resolve_one(self, file_id: str, name: str, form: str, qualifier: str | None, class_id: str | None) -> tuple[str | None, bool]:
        if form == "new" and name not in self.imports.get(file_id, {}):
            classes = self.classes_by_name.get(name, [])
            if len(classes) == 1:
                ctor = f"{classes[0]}.constructor"
                return (ctor if ctor in self.nodes else classes[0]), False
            return None, False
        if form == "member" and qualifier in GLOBAL_OBJECTS:
            return None, False
        if form == "self" and class_id and f"{class_id}.{name}" in self.nodes:
            return f"{class_id}.{name}", False
        if form == "path" and qualifier:
            if qualifier in ("Self", "self", "super", "crate") and class_id and f"{class_id}.{name}" in self.nodes:
                return f"{class_id}.{name}", False
            owners = [c for c in self.classes_by_name.get(qualifier, []) if f"{c}.{name}" in self.nodes]
            if len(owners) == 1:
                return f"{owners[0]}.{name}", False
        if form in ("plain", "path") and (file_id, name) in self.top_by_file:
            return self.top_by_file[(file_id, name)], False
        imported = self.imports.get(file_id, {})
        if form == "plain" and name in imported and imported[name][1]:
            target_file, exported = imported[name]
            if exported == "default":
                defaults = [n for (f, _), n in self.top_by_file.items() if f == target_file]
                return (defaults[0], False) if len(defaults) == 1 else (None, False)
            if (target_file, exported) in self.top_by_file:
                return self.top_by_file[(target_file, exported)], False
        if form == "member" and qualifier in imported and imported[qualifier][1] is None:
            target_file = imported[qualifier][0]
            if (target_file, name) in self.top_by_file:
                return self.top_by_file[(target_file, name)], False
        if form == "new" and name in imported and imported[name][1] not in (None, "default"):
            owner = [c for c in self.classes_by_name.get(imported[name][1], []) if c.startswith(imported[name][0] + "::")]
            if len(owner) == 1:
                ctor = f"{owner[0]}.constructor"
                return (ctor if ctor in self.nodes else owner[0]), False
        candidates = self.functions_by_name.get(name, [])
        if len(candidates) == 1:
            is_c = Path(file_id).suffix in EXTENSIONS["c"] and form == "plain"
            return candidates[0], not is_c
        if len(candidates) > 1:
            self.unresolved += 1
        return None, False

    # ---- a recorded run, as Chrome trace events ------------------------------

    def symbol_table(self, binary: Path) -> dict[int, str]:
        """Function offsets in the binary, for trace-hooks.c, which records offsets."""
        out = subprocess.run(["nm", "--defined-only", str(binary)], capture_output=True, text=True, check=True).stdout
        table: dict[int, str] = {}
        for line in out.splitlines():
            parts = line.split()
            if len(parts) == 3 and parts[1] in "tTwW":
                table[int(parts[0], 16)] = parts[2]
        # trace-hooks.c records offsets from where the binary was loaded. A PIE
        # binary's nm values already are offsets; a macOS one starts at the
        # __TEXT base (and names carry a leading underscore); a non-PIE Linux
        # one starts at 0x400000.
        lowest = min(table) if table else 0
        base = 0x100000000 if lowest >= 0x100000000 else 0x400000 if lowest >= 0x400000 else 0
        return {addr - base: (name[1:] if base and name.startswith("_") else name) for addr, name in table.items()}

    def project_qualifiers(self) -> set[str]:
        """Names that can stand before :: in one of the project's own symbols:
        its folders, file stems, classes and Cargo package names."""
        names = {Path(n["id"]).stem for n in self.nodes.values() if n["kind"] in ("dir", "file")}
        names |= set(self.classes_by_name)
        for cargo in self.repo.rglob("Cargo.toml"):
            match = re.search(r'^name\s*=\s*"([^"]+)"', cargo.read_text(encoding="utf-8", errors="replace"), re.M)
            if match:
                names |= {match.group(1), match.group(1).replace("-", "_")}
        return names

    def name_to_id(self, raw: str, qualifiers: set[str]) -> str | None:
        segments = symbol_path(raw)
        if not segments:
            return None
        last = segments[-1]
        if len(segments) == 1 and "c" not in self.seen_langs:
            return None  # Rust symbols always carry a path; a bare `main` is the C runtime's
        if len(segments) >= 2:
            owners = [c for c in self.classes_by_name.get(segments[-2], []) if f"{c}.{last}" in self.nodes]
            if len(owners) == 1:
                return f"{owners[0]}.{last}"
            if segments[-2] not in qualifiers:
                return None
        candidates = [c for c in self.functions_by_name.get(last, []) if "." not in c.split("::")[-1]]
        return candidates[0] if len(candidates) == 1 else None

    def trace(self, trace_file: Path, binary: Path | None, label: str) -> dict:
        data = json.loads(trace_file.read_text(encoding="utf-8"))
        raw_events = data["traceEvents"] if isinstance(data, dict) else data
        symbols = self.symbol_table(binary) if binary else {}
        spans = []
        for e in raw_events:
            if e.get("ph") == "X":
                spans += [(e["ts"], 0, "B", e), (e["ts"] + e.get("dur", 0), 1, "E", e)]
            elif e.get("ph") in ("B", "E"):
                spans.append((e["ts"], 0 if e["ph"] == "B" else 1, e["ph"], e))
        spans.sort(key=lambda s: (s[0], s[1]))
        start = spans[0][0] if spans else 0
        stacks: dict = {}
        events, ran, mapped_names = [], {}, {}
        qualifiers = self.project_qualifiers()
        for ts, _, ph, e in spans:
            stack = stacks.setdefault((e.get("pid"), e.get("tid")), [])
            if ph == "E":
                if stack:
                    stack.pop()
                continue
            raw = e.get("name", "")
            if raw.startswith("0x") and symbols:
                raw = symbols.get(int(raw, 16), raw)
            if raw not in mapped_names:
                mapped_names[raw] = self.name_to_id(raw, qualifiers)
            callee = mapped_names[raw]
            caller = next((frame for frame in reversed(stack) if frame), None)
            stack.append(callee)
            if not callee:
                continue
            ran[callee] = ran.get(callee, 0) + 1
            if len(events) < MAX_EVENTS:
                events.append([round((ts - start) / 1000, 3), caller, callee])
        end = spans[-1][0] if spans else 0
        return {"label": label, "durationMs": round((end - start) / 1000, 3), "events": events,
                "truncated": sum(ran.values()) > MAX_EVENTS, "ran": ran}

    def graph(self, name: str, spotlight: list[str], trace: dict | None) -> dict:
        for spot in spotlight:
            if spot not in self.nodes:
                sys.exit(f"map-treesitter: --spotlight {spot!r} isn't a file, folder or function id in the map")
        langs = sorted(self.seen_langs)
        out = {"format": FORMAT, "name": name, "language": langs[0] if len(langs) == 1 else " + ".join(langs),
               "generatedBy": "scripts/verification-bench/map-treesitter.py",
               "nodes": list(self.nodes.values()), "edges": sorted(self.edges.values(), key=lambda e: (e["from"], e["to"])),
               "unresolved": self.unresolved}
        if spotlight:
            out["spotlight"] = spotlight
        if trace:
            out["trace"] = trace
        return out


def run_report(graph: dict) -> str:
    """What a reader without the viewer needs: how much ran, and which of the
    claim's functions (under --spotlight) never did. Printed to stdout."""
    nodes = {n["id"]: n for n in graph["nodes"]}
    ran = graph.get("trace", {}).get("ran", {})
    functions = [i for i, n in nodes.items() if n["kind"] == "function"]
    lines = [f"ran: {sum(1 for i in functions if i in ran)} of {len(functions)} functions"]
    spots = set(graph.get("spotlight", []))
    if spots:
        def in_spot(node_id):
            while node_id is not None:
                if node_id in spots:
                    return True
                node_id = nodes[node_id]["parent"]
            return False
        claim = [i for i in functions if in_spot(i)]
        dark = [i for i in claim if i not in ran]
        lines.append(f"claim's code ({', '.join(sorted(spots))}): {len(claim) - len(dark)} of {len(claim)} functions ran")
        if dark:
            lines.append("never ran: " + ", ".join(dark[:20]) + (f" (+{len(dark) - 20} more)" if len(dark) > 20 else ""))
    if graph.get("trace", {}).get("truncated"):
        lines.append("note: the trace was truncated; counts are a lower bound")
    return "\n".join(lines)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("repo", type=Path)
    parser.add_argument("--lang", nargs="*", choices=sorted(EXTENSIONS), default=sorted(EXTENSIONS))
    parser.add_argument("--out", type=Path, default=Path("map.json"))
    parser.add_argument("--name", help="name shown in the viewer (default: the folder's name)")
    parser.add_argument("--spotlight", nargs="*", default=[], help="node ids to mark as the claim's code, e.g. src/core.rs")
    parser.add_argument("--trace-chrome", type=Path, help="a recorded run as Chrome trace-event JSON")
    parser.add_argument("--binary", type=Path, help="the program that wrote the trace, when it holds offsets (trace-hooks.c)")
    parser.add_argument("--trace-label", default="the recorded run", help="what was run, shown in the viewer")
    args = parser.parse_args()
    try:
        import tree_sitter  # noqa: F401
    except ImportError:
        sys.exit("map-treesitter: needs `pip install tree-sitter` plus a grammar per language (see the top of this file)")
    mapper = Mapper(args.repo, set(args.lang))
    mapper.scan()
    if not mapper.seen_langs:
        sys.exit("map-treesitter: found no files with an installed grammar; pip install tree-sitter-<language>")
    mapper.resolve()
    trace = mapper.trace(args.trace_chrome, args.binary, args.trace_label) if args.trace_chrome else None
    graph = mapper.graph(args.name or args.repo.resolve().name, args.spotlight, trace)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(graph, separators=(",", ":"), ensure_ascii=False) + "\n", encoding="utf-8")
    functions = sum(1 for n in mapper.nodes.values() if n["kind"] == "function")
    ran = sum(1 for node_id in (trace or {}).get("ran", {}) if mapper.nodes[node_id]["kind"] == "function")
    print(f"map-treesitter: {graph['language']}, {len(mapper.nodes)} nodes, {functions} functions, {len(mapper.edges)} calls, "
          f"{mapper.unresolved} unresolved" + (f", {ran} functions ran" if trace else "") + f" -> {args.out}", file=sys.stderr)
    if trace:
        print(run_report(graph))


if __name__ == "__main__":
    main()
