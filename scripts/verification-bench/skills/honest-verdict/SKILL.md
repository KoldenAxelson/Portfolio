---
name: honest-verdict
description: Writes the final verdict of a verification from the case file alone, separating what was verified from what was understood, stating confidence and open questions, and keeping every sentence within the evidence; renders it as a client PDF when one is wanted. Use as the last step of every verification, before anything is sent to the client or claimant.
---

# Honest verdict

The verdict is the only part most people read. It has to say exactly as much
as the evidence does: no softening a failure, no rounding a pass up into
"breakthrough". Part of the Verification Bench (case file: see `verify`).

## Steps

1. **Read only the case file.** If a statement needs something that isn't in
   it, either add the evidence (rerun) or leave the statement out.
2. **Pick the outcome:**

   | Outcome | When |
   |---|---|
   | Holds | Every route step PASS, cold review agrees. |
   | Holds, narrower | Passes only under conditions narrower than claimed; state them. |
   | Does not hold | Any decisive step FAIL (clean-reproduce, map-codebase, hardcode-hunt, leakage-hunt, limits-check). |
   | Can't tell yet | Key steps INCONCLUSIVE; list exactly what would settle them. |

3. **Fill the template.** Every line of "What we found" cites an evidence
   entry.
4. **Strip unsupported words.** Delete or replace: "clearly", "obviously",
   "proves", "fraud", "brilliant", "revolutionary", "should work". Describe
   what the code did, not what anyone intended.
5. **Separate verified from understood.** A check can pass without anyone
   knowing why the code works. Say which you have.
6. **Read it as the claimant would.** Every criticism must point at a
   command they can rerun themselves.

## Template

```markdown
## Verdict
**<Holds | Holds, narrower | Does not hold | Can't tell yet>**: <one sentence, the claim restated with the outcome>

What we found
- <finding> (evidence: <skill, date>)

What we didn't check
- <scope left out, and why>

Verified vs understood
- Verified: <what the checks establish>
- Understood: <what we can explain, or "not yet">

Confidence: <high | medium | low>, because <reason> (medium at most if cold-review was NOT DONE)

To reproduce: `<the decisive command>` at commit <hash>

Open questions
- <question>, which would be settled by <test>
```

## Client PDF

When the client wants the verdict as a PDF, build it from the same text; the
PDF never says more than the case file.

1. **Write `verdict.md`** next to the case file: the Verdict template above,
   with `## Verdict` as its first heading, under this front matter.
   ```markdown
   ---
   title: "Verification: <project>"
   subtitle: "Claim: <the pinned claim, one line>"
   author: "Prepared by <your name>"
   date: "<date> · commit <short hash>"
   ---
   ```
   If the client should see the evidence, end with `## Appendix: evidence`
   and paste the case file's entries under it. It starts on a new page.
2. **Leave out what isn't theirs to read:** sandbox paths, other clients'
   names, private notes, and any secret or token that turned up in a log.
3. **Render it** with this skill's `pdf/verdict.css`:
   ```sh
   pandoc verdict.md -s --embed-resources --css pdf/verdict.css -o verdict.html
   # Chrome (macOS: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
   google-chrome --headless --no-pdf-header-footer --print-to-pdf=verdict.pdf verdict.html
   # or, without Chrome: pip install weasyprint && weasyprint verdict.html verdict.pdf
   ```
4. **Look at every page** before sending: `pdftoppm -png -r 60 verdict.pdf page`
   and read the images. Check the outcome box, that commands aren't cut off,
   and that page numbers run right.
5. **Name it** `<project>-verification-<YYYY-MM-DD>.pdf`. A sent PDF is never
   overwritten: a changed verdict is a new file with a new date, and its
   first finding says what changed.
