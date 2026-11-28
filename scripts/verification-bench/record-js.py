#!/usr/bin/env python3
"""Record a visit to a web page for the Verification Bench viewer.

    pip install playwright && playwright install chromium
    python3 map-treesitter.py src --out map.json
    python3 record-js.py --map map.json --url http://localhost:5173/ --scroll

Opens the page in headless Chromium and records two things through the
DevTools protocol while it loads (and, with --scroll, while it scrolls to the
bottom):

  ran     complete call counts for every function, from V8's precise coverage.
  events  the order of calls, from the CPU profiler's stack samples (every
          0.1 ms by default). Sampling misses calls shorter than the interval,
          so the replay shows most of the calls, not all; the counts are exact.

Each JavaScript function is matched back to a function in the map by its file
and name. Unbundled scripts match by URL path. Bundles must be built without
minifying, so names survive, and need esbuild's per-module path comments
(`// src/widgets/menu.ts`), which esbuild writes whenever it doesn't minify;
other bundlers need their source maps turned into the same comments first.
Anything that can't be matched is counted, not guessed.

Writes the map again with the recording as its `trace` (--out, default: over
--map), or with --trace-only just {"format": "verification-bench/trace@1",
"trace": {...}}, for a page that offers several recordings of one map.
Prints the same run report as the other mappers.
"""
from __future__ import annotations

import argparse
import bisect
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

MAX_EVENTS = 4000
MODULE_COMMENT = re.compile(r"^[ \t]*// (?:[\w-]+:)?(\S+\.(?:ts|tsx|js|jsx|mjs|cjs))[ \t]*$", re.M)
ESBUILD_SUFFIX = re.compile(r"(\D)\d+$")  # esbuild renames a clashing `init` to `init2`


class Matcher:
    """Finds the map's function for a (script, offset, function name)."""

    def __init__(self, graph: dict):
        self.files = [n["id"] for n in graph["nodes"] if n["kind"] == "file"]
        self.functions: dict[str, list[tuple[int, str, str]]] = defaultdict(list)  # file -> (line, name, id)
        for n in graph["nodes"]:
            if n["kind"] == "function" and "::" in n["id"]:
                self.functions[n["id"].split("::", 1)[0]].append((n.get("line") or 0, n["name"], n["id"]))
        self.scripts: dict[str, dict] = {}
        self.unmatched = 0

    def file_for_path(self, path: str) -> str | None:
        path = path.split("?", 1)[0].split("#", 1)[0]
        best = None
        for f in self.files:
            if (path == f or path.endswith("/" + f)) and (best is None or len(f) > len(best)):
                best = f
        return best

    def add_script(self, script_id: str, url: str, source: str) -> None:
        line_starts = [0] + [m.end() for m in re.finditer(r"\n", source)]
        marks = [(m.start(), self.file_for_path(m.group(1))) for m in MODULE_COMMENT.finditer(source)]
        if not marks:
            marks = [(0, self.file_for_path(re.sub(r"^\w+://[^/]+", "", url)))]
        self.scripts[script_id] = {"lines": line_starts, "marks": marks, "offsets": [m[0] for m in marks]}

    def offset_of(self, script_id: str, line: int, column: int) -> int | None:
        s = self.scripts.get(script_id)
        if not s or line >= len(s["lines"]):
            return None
        return s["lines"][line] + column

    def match(self, script_id: str, offset: int, name: str) -> str | None:
        s = self.scripts.get(script_id)
        if not s or not name:
            return None
        i = bisect.bisect_right(s["offsets"], offset) - 1
        if i < 0 or not s["marks"][i][1]:
            return None
        file = s["marks"][i][1]
        short = name.split(".")[-1].removeprefix("get ").removeprefix("set ")
        candidates = [c for c in self.functions[file] if c[1] == short]
        if not candidates:
            plain = ESBUILD_SUFFIX.sub(r"\1", short)
            candidates = [c for c in self.functions[file] if c[1] == plain]
        if not candidates:
            self.unmatched += 1
            return None
        if len(candidates) == 1:
            return candidates[0][2]
        # Same name twice in one file: take the one nearest where it sits in
        # the module (esbuild drops types, so lines drift, but order holds).
        mark_line = bisect.bisect_right(s["lines"], s["marks"][i][0])
        here = bisect.bisect_right(s["lines"], offset) - mark_line
        return min(candidates, key=lambda c: abs(c[0] - here))[2]


def record(graph: dict, url: str, scroll: bool, wait_s: float, interval_us: int) -> dict:
    from playwright.sync_api import sync_playwright

    matcher = Matcher(graph)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        cdp = page.context.new_cdp_session(page)
        parsed: dict[str, str] = {}
        cdp.on("Debugger.scriptParsed", lambda e: parsed.__setitem__(e["scriptId"], e.get("url", "")))
        cdp.send("Debugger.enable")
        cdp.send("Profiler.enable")
        cdp.send("Profiler.setSamplingInterval", {"interval": interval_us})
        cdp.send("Profiler.startPreciseCoverage", {"callCount": True, "detailed": False})
        cdp.send("Profiler.start")
        page.goto(url, wait_until="load")
        if scroll:
            for _ in range(60):
                at_bottom = page.evaluate("() => { window.scrollBy(0, innerHeight * 0.8); return innerHeight + scrollY >= document.body.scrollHeight - 2; }")
                page.wait_for_timeout(250)
                if at_bottom:
                    break
        page.wait_for_timeout(int(wait_s * 1000))
        profile = cdp.send("Profiler.stop")["profile"]
        coverage = cdp.send("Profiler.takePreciseCoverage")["result"]
        for script_id, script_url in parsed.items():
            if script_url.startswith(("http", "file")):
                try:
                    matcher.add_script(script_id, script_url, cdp.send("Debugger.getScriptSource", {"scriptId": script_id})["scriptSource"])
                except Exception:  # noqa: BLE001 - a script gone with its frame
                    pass
        browser.close()

    ran: dict[str, int] = defaultdict(int)
    for script in coverage:
        for fn in script["functions"]:
            node_id = matcher.match(script["scriptId"], fn["ranges"][0]["startOffset"], fn["functionName"])
            if node_id and fn["ranges"][0]["count"]:
                ran[node_id] += fn["ranges"][0]["count"]

    nodes = {n["id"]: n for n in profile["nodes"]}
    parent = {c: n["id"] for n in profile["nodes"] for c in n.get("children", [])}
    frame_cache: dict[int, str | None] = {}

    def frame(node_id: int) -> str | None:
        if node_id not in frame_cache:
            cf = nodes[node_id]["callFrame"]
            offset = matcher.offset_of(cf["scriptId"], cf["lineNumber"], cf["columnNumber"])
            frame_cache[node_id] = None if offset is None else matcher.match(cf["scriptId"], offset, cf["functionName"])
        return frame_cache[node_id]

    def stack(node_id: int) -> list[str]:
        out: list[str] = []
        while node_id is not None:
            f = frame(node_id)
            if f and (not out or out[-1] != f):
                out.append(f)
            node_id = parent.get(node_id)
        return out[::-1]

    events: list[list] = []
    seen = 0
    prev: list[str] = []
    t_us = 0
    for sample, delta in zip(profile["samples"], profile["timeDeltas"]):
        t_us += delta
        now = stack(sample)
        k = 0
        while k < min(len(prev), len(now)) and prev[k] == now[k]:
            k += 1
        for d in range(k, len(now)):
            seen += 1
            if len(events) < MAX_EVENTS:
                events.append([round(t_us / 1000, 3), now[d - 1] if d else None, now[d]])
        prev = now
    for _, _, callee in events:  # a sampled call that coverage somehow missed
        ran[callee] = max(ran[callee], 1)
    what = "a visit to " + url + (", scrolled to the bottom" if scroll else "")
    return {
        "label": what,
        "durationMs": round(t_us / 1000, 3),
        "events": events,
        "truncated": seen > MAX_EVENTS,
        "ran": dict(ran),
        "sampled": f"call order sampled every {interval_us / 1000:g} ms; counts are exact",
        "unmatched": matcher.unmatched,
    }


def run_report(graph: dict) -> str:
    """How much ran, and which of the claim's functions (under --spotlight) never did."""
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
    return "\n".join(lines)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--map", type=Path, required=True, help="a map from map-treesitter.py of the page's source")
    parser.add_argument("--url", required=True)
    parser.add_argument("--out", type=Path, help="where to write (default: over --map)")
    parser.add_argument("--scroll", action="store_true", help="scroll to the bottom after load, so lazy widgets wake")
    parser.add_argument("--wait", type=float, default=1.5, help="seconds to keep recording at the end")
    parser.add_argument("--interval", type=int, default=100, help="sampling interval in microseconds")
    parser.add_argument("--label", help="what the viewer calls this run")
    parser.add_argument("--trace-only", action="store_true", help="write only the recording, not the map")
    args = parser.parse_args()
    graph = json.loads(args.map.read_text(encoding="utf-8"))
    trace = record(graph, args.url, args.scroll, args.wait, args.interval)
    if args.label:
        trace["label"] = args.label
    graph["trace"] = trace
    out = args.out or args.map
    payload = {"format": "verification-bench/trace@1", "trace": trace} if args.trace_only else graph
    out.write_text(json.dumps(payload, separators=(",", ":"), ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"record-js: {len(trace['events'])} sampled calls{' (cut short)' if trace['truncated'] else ''}, "
          f"{trace['unmatched']} functions it couldn't match -> {out}", file=sys.stderr)
    print(run_report(graph))


if __name__ == "__main__":
    main()
