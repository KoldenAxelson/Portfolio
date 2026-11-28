---
name: cold-review
description: Gets an independent check of a verification by a fresh agent session that sees only the pinned claim, the code and the commands, never the earlier findings or the expected answer. Use before writing a verdict, and whenever the work so far was done by one session that could be grading itself.
---

# Cold review

Whoever ran the checks has a theory by now, and theories find what they look
for. A reviewer with no theory catches what the first pass missed, or fails
to reproduce what it found. Part of the Verification Bench (case file: see
`verify`).

## Steps

1. **Start a fresh session** (a new subagent or a new chat) with no access
   to the case file's Evidence or Verdict sections. If you can't start one,
   don't fake it: record NOT DONE, prepare the handover (step 2) in a folder
   so a person can run it later, and the verdict's confidence can be no
   higher than medium.
2. **Hand over only:**
   - the pinned claim block, word for word;
   - the repo at the pinned commit, and the sandbox instructions;
   - the list of skills to run (not their results).
3. **Give it this prompt**, filled in:

   ```text
   You are verifying a claim about a codebase. You have not seen anyone
   else's findings. Claim (pinned): <block>. Code: <path> at <commit>.
   Run untrusted code only in: <sandbox>. Use these skills in order:
   <list>. For each, record the exact command, the output that decides it,
   and PASS, FAIL or INCONCLUSIVE. Then list anything that surprised you.
   Don't guess: if you couldn't run something, say so.
   ```

4. **Compare** its entries with yours, skill by skill. Put the comparison in
   the case file:

   | Skill | First pass | Cold review | Agree? |
   |---|---|---|---|

5. **Resolve disagreements by rerunning**, not by arguing. The rerun's
   output goes in the case file. A disagreement nobody can settle goes into
   the verdict as an open question.
6. **Check the surprises list.** Anything there that the first pass didn't
   mention gets a look before the verdict.

## Entry

```markdown
### cold-review · <date> · AGREE | DISAGREE | NOT DONE
- Reviewer: <fresh subagent / new session / person>, saw: claim + code only
- Agreement: <n> of <m> skills; disagreements: <which, how resolved>
- New findings: <list, or none>
```
