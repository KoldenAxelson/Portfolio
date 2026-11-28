#!/usr/bin/env python3
"""Map a Python project for the Verification Bench viewer (/misc/verification-bench/).

    python3 scripts/verification-bench/map-python.py REPO --out map.json
    python3 scripts/verification-bench/map-python.py REPO --run bench.run_benchmark --out map.json
    python3 scripts/verification-bench/map-python.py REPO --run main.py ARGS... --spotlight pkg/core.py

Writes the graph format the viewer reads (docs/authoring/verification-bench.md):
folders, files, classes and functions as nested nodes; the calls between them
that reading the code can find; and, with --run, every call into the project's
own code while it actually ran. --run takes a module (dotted) or a .py file,
run from REPO as the working directory, with any arguments after it.

Honest gaps: a call the code doesn't pin down (a method on a variable whose
type isn't known) links only if exactly one method in the project has that
name, and the edge is marked as a guess; anything else is counted in
`unresolved`. Standard library only, and nothing leaves the machine: open the
file on the page.
"""
from __future__ import annotations

import argparse
import ast
import builtins
import json
import os
import runpy
import sys
import time
from pathlib import Path

FORMAT = "verification-bench/graph@1"
SKIP_DIRS = {"__pycache__", "venv", "node_modules", "build", "dist", "site-packages"}
MAX_EVENTS = 4000
BUILTIN_NAMES = set(dir(builtins))


def is_skipped(rel: Path) -> bool:
    return any(part in SKIP_DIRS or part.startswith(".") for part in rel.parts[:-1])


def module_name(rel: Path) -> str:
    parts = list(rel.with_suffix("").parts)
    if parts[-1] == "__init__":
        parts.pop()
    return ".".join(parts)


class FileIndex:
    """One file's definitions and imports, enough to resolve its calls."""

    def __init__(self, rel: Path, tree: ast.Module):
        self.rel = rel
        self.id = rel.as_posix()
        self.module = module_name(rel)
        self.is_package = rel.name == "__init__.py"
        self.tree = tree
        self.top: dict[str, str] = {}      # top-level name -> node id
        self.aliases: dict[str, tuple[str, str | None]] = {}  # name -> (module, symbol or None)


class Mapper:
    def __init__(self, repo: Path):
        self.repo = repo
        self.nodes: dict[str, dict] = {}
        self.files: dict[str, FileIndex] = {}
        self.by_module: dict[str, FileIndex] = {}
        self.methods: dict[str, list[str]] = {}  # method name -> ids, for unique-name guesses
        self.code_ids: dict[tuple[str, int], str] = {}  # (abs file, first line) -> id, for the tracer
        self.edges: dict[tuple[str, str], dict] = {}
        self.unresolved = 0

    # ---- nodes -------------------------------------------------------------

    def add(self, node_id: str, parent: str | None, kind: str, name: str, lines: int, line: int | None = None) -> None:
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
        self.add(".", None, "dir", self.repo.resolve().name, 0)
        for path in sorted(self.repo.rglob("*.py")):
            rel = path.relative_to(self.repo)
            if is_skipped(rel):
                continue
            source = path.read_text(encoding="utf-8", errors="replace")
            try:
                tree = ast.parse(source, filename=str(path))
            except SyntaxError:
                continue
            index = FileIndex(rel, tree)
            self.files[index.id] = index
            self.by_module[index.module] = index
            self.add(index.id, self.ensure_dirs(rel), "file", rel.name, max(1, source.count("\n") + 1))
            self.scan_defs(index, tree.body, index.id, None, str(path.resolve()))
            self.scan_imports(index)

    def scan_defs(self, index: FileIndex, body: list[ast.stmt], parent: str, class_name: str | None, abs_path: str) -> None:
        for stmt in body:
            if not isinstance(stmt, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
                continue
            parent_node = self.nodes[parent]
            prefix = parent if parent_node["kind"] != "file" else index.id + "::"
            node_id = f"{prefix}.{stmt.name}" if parent_node["kind"] != "file" else f"{prefix}{stmt.name}"
            kind = "class" if isinstance(stmt, ast.ClassDef) else "function"
            lines = (stmt.end_lineno or stmt.lineno) - stmt.lineno + 1
            self.add(node_id, parent, kind, stmt.name, lines, stmt.lineno)
            first = stmt.decorator_list[0].lineno if stmt.decorator_list else stmt.lineno
            self.code_ids[(abs_path, first)] = node_id
            if parent == index.id:
                index.top[stmt.name] = node_id
            if kind == "function" and parent_node["kind"] == "class":
                self.methods.setdefault(stmt.name, []).append(node_id)
            self.scan_defs(index, stmt.body, node_id, stmt.name if kind == "class" else class_name, abs_path)

    def scan_imports(self, index: FileIndex) -> None:
        package = index.module if index.is_package else index.module.rpartition(".")[0]
        for stmt in ast.walk(index.tree):
            if isinstance(stmt, ast.Import):
                for alias in stmt.names:
                    index.aliases[alias.asname or alias.name.split(".")[0]] = (alias.name if alias.asname else alias.name.split(".")[0], None)
            elif isinstance(stmt, ast.ImportFrom):
                base = stmt.module or ""
                if stmt.level:
                    anchor = package.split(".") if package else []
                    anchor = anchor[: len(anchor) - (stmt.level - 1)] if stmt.level > 1 else anchor
                    base = ".".join([*anchor, *([base] if base else [])])
                for alias in stmt.names:
                    if f"{base}.{alias.name}" in self.module_names():
                        index.aliases[alias.asname or alias.name] = (f"{base}.{alias.name}", None)
                    else:
                        index.aliases[alias.asname or alias.name] = (base, alias.name)

    def module_names(self) -> set[str]:
        return {module_name(Path(file_id)) for file_id in self.files} | set(self.by_module)

    # ---- calls -------------------------------------------------------------

    def resolve_symbol(self, module: str, name: str, depth: int = 4) -> str | None:
        index = self.by_module.get(module)
        if not index or depth == 0:
            return None
        if name in index.top:
            return index.top[name]
        if name in index.aliases:
            target_module, symbol = index.aliases[name]
            return self.resolve_symbol(target_module, symbol, depth - 1) if symbol else None
        return None

    def callable_id(self, node_id: str | None) -> str | None:
        """A class used as a call means its constructor, when it has one."""
        if node_id and self.nodes[node_id]["kind"] == "class":
            return self.nodes.get(f"{node_id}.__init__", {}).get("id", node_id)
        return node_id

    def resolve_call(self, index: FileIndex, func: ast.expr, class_id: str | None) -> tuple[str | None, bool]:
        if isinstance(func, ast.Name):
            name = func.id
            if name in index.top:
                return self.callable_id(index.top[name]), False
            if name in index.aliases:
                module, symbol = index.aliases[name]
                return (self.callable_id(self.resolve_symbol(module, symbol)) if symbol else None), False
            if name not in BUILTIN_NAMES and name in self.methods:
                self.unresolved += 1
            return None, False
        if isinstance(func, ast.Attribute):
            attr = func.attr
            if isinstance(func.value, ast.Name):
                if func.value.id in ("self", "cls") and class_id and f"{class_id}.{attr}" in self.nodes:
                    return f"{class_id}.{attr}", False
                alias = index.aliases.get(func.value.id)
                if alias and alias[1] is None:
                    return self.callable_id(self.resolve_symbol(alias[0], attr)), False
            candidates = self.methods.get(attr, [])
            if len(candidates) == 1:
                return candidates[0], True
            if len(candidates) > 1:
                self.unresolved += 1
        return None, False

    def scan_calls(self) -> None:
        for index in self.files.values():
            self.walk_calls(index, index.tree.body, index.id, None)

    def walk_calls(self, index: FileIndex, body: list[ast.stmt], caller: str, class_id: str | None) -> None:
        for stmt in body:
            if isinstance(stmt, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
                child = f"{caller}.{stmt.name}" if self.nodes[caller]["kind"] != "file" else f"{index.id}::{stmt.name}"
                is_class = isinstance(stmt, ast.ClassDef)
                self.walk_calls(index, stmt.body, child, child if is_class else class_id)
                continue
            for node in ast.walk(stmt):
                if not isinstance(node, ast.Call):
                    continue
                target, is_guess = self.resolve_call(index, node.func, class_id)
                if not target or target == caller:
                    continue
                edge = self.edges.setdefault((caller, target), {"from": caller, "to": target, "count": 0})
                edge["count"] += 1
                if is_guess:
                    edge["guess"] = True

    # ---- the run -----------------------------------------------------------

    def trace(self, target: str, args: list[str]) -> dict:
        repo = str(self.repo.resolve())
        file_ids = {str((self.repo / Path(fid)).resolve()): fid for fid in self.files}
        events: list[list] = []
        ran: dict[str, int] = {}
        start = time.perf_counter()

        def frame_id(frame) -> str | None:
            code = frame.f_code
            if code.co_name == "<module>":
                return file_ids.get(code.co_filename)
            return self.code_ids.get((code.co_filename, code.co_firstlineno))

        def profile(frame, event, _arg):
            if event != "call":
                return
            callee = frame_id(frame)
            if not callee:
                return
            caller, back = None, frame.f_back
            while back is not None and caller is None:
                caller = frame_id(back)
                back = back.f_back
            ran[callee] = ran.get(callee, 0) + 1
            if len(events) < MAX_EVENTS:
                events.append([round((time.perf_counter() - start) * 1000, 3), caller, callee])

        old_cwd, old_argv = os.getcwd(), sys.argv
        sys.path.insert(0, repo)
        os.chdir(repo)
        sys.argv = [target, *args]
        sys.setprofile(profile)
        try:
            if target.endswith(".py"):
                runpy.run_path(target, run_name="__main__")
            else:
                runpy.run_module(target, run_name="__main__", alter_sys=True)
        except SystemExit:
            pass
        finally:
            sys.setprofile(None)
            os.chdir(old_cwd)
            sys.argv = old_argv
        duration = round((time.perf_counter() - start) * 1000, 3)
        return {"label": " ".join(["python3", "-m" if not target.endswith(".py") else "", target, *args]).replace("  ", " "),
                "durationMs": duration, "events": events, "truncated": sum(ran.values()) > MAX_EVENTS, "ran": ran}

    def graph(self, name: str, spotlight: list[str], trace: dict | None) -> dict:
        for spot in spotlight:
            if spot not in self.nodes:
                sys.exit(f"map-python: --spotlight {spot!r} isn't a file, folder or function id in the map")
        out = {"format": FORMAT, "name": name, "language": "python", "generatedBy": "scripts/verification-bench/map-python.py",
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
    parser.add_argument("--run", help="module (dotted) or .py file to run and trace, from the repo folder")
    parser.add_argument("--out", type=Path, default=Path("map.json"))
    parser.add_argument("--name", help="name shown in the viewer (default: the folder's name)")
    parser.add_argument("--spotlight", nargs="*", default=[], help="node ids to mark as the claim's code, e.g. pkg/core.py")
    args, rest = parser.parse_known_args()
    sys.dont_write_bytecode = True
    mapper = Mapper(args.repo)
    mapper.scan()
    mapper.scan_calls()
    trace = mapper.trace(args.run, rest) if args.run else None
    graph = mapper.graph(args.name or args.repo.resolve().name, args.spotlight, trace)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(graph, separators=(",", ":"), ensure_ascii=False) + "\n", encoding="utf-8")
    ran = sum(1 for node_id in (trace or {}).get("ran", {}) if mapper.nodes[node_id]["kind"] == "function")
    functions = sum(1 for n in mapper.nodes.values() if n["kind"] == "function")
    print(f"map-python: {len(mapper.nodes)} nodes, {len(mapper.edges)} calls, {mapper.unresolved} unresolved"
          + (f", {ran} of {functions} functions ran" if trace else "") + f" -> {args.out}", file=sys.stderr)
    if trace:
        print(run_report(graph))


if __name__ == "__main__":
    main()
