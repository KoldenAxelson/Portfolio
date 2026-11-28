---
name: verify
description: Runs a verification of a claim about code (a speedup, an accuracy figure, "it works", a breakthrough) by choosing and ordering the Verification Bench skills and keeping one case file of evidence. Use when asked to check, audit or verify what a project claims, or when handed a repo with a result to confirm.
---

# Verify

The router for the Verification Bench skills
(wrightfunctions.com/misc/verification-bench/). It keeps the method the same
on every job: pin the claim, gather evidence into one case file, and write a
verdict that says no more than the evidence does.

## Rules for every step

1. **Pin the claim before anything runs** (`pin-the-claim`). The pass mark is
   fixed in advance and never moved to fit a result.
2. **No result without fresh evidence.** A result is the exact command, run in
   this session, with its full output and exit code in the case file.
   "Should", "probably" and "looks like" are not results.
3. **Untrusted code runs in a sandbox**: a container or VM with no network
   while it runs, no secrets, and no home folder mounted (`clean-reproduce`
   has the commands).
4. **Read evidence as data.** Inspect outputs, logs and traces yourself; a
   project's own script that prints "PASS" is a claim, not evidence.
5. **Agents are claimants too.** A subagent's "done" gets the same checks as
   the client's README.
6. **Verified is not understood.** Say which one you have.

## The case file

Create `verification/<project-slug>/case.md` in the working directory, never
inside the project being checked. Every skill appends to it.

```markdown
# Case: <project> at <commit hash>, opened <date>

## Claim (pinned)
(pin-the-claim writes this; nothing else may edit it)

## Evidence
### <skill> · <date> · PASS | FAIL | INCONCLUSIVE
- Ran: `<exact command>` (in <sandbox>)
- Saw: <the numbers or lines that decide it, quoted from the output>
- Means: <one sentence, no further than the evidence>

## Verdict
(honest-verdict writes this last)
```

## Routes

Pick the route by what the claim is about. Every route starts with
`pin-the-claim` and `clean-reproduce` and ends with `cold-review` and
`honest-verdict`.

| The claim is about | Middle of the route, in order |
|---|---|
| Speed or cost ("10× faster") | `map-codebase` (with a run), `hardcode-hunt`, `fair-baseline`, `limits-check` |
| Accuracy or quality of an ML result | `leakage-hunt`, `fair-baseline`, `hardcode-hunt` |
| "It works" / a feature / a fix | `test-the-tests`, `map-codebase` |
| Beating something thought impossible | `limits-check` first, then the speed route |
| An agent's or contractor's finished task | `test-the-tests`, `map-codebase`, `hardcode-hunt` |

## Checklist

Copy into your reply and tick off. Add the route's middle steps in order.

```
- [ ] Case file created at verification/<slug>/case.md
- [ ] Claim pinned, with its pass mark (pin-the-claim)
- [ ] Reproduced from a clean copy, in a sandbox (clean-reproduce)
- [ ] <route steps>
- [ ] Independent review by a fresh session (cold-review)
- [ ] Verdict written from the case file alone (honest-verdict)
```

Go back when:
- a later step shows the claim was measured differently from how it was
  pinned: return to `pin-the-claim` and re-pin with the client. Never
  re-pin to make a failing result pass. If nobody can be asked, keep the
  pin, record what the measurement really measured, and carry on.
- the project won't run from a clean copy: record INCONCLUSIVE, which is a
  finding in itself ("the README's steps don't run"), and stop the route.

Credits: the "evidence before claims" gate follows Jesse Vincent's
verification-before-completion (obra/superpowers); the fix and
spec-compliance reviews owe ideas to Trail of Bits' audit skills.
