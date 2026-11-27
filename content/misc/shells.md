---
# ── Page front matter ────────────────────────────────────────────────────────
# A toy built from one short video (private/skills/VideoNotesPageMake.md):
# David Raup's three-number model of coiled shells, drawn live. The page is
# the widget, one paragraph on what it can't show, and its sources.
#
# youtube : the source video. Its presence marks the card at /misc/
#           (layouts/misc/list.html) and ships the widget assets
#           (partials/video-notes/assets.html). Credit is under Sources.
# prose   : Tailwind Typography. The widget root carries `not-prose`.
#
# The widget is layouts/shortcodes/shells/grow.html, styled by
# css/pages/shells/shells.css, run by static/js/shells/sh-grow.js.
# ─────────────────────────────────────────────────────────────────────────────
title: "Shells"
description: "David Raup's 1966 rule for coiled shells, drawn live in the browser: one tube that grows at its mouth and three numbers that turn it into a snail, a nautilus, a clam, a ram's horn or a tusk, plus the cube of possible shells that life left mostly empty."
blurb: "Three numbers turn one growing tube into a snail, a nautilus, a clam or a ram's horn. Drag the sliders and grow your own."
icon: "shell"
group: "play"
prose: true
youtube: "https://youtu.be/XwJaUpqoY8k"
---

Every coiled shell is one tube that grows only at its mouth. Three numbers
decide which animal it becomes.

{{< shells/grow >}}

When Raup set every possible shell in a cube, one number per axis, and marked
the ones animals actually have, almost the whole cube was empty. He read the
gaps as shells that fail as animals; Stephen Jay Gould thought life simply
never got around to them. Push the sliders to their ends and decide.

## Sources {#sources}

The rule, the cube and the Raup and Gould disagreement are the video's
account, unchecked against Raup's 1966 paper. The renderer and presets are mine.

{{< ml/references >}}
