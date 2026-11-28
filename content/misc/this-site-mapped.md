---
# ── Page front matter ────────────────────────────────────────────────────────
# The Verification Bench viewer pointed at this site's own scripts, with real
# recorded visits to replay. On the "Play with it" shelf; the tools behind it
# are on /misc/verification-bench/.
# Data: static/verification-bench/site/ (map + one recording per visit in
# data/verification-bench/site-visits.yaml), all made by `make bench-site`
# (scripts/verification-bench/map-site.py). Rerun it after the scripts change.
# Viewer: layouts/shortcodes/verification-bench/site-viewer.html.
# ─────────────────────────────────────────────────────────────────────────────
title: "This Site, Mapped"
description: "Every function in this site's scripts as a bubble, with real recorded visits to its pages replayed along the calls: see which code actually runs when a page loads."
blurb: "Every function behind this site as a bubble. Pick a page and watch which ones run when it loads."
icon: "eye"
group: "play"
prose: true
---

Every function in this site's scripts is a bubble. Pick a page and watch
which of them run when it loads.

{{< verification-bench/site-viewer >}}

## What you're looking at

- **Bubbles** are folders, files and functions. Bigger means more lines.
- **Lines** are calls found by reading the code. Dashed ones are guesses.
- **Pulses** are calls from a real visit. When the replay ends, hollow
  bubbles never ran.

Click a bubble to zoom in, hover for its name, and press Esc to back out.

## How it was recorded

Headless Chrome loaded each page from an unminified build of this site, then
scrolled to the bottom. V8 counted every call. The replay's order comes from
stack samples every 0.1 ms, so the shortest calls are missing from the
pulses but never from the counts. The tools are on the
[Verification Bench](/misc/verification-bench/).
