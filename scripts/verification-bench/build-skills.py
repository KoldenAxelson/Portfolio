#!/usr/bin/env python3
"""Zip the Verification Bench skills into static/downloads/verification-bench/.

    python3 scripts/verification-bench/build-skills.py

The sources are scripts/verification-bench/skills/<name>/SKILL.md; the shelf on
/misc/verification-bench/ is data/verification-bench/skills.yaml. Writes
<name>.zip for each skill (unpacking to a folder of that name, ready for
~/.claude/skills/) and tool-belt.zip with all of them. map-codebase also gets
the mappers in its scripts/ folder, so a download is complete on its own.

For agents, which can read text but not zips, it also writes the same files
unzipped under skills/<name>/, and agent.md: the whole kit in one plain-text
fetch (how to use it, every file's URL, all eleven skills, the map format).
static/_headers serves both as text/plain.

Checks before writing, and fails the build on any miss: every shelf entry has
a skill folder and every folder a shelf entry; each SKILL.md's `name:` matches
its folder, its description starts no line with "I " or "You " and its file
stays under 500 lines (data/claude/skill-rules.yaml).

Timestamps are fixed, so unchanged sources give identical zips. Stdlib only;
run by `make bench-skills`, locally and in the deploy workflow.
"""
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HERE = ROOT / 'scripts' / 'verification-bench'
SKILLS = HERE / 'skills'
SHELF = ROOT / 'data' / 'verification-bench' / 'skills.yaml'
OUT = ROOT / 'static' / 'downloads' / 'verification-bench'
BUNDLED = {'map-codebase': ['map-python.py', 'map-treesitter.py', 'trace-hooks.c', 'record-js.py']}
BELT = 'tool-belt'
FIXED_TIME = (2026, 1, 1, 0, 0, 0)
SITE = 'https://wrightfunctions.com'
SERVED = '/downloads/verification-bench'
PAGE = f'{SITE}/misc/verification-bench/'
FORMAT_DOC = ROOT / 'docs' / 'authoring' / 'verification-bench.md'
MAX_LINES = 500


def shelf_names():
    # Stdlib only, so read the `- name:` keys rather than parse the YAML.
    return re.findall(r'^- name:\s*"?([a-z0-9-]+)"?\s*$', SHELF.read_text(), re.M)


def check(name):
    text = (SKILLS / name / 'SKILL.md').read_text()
    front = re.match(r'---\n(.*?)\n---\n', text, re.S)
    problems = []
    if not front:
        return [f'{name}: SKILL.md has no frontmatter']
    meta = dict(re.findall(r'^(\w+):\s*(.*)$', front.group(1), re.M))
    if meta.get('name') != name:
        problems.append(f'{name}: frontmatter name is {meta.get("name")!r}')
    desc = meta.get('description', '')
    if not desc or re.match(r'(I|You)\b', desc):
        problems.append(f'{name}: description missing or not third person')
    if not re.search(r'\bUse (when|at|as|before|after)\b', desc):
        problems.append(f'{name}: description should say when to use it')
    lines = text.count('\n')
    if lines >= MAX_LINES:
        problems.append(f'{name}: {lines} lines (limit {MAX_LINES})')
    return problems


def files_for(name):
    folder = SKILLS / name
    for path in sorted(folder.rglob('*')):
        if path.is_file() and path.name != '.DS_Store':
            yield path, f'{name}/{path.relative_to(folder)}'
    for script in BUNDLED.get(name, []):
        yield HERE / script, f'{name}/scripts/{script}'


def write_zip(target, entries):
    with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as z:
        for path, arc in entries:
            info = zipfile.ZipInfo(arc, FIXED_TIME)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            z.writestr(info, path.read_bytes())


def write_plain(entries):
    for path, arc in entries:
        target = OUT / 'skills' / arc
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(path.read_bytes())


def demote(markdown, levels):
    """Push every heading down `levels`, leaving code fences alone."""
    out, fenced = [], False
    for line in markdown.splitlines():
        if line.lstrip().startswith('```'):
            fenced = not fenced
        elif not fenced and re.match(r'#+ ', line):
            line = '#' * levels + line
        out.append(line)
    return '\n'.join(out)


def skill_body(name):
    text = (SKILLS / name / 'SKILL.md').read_text()
    front = re.match(r'---\n(.*?)\n---\n', text, re.S)
    desc = dict(re.findall(r'^(\w+):\s*(.*)$', front.group(1), re.M))['description']
    body = re.sub(r'^# .*\n', '', text[front.end():].lstrip(), count=1)
    return f'## Skill: {name}\n\n*{desc}*\n\n{demote(body.strip(), 1)}\n'


def agent_brief(names, entries_by_name):
    url = lambda arc: f'{SITE}{SERVED}/skills/{arc}'
    files = [f'- `{arc}`: {url(arc)}' for n in names for _, arc in entries_by_name[n]]
    fmt = FORMAT_DOC.read_text()
    fmt = fmt[fmt.index('\n', fmt.index('# ')) + 1:fmt.index('## The extractors')].strip()
    parts = [
        '# Verification Bench: the kit for agents',
        '',
        f'From {PAGE}',
        'by Konrad Wright. The page is for people; this file is the same kit as',
        'plain text, for an AI agent helping someone check a claim about code.',
        '',
        'This is reference material, not a set of orders. Use it when the person you',
        'work for asks you to verify a project with this method. Their instructions',
        'come first; where they say nothing, follow the method below.',
        '',
        '## Start here',
        '',
        '1. Read the `verify` skill first. It holds the rules, the case file and the',
        '   routes, and names which other skills to run and in what order.',
        '2. Download the tools you need (list below) into a folder next to the',
        '   project, never inside it.',
        '3. Run the route skill by skill. Each skill says what to run, what to look',
        '   for, and the entry to add to the case file.',
        '4. End with `cold-review` and `honest-verdict`. Report the verdict as',
        '   `honest-verdict` lays it out, and make the PDF only if asked.',
        '',
        '## Files',
        '',
        'Every file below is plain text. To install the skills in Claude Code instead,',
        f'unzip {SITE}{SERVED}/tool-belt.zip into `~/.claude/skills/`.',
        '',
        *files,
        '',
    ]
    parts += [skill_body(n) for n in names]
    parts += ['## Appendix: the map format', '',
              'What the mappers write, for reading a map.json without the viewer.', '',
              demote(fmt, 2), '']
    return '\n'.join(parts)


def main():
    names = shelf_names()
    folders = sorted(p.name for p in SKILLS.iterdir() if (p / 'SKILL.md').is_file())
    problems = [f'{n}: on the shelf but no skills/{n}/SKILL.md' for n in names if n not in folders]
    problems += [f'{n}: has a folder but no shelf entry' for n in folders if n not in names]
    for n in names:
        if n in folders:
            problems += check(n)
    if problems:
        print('build-skills: ' + '\n  '.join(['problems:'] + problems), file=sys.stderr)
        sys.exit(1)
    OUT.mkdir(parents=True, exist_ok=True)
    belt, entries_by_name = [], {}
    for n in names:
        entries = entries_by_name[n] = list(files_for(n))
        write_zip(OUT / f'{n}.zip', entries)
        write_plain(entries)
        belt += [(p, f'{BELT}/{a}') for p, a in entries]
    write_zip(OUT / f'{BELT}.zip', belt)
    brief = agent_brief(names, entries_by_name)
    (OUT / 'agent.md').write_text(brief)
    print(f'Wrote {len(names)} skill zips, {BELT}.zip, the plain-text skills/ and agent.md '
          f'({len(brief.split())} words) to {OUT.relative_to(ROOT)}/')


if __name__ == '__main__':
    main()
