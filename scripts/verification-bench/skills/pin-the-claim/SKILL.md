---
name: pin-the-claim
description: Turns a vague claim about code ("up to 40× faster", "it works", "state of the art") into one testable statement with a metric, conditions, baseline and pass mark, written into the case file before anything is run. Use at the start of any verification, or when a claim's wording keeps shifting.
---

# Pin the claim

A claim can't fail until it says what would count as failing. This skill
writes that down first, so no later result can quietly move the goalposts.
Part of the Verification Bench (see `verify` for the case file).

## Steps

1. **Quote the claim exactly**, with where it came from (README line, email,
   slide, commit message) and the date.
2. **Name every part of the statement.** Fill the template below. Take each
   value from the claimant's own material; where it's missing, write the
   question rather than a guess.
3. **Replace soft words** using the table. Each one becomes a number or a
   condition.
4. **Set the pass mark** from the claim itself, with a tolerance fixed now
   (10% unless the field has a standard). If `clean-reproduce` later measures
   more noise than that, it may widen the tolerance once, and says so in its
   entry. The claimant may correct what the claim *means*; they don't choose
   the pass mark.
5. **Get the wording confirmed** by the claimant (or the client who asked):
   "Is this what you're claiming?" Record the reply. If nobody can be asked,
   pin the most literal reading of the claimant's own words, mark the block
   UNCONFIRMED, and carry on; the verdict lists it under open questions.
6. Write the block into the case file under "Claim (pinned)". From here on it
   is read-only.

## Template

```markdown
- Claim, as written: "<exact quote>" (<source>, <date>)
- Subject: <which code: repo, commit hash, entry point or function>
- Metric: <exactly what is measured, in which unit, by which command>
- Conditions: <data or inputs, sizes, hardware, build mode, threads, warm or cold>
- Baseline: <compared against what, run how>
- Pass mark: <number and direction, e.g. median speedup ≥ 10× over the baseline, ±5%>
- Runs: <how many, and which statistic: median, not best>
- Out of scope: <what this does NOT claim>
- Confirmed by: <name, date, their words>
```

## Soft words

| Word | Becomes |
|---|---|
| "up to" | The median over the pinned runs, with the spread. "Up to" is the best run. |
| "faster", "×" | Than which baseline, at which input sizes, in which build mode. |
| "accurate", "best in class" | Which metric, on which held-out data, against which ceiling (label noise, human agreement). |
| "works" | For which inputs, producing which outputs, checked by which test. |
| "scales" | The measured curve over at least three sizes, not one big run. |
| "state of the art", "revolutionary" | The named best existing method, run under the same conditions. |
| "exact", "always", "never" | Checked on every pinned input, including adversarial ones, not a sample. |

## When it can't be pinned

If the subject or metric can't be filled from the claimant's material, stop.
Write the open questions into the case file and send them; verification
starts when they're answered. A claim nobody can state precisely is the
first finding.
