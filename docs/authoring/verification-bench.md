# Verification Bench: the map format

The viewer on /misc/verification-bench/ draws any codebase from one JSON file.
Every extractor (scripts/verification-bench/map-*.py) writes this format, so
the viewer never needs to know the language. A map is made on the machine that
has the code and opened on the page by dropping the file; nothing is uploaded.

```json
{
  "format": "verification-bench/graph@1",
  "name": "TurboSort",
  "language": "python",
  "generatedBy": "scripts/verification-bench/map-python.py",
  "nodes": [
    { "id": ".", "parent": null, "kind": "dir", "name": "turbosort-repo", "lines": 0 },
    { "id": "turbosort/core.py", "parent": "turbosort", "kind": "file", "name": "core.py", "lines": 43 },
    { "id": "turbosort/core.py::turbo_sort", "parent": "turbosort/core.py", "kind": "function", "name": "turbo_sort", "lines": 10, "line": 6 }
  ],
  "edges": [ { "from": "…::turbo_sort", "to": "…::merge_all", "count": 1, "guess": false } ],
  "unresolved": 0,
  "spotlight": ["turbosort/core.py"],
  "trace": {
    "label": "python3 -m bench.run_benchmark",
    "durationMs": 77.0,
    "events": [[1.25, null, "bench/__init__.py"], [2.08, "bench/run_benchmark.py", "bench/datasets.py"]],
    "truncated": false,
    "ran": { "bench/harness.py::fast_sort": 15 }
  }
}
```

- **nodes** form one tree through `parent`; exactly one root has `parent: null`.
  `kind` is `dir`, `file`, `class` or `function` (a method is a function whose
  parent is a class). A language without classes simply has none; one with
  modules or impl blocks maps them to `class`. `lines` sizes the bubble.
- **edges** are calls found by reading the code. `guess: true` means the
  extractor linked a call it couldn't pin down (by a unique method name); the
  viewer dashes it. `unresolved` counts calls it couldn't link at all. A map
  with honest gaps beats one that looks complete.
- **spotlight** (optional) marks the code a claim rests on. After a replay the
  viewer reports whether any of it ran.
- **trace** (optional) is a real run: `events` are `[ms since start, caller,
  callee]` in order, with `caller: null` for the entry point. A file as callee
  means its top-level code ran (an import). `ran` counts every call even when
  `events` was cut short (`truncated`).

## The extractors

| Script | Reads | Records a run with |
|---|---|---|
| `scripts/verification-bench/map-python.py` | Python (standard library only) | `--run`: Python's own profiler hook, every call into the project |
| `scripts/verification-bench/map-treesitter.py` | Rust, C, JavaScript, TypeScript (needs `pip install tree-sitter` and one grammar per language) | `--trace-chrome`: Chrome trace-event JSON, from `uftrace dump --chrome` (C, Rust on Linux) or `trace-hooks.c` (C on Linux and macOS, with `--binary`) |
| `scripts/verification-bench/record-js.py` | (records only, into a map-treesitter map) | A page visit in headless Chromium (Playwright): exact call counts from V8's precise coverage, call order from CPU-profile stack samples (0.1 ms). Needs an unminified build with esbuild's per-module path comments, or unbundled scripts |

Each script is a single file so it can be downloaded on its own; the node and
edge helpers are repeated in both on purpose, and both write this format.

How calls are matched, from most to least certain: Python imports are
followed; JS/TS relative imports are followed; Rust `Type::f` and `Self::f`
resolve when the type is in the project; C links by name, so a function
defined once is exact. Anything else that matches exactly one function by
name is a `guess`; a name with several matches counts in `unresolved`; calls
on platform globals (`console.log`, `Math.max`) never match project code.
Calls inside Rust macros (`println!(…)`) are read from the macro's tokens.

Trace names are matched the same way. Rust's v0-mangled symbols are decoded
in the script, and a name whose path doesn't belong to the project (`Vec::new`)
never lands on a project function that happens to share its last name.
JavaScript runs are matched by file (esbuild's `// path/to/file.ts` comments,
or the script's URL) and function name. A named helper nested inside another
function isn't in the map, so it's counted and its samples land on the
function around it. `--trace-only` writes `{"format":
"verification-bench/trace@1", "trace": {...}}` without the map, for a page
that offers several recordings of one map (/misc/this-site-mapped/, made by
`scripts/verification-bench/map-site.py`, `make bench-site`).


## The tool belt

The skills on the page live in `scripts/verification-bench/skills/<name>/SKILL.md`
and are listed, in shelf order, in `data/verification-bench/skills.yaml`.
`make bench-skills` (also run by `make build` and the deploy workflow) checks
that the two agree, that each frontmatter `name` matches its folder, that each
description is third person and says when to use it, and that no SKILL.md
reaches 500 lines. It then writes `<name>.zip` per skill and `tool-belt.zip`
into `static/downloads/verification-bench/`. `map-codebase.zip` also carries
the mappers in its `scripts/` folder. To add a skill: write the folder, add
the shelf entry, run `make bench-skills`.
