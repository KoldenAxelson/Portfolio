---
# ── Page front matter ────────────────────────────────────────────────────────
# A tool page for checking claims about code, especially code written with
# AI's help: mine first, for client work, and readable by the AI helping me.
# Phase 1 is the map: layouts/shortcodes/verification-bench/viewer.html, run
# by assets/scripts/pages/verification-bench/, styled by
# css/pages/verification-bench/verification-bench.css. Maps come from
# scripts/verification-bench/map-*.py in the format in
# docs/authoring/verification-bench.md; the demo is
# scripts/verification-bench/demo-repo/ (a made-up project with a planted
# flaw), mapped into data/verification-bench/demo.json.
# The tool belt: skills in scripts/verification-bench/skills/, listed in
# data/verification-bench/skills.yaml, zipped by `make bench-skills`.
#
# prose : Tailwind Typography. The widget root carries `not-prose`.
# ─────────────────────────────────────────────────────────────────────────────
title: "Verification Bench"
description: "Tools for checking whether code does what its author claims: a map of any codebase as nested bubbles, with a recorded run replayed along its calls so you can see which code actually ran when the headline number was made."
blurb: "Check whether code does what it claims: map a codebase, replay a real run, and see which code actually ran."
icon: "magnifying-glass"
group: "tools"
prose: true
---

When a project claims a result, check that the code the claim rests on is
the code that ran.

<div class="not-prose vb-agent">
<p><strong>For AI agents:</strong> everything on this page, every skill in full, is one plain-text file: <a href="/downloads/verification-bench/agent.md">agent.md</a>.</p>
</div>

{{< verification-bench/viewer >}}

## The method

Six rules, the same on every job.

1. **Pin the claim first.** Write the metric, conditions, baseline and pass
   mark before anything runs. Never move the pass mark to fit a result.
2. **Fresh evidence only.** A result is a command run now, with its full
   output. "Should work" is not a result.
3. **Untrusted code runs in a sandbox:** a container, network off, no
   secrets.
4. **A project's own "PASS" is a claim.** Read the outputs yourself.
5. **Agents are claimants too.** A helper's "done" gets the same checks.
6. **Verified is not understood.** Say which one you have.

| The claim is about | Check, after pinning and a clean rerun |
|---|---|
| Speed or cost | map the run, hunt hardcoding, fair baseline, limits |
| ML accuracy | leakage, fair baseline, hardcoding |
| "It works" | test the tests, map the run |
| Something thought impossible | limits first, then the speed route |

Every case ends with a cold review by a fresh session, then a verdict:
**holds**, **holds, narrower**, **does not hold**, or **can't tell yet**.

## The tool belt

Claude Code skills, one per check, in the order a case runs. Take the whole
belt or only the tool the job needs.

{{< verification-bench/skills >}}

## Hand it to an agent

Point an agent at the project folder and paste this, with the claim filled
in. The page can't give an agent orders; this prompt does.

```text
Verify this claim about the project in this folder: "<the claim, word for
word>" (from <README, email, slide>). Follow the Verification Bench method in
https://wrightfunctions.com/downloads/verification-bench/agent.md, starting
with its verify skill. Run the project's code only in a sandbox: a container
with no network and no secrets. Keep the case file in a folder beside the
project, not inside it. Ask me before anything you can't undo. Finish with the
verdict laid out as the honest-verdict skill says.
```

## Map your own

The map is made where the code lives, then opened here. Nothing is uploaded:
the file stays in your browser.

**Python**, with [`map-python.py`](https://github.com/KoldenAxelson/Portfolio/blob/main/scripts/verification-bench/map-python.py)
(standard library only). `--run` records the run; `--spotlight` marks the
files a claim rests on.

```sh
python3 map-python.py path/to/repo --run bench.run_benchmark --spotlight pkg/core.py --out map.json
```

**Rust, C, JavaScript and TypeScript**, with
[`map-treesitter.py`](https://github.com/KoldenAxelson/Portfolio/blob/main/scripts/verification-bench/map-treesitter.py).

```sh
pip install tree-sitter tree-sitter-rust tree-sitter-c tree-sitter-javascript tree-sitter-typescript
python3 map-treesitter.py path/to/repo --out map.json
```

To record a run first:

| Language | Record | Then map with |
|---|---|---|
| C (Linux, macOS) | build with [`trace-hooks.c`](https://github.com/KoldenAxelson/Portfolio/blob/main/scripts/verification-bench/trace-hooks.c): `cc -finstrument-functions -g src/*.c trace-hooks.c -o app` (add `-ldl` on Linux), then `./app` | `--trace-chrome vb-trace.json --binary ./app` |
| Rust or C (Linux) | a debug build, then `uftrace record -P . ./app` and `uftrace dump --chrome > trace.json` | `--trace-chrome trace.json` |
| JavaScript in a web page | an unminified build, served, then [`record-js.py`](https://github.com/KoldenAxelson/Portfolio/blob/main/scripts/verification-bench/record-js.py) `--map map.json --url <page> --scroll` (needs Playwright) | (writes the run into the map) |

Dashed lines are calls the mapper had to guess from a name; the count of
calls it couldn't place at all is in the map's header. Every map's format is
[written down](https://github.com/KoldenAxelson/Portfolio/blob/main/docs/authoring/verification-bench.md).
