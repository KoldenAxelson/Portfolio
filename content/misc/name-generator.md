---
# ── Page front matter ────────────────────────────────────────────────────────
# A tool page built from one video (private/skills/VideoNotesPageMake.md): a
# letter-level Markov chain that learns names from a list and makes up new
# ones, for Dagea, Grunt Force and the D&D table. The page is the widget and
# its sources; no prose. How the chain works lives in the widget's own
# letter-by-letter view and in the video.
#
# youtube : the source video. Its presence marks the card at /misc/
#           (layouts/misc/list.html) and ships the widget assets
#           (partials/video-notes/assets.html). Credit is under Sources.
# prose   : Tailwind Typography, for the Sources heading. The widget root
#           carries `not-prose`.
#
# The widget is layouts/shortcodes/name-generator/forge.html, styled by
# css/pages/name-generator/name-generator.css, run by
# static/js/name-generator/ng-forge.js. The lists are
# data/name-generator/corpora.yaml, plus Dagea's names from data/dagea/regions.yaml.
# ─────────────────────────────────────────────────────────────────────────────
title: "Name Generator"
description: "A Markov chain name generator: it learns which letters follow which from lists of real names (German and English towns, Norse, Roman, Greek and American names, the places on my map of Dagea, or your own) and makes up new names that sound like they belong, then shows how it built each one."
blurb: "Make up names that sound like they belong, for a map, a novel or a D&D table, from lists of real ones or your own."
icon: "language"
group: "play"
prose: true
youtube: "https://youtu.be/uQRJZkmm6XQ"
---

{{< name-generator/forge >}}

## Sources {#sources}

{{< ml/references >}}
