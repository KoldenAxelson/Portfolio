#!/usr/bin/env python3
"""Render a card-style motion graphic (one HTML page: SVG + CSS animations) to
a GIF and an MP4 for a LinkedIn post.

    python3 scripts/social/render-motion.py scripts/social/motion/<slug>.html \
        --seconds 10 --out static/social/media/<slug>

Every CSS animation on the page is paused and seeked to each frame's time, so
frames are exact whatever the machine's speed. Needs Playwright with Chromium
(see map-site.py for the .venv setup), Pillow, and ffmpeg for the MP4 (the
GIF is made without it if ffmpeg is missing).
"""
from __future__ import annotations

import argparse
import shutil
import subprocess
import tempfile
from pathlib import Path

SEEK = "(ms) => { for (const a of document.getAnimations()) { a.pause(); a.currentTime = ms; } }"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("page", type=Path)
    parser.add_argument("--seconds", type=float, default=10)
    parser.add_argument("--out", type=Path, required=True, help="output path without extension")
    parser.add_argument("--size", type=int, default=1080, help="the page's square size in px")
    parser.add_argument("--gif-size", type=int, default=720, help="GIF width; smaller keeps it under LinkedIn's limits")
    parser.add_argument("--fps", type=int, default=30, help="MP4 frame rate; the GIF uses half")
    args = parser.parse_args()
    from playwright.sync_api import sync_playwright
    from PIL import Image

    args.out.parent.mkdir(parents=True, exist_ok=True)
    frames = int(args.seconds * args.fps)
    with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": args.size, "height": args.size})
        page.goto(args.page.resolve().as_uri())
        page.wait_for_timeout(300)
        for i in range(frames):
            page.evaluate(SEEK, i * 1000 / args.fps)
            page.screenshot(path=f"{tmp}/f{i:04d}.png")
        browser.close()
        if shutil.which("ffmpeg"):
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(args.fps), "-i", f"{tmp}/f%04d.png",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
                            "-movflags", "+faststart", str(args.out.with_suffix(".mp4"))], check=True)
        # GIF: every other frame, resized, one shared palette so colours don't flicker.
        picked = [Image.open(f"{tmp}/f{i:04d}.png").convert("RGB").resize((args.gif_size, args.gif_size), Image.LANCZOS)
                  for i in range(0, frames, 2)]
        palette = picked[len(picked) * 3 // 4].quantize(colors=64, method=Image.Quantize.MEDIANCUT)
        gif = [f.quantize(palette=palette, dither=Image.Dither.NONE) for f in picked]
        gif[0].save(args.out.with_suffix(".gif"), save_all=True, append_images=gif[1:], loop=0,
                    duration=int(2000 / args.fps), optimize=True, disposal=1)
    for ext in (".gif", ".mp4"):
        f = args.out.with_suffix(ext)
        if f.exists():
            print(f"{f}: {f.stat().st_size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
