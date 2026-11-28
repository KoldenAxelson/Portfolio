#!/usr/bin/env python3
"""Map this site's own scripts and record real visits to it, for
/misc/this-site-mapped/.

    make bench-site            # or: python3 scripts/verification-bench/map-site.py --bin bin

Needs tree-sitter and Playwright, which a Homebrew Python won't install
system-wide, so keep them in the repo's .venv/ (gitignored). Once:
    python3 -m venv .venv
    .venv/bin/pip install playwright tree-sitter tree-sitter-javascript tree-sitter-typescript
    .venv/bin/playwright install chromium
Then: make bench-site PYTHON=.venv/bin/python
Every step runs with the Python that started this script.

1. Maps assets/scripts with map-treesitter.py into
   static/verification-bench/site/map.json.
2. Builds a throwaway copy of the site with every `"minify" true` in layouts/
   turned off, so function names and esbuild's per-module path comments
   survive. The repo itself isn't touched.
3. Serves that copy on localhost and records each visit listed in
   data/verification-bench/site-visits.yaml with record-js.py, into
   static/verification-bench/site/<slug>.json.

The map and its recordings are made together: rerun this after the site's
scripts change, or the recordings point at functions the map no longer has.
"""
from __future__ import annotations

import argparse
import functools
import http.server
import os
import re
import shutil
import subprocess
import sys
import tempfile
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HERE = ROOT / "scripts" / "verification-bench"
OUT = ROOT / "static" / "verification-bench" / "site"
VISITS = ROOT / "data" / "verification-bench" / "site-visits.yaml"
SKIP = shutil.ignore_patterns(".git", "public", "resources", "node_modules", "_to_delete", "downloads", ".DS_Store")


def visits() -> list[dict]:
    """The `- slug:` entries of site-visits.yaml (stdlib only, so read by line)."""
    out: list[dict] = []
    for line in VISITS.read_text().splitlines():
        m = re.match(r'^(-?)\s*(\w+):\s*"?(.*?)"?\s*$', line)
        if not m or line.lstrip().startswith("#"):
            continue
        if m.group(1):
            out.append({})
        if out:
            out[-1][m.group(2)] = m.group(3)
    return out


def build_unminified(bin_dir: Path, into: Path) -> Path:
    shutil.copytree(ROOT, into, ignore=SKIP, symlinks=True)
    for path in (into / "layouts").rglob("*.html"):
        text = path.read_text(encoding="utf-8")
        if '"minify" true' in text:
            path.write_text(text.replace('"minify" true', '"minify" false'), encoding="utf-8")
    subprocess.run([str(bin_dir / "tailwindcss"), "-i", "assets/css/main.css", "-o", "assets/css/app.css", "--minify"],
                   cwd=into, check=True, capture_output=True)
    public = into / "public"
    subprocess.run([str(bin_dir / "hugo"), "-d", str(public), "--quiet"], cwd=into, check=True)
    return public


def serve(folder: Path) -> tuple[http.server.ThreadingHTTPServer, int]:
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(folder))
    handler.log_message = lambda *a, **k: None  # type: ignore[assignment]
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, server.server_address[1]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--bin", type=Path, default=ROOT / "bin", help="folder with the hugo and tailwindcss binaries")
    args = parser.parse_args()
    bin_dir = args.bin if args.bin.is_absolute() else ROOT / args.bin
    OUT.mkdir(parents=True, exist_ok=True)
    site_map = OUT / "map.json"
    py = sys.executable
    subprocess.run([py, str(HERE / "map-treesitter.py"), str(ROOT / "assets" / "scripts"),
                    "--name", "wrightfunctions.com", "--out", str(site_map)], check=True)
    with tempfile.TemporaryDirectory(prefix="vb-site-") as tmp:
        print("map-site: building an unminified copy of the site…", file=sys.stderr)
        public = build_unminified(bin_dir, Path(tmp) / "site")
        server, port = serve(public)
        try:
            for visit in visits():
                subprocess.run([py, str(HERE / "record-js.py"), "--map", str(site_map),
                                "--url", f"http://127.0.0.1:{port}{visit['path']}", "--scroll", "--trace-only",
                                "--label", f"a visit to {visit['label']}", "--out", str(OUT / f"{visit['slug']}.json")],
                               check=True)
        finally:
            server.shutdown()
    print(f"map-site: wrote {OUT.relative_to(ROOT)}/", file=sys.stderr)


if __name__ == "__main__":
    os.environ.setdefault("PYTHONDONTWRITEBYTECODE", "1")
    main()
