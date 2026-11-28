---
title: 'Lessons from the Riemann Hypothesis Proof, and What It Means for You'
description: "In November 2026 a 17-million-line proof of math's most famous problem passed every machine check, and nobody can yet say why it works. What it took to trust it, and what that teaches anyone handing work to AI agents."
pubDate: 2026-11-28
tags: ['ml', 'agents', 'verification', 'explainer']
cover: '/covers/riemann-hypothesis-lessons.webp'
image: '/share/riemann-hypothesis-lessons.jpg'
glossary: "ml"
thoughts:
  - "Seventeen million lines, and the part that mattered most was one sentence: the statement."
  - "Same as every pipeline I've run: a green check means exactly as much as the thing it checks."
---

On November 20, 2026, the most famous open problem in mathematics got a proof too long for anyone to read. Levent Alpöge, a mathematician at Anthropic, posted a four-page note. In it he wrote: ["I believe I have, working with Claude, discovered a proof of the Riemann Hypothesis."](https://www.nature.com/articles/d41586-026-03812-7) The proof itself was about 17 million lines of code, and the next day the groups behind the software that checked it said they had ["full confidence"](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) it's correct. A result this central that a machine trusts and no person has followed is new, even for mathematics.

That gap, between knowing a result is right and knowing why, is where anyone handing work to an {{< term "agent" >}}agent{{< /term >}} now lives. The fullest human explanation so far [rests on thirteen steps it doesn't prove](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/), leaning on the code for them. What made the proof trustworthy anyway is the part worth copying.

## Primes thin out, and the zeros say how

{{< term "prime-number" >}}Prime numbers{{< /term >}} look random up close and orderly from far away. Near a large number n, about one number in ln(n) is prime: that's the [prime number theorem](https://en.wikipedia.org/wiki/Prime_number_theorem). The real count wanders above and below that smooth estimate, and the wandering is where the mystery lives.

In 1859, Bernhard Riemann tied the wandering to one function, the {{< term "riemann-zeta-function" >}}Riemann zeta function{{< /term >}}. Its {{< term "zero-of-a-function" >}}zeros{{< /term >}} are the inputs where it equals zero, and each is a {{< term "complex-number" >}}complex number{{< /term >}}: a point with a left-to-right real part and a height. The {{< term "explicit-formula" >}}explicit formula{{< /term >}}, [proved in this form by von Mangoldt in 1895](https://en.wikipedia.org/wiki/Chebyshev_function), rebuilds the primes from those zeros. Start from the smooth estimate, then add one wave per zero:

{{< ml/zeta-zeros >}}

The zeros carry everything about where the primes fall, and their positions set how far the count can stray. Riemann guessed that every non-trivial zero sits on one vertical line, the {{< term "critical-line" >}}critical line{{< /term >}}, where the real part is exactly ½. That guess is the {{< term "riemann-hypothesis" >}}Riemann hypothesis{{< /term >}}. Each wave grows like x raised to its zero's real part, so zeros on the line at ½ keep every wave, and every stray, [as small as it can be](https://en.wikipedia.org/wiki/Riemann_hypothesis).

## Twelve trillion checks aren't a proof

Checking zeros one by one can't settle the question, however many you check. Computers have checked the first 12 trillion or so, and [every one sits on the line](https://en.wikipedia.org/wiki/Riemann_hypothesis). But there are infinitely many zeros, and a single one off the line anywhere would break the hypothesis. It's the load-test problem: a test that passes at every traffic level you tried says nothing about the level you didn't.

So for decades, mathematicians proved floors instead: a share of the zeros that must sit on the line. Levinson passed one third in 1974, and Conrey passed two fifths in 1989 ([Lamzouri's history](https://arxiv.org/abs/2609.02882)). In August 2026, Claude itself [raised the floor from 41.6% to more than two thirds](https://www.anthropic.com/research/riemann-zeta), in a proof that Alpöge and Ralph Furman checked. A floor is progress you can prove, but even 99% would leave room for the one zero that breaks everything.

## What a proof checker checks

The November proof claims every zero at once, so no pile of examples could back it, only a checked argument. It's written in {{< term "lean" >}}Lean{{< /term >}}, a {{< term "proof-assistant" >}}proof assistant{{< /term >}}. In Lean a proof is code, and a small program called the {{< term "proof-kernel" >}}kernel{{< /term >}} accepts each step only if it follows from earlier ones. Alpöge's release, which also covers the generalized hypothesis, ran to [175,187 files](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/). That's far past what any referee could read, so the trust has to come from somewhere other than reading.

Before you read on: if nobody can read 17 million lines, what would you check instead?

## The statement, then the checker

You check the small things those lines hang on, starting with the {{< term "formal-statement" >}}statement{{< /term >}}. A proof proves exactly what its statement says and nothing more. Here the statement was {{< term "mathlib" >}}Mathlib{{< /term >}}'s own definition of the hypothesis, [added and vetted](https://arxiv.org/abs/2503.00959) long before this proof existed. [Two separate tools](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) confirmed that the proof's theorem matches it. Whatever the 17 million lines do, then, they prove the real hypothesis and not a convenient cousin.

Next comes the checker, and one isn't enough. The exported proof passed Lean's kernel and several independent checkers written in other languages, reading it as an inert file so nothing inside could run. Independent checks also found it leans on only Lean's three standard {{< term "axiom" >}}axioms{{< /term >}} ([Rubinstein's guide](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/)), so it never assumes its own answer. To slip through, a flaw would have to fool every one of these at once. Try to get one past them:

{{< ml/proof-check >}}

## Three proofs, two kinds of trust

Passing every check makes a proof trustworthy, which isn't the same as understood, and this autumn produced three proofs that sit at different points between the two.

Alpöge's proof has the first kind and not yet the second. Luke Sernau, with colleagues at Anthropic and Claude, cut it to [about 76,000 lines](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/) in a compact edition within five days, and mathematicians are still writing the human version. Shorter, it's still something you trust rather than follow.

OpenAI's proof of a weaker claim this autumn, the quasi-Riemann hypothesis, holds both kinds in two documents. It pins every zero inside a strip narrower than 0 to 1. A [199-page version was checked in Lean](https://www.quantamagazine.org/ai-proved-the-quasi-riemann-hypothesis-what-happens-now-20261019), and experts largely agree that a 49-page version is right.

Alessandro Masullo's [940-page proof](https://www.quantamagazine.org/updates/transformation/) of the generalized hypothesis is all human and still a draft. Brian Conrad has read it for months, but Masullo himself says it [isn't fit for submission yet](https://johncarlosbaez.wordpress.com/2026/11/22/masullo-on-the-riemann-hypothesis/), and its final chapter holds placeholders where the theorem should be. No machine has checked it, so for now it has neither kind of trust in full.

{{< ml/trust-map >}}

Your agents' work belongs in the top-right corner, and getting it there takes a checker and a person.

## Give your agents a checker

The checker half carries straight over to agents, and none of it needs math.

Write the statement first, and keep it out of the agent's hands. Mathlib's definition existed before the proof, so the proof couldn't quietly redefine success. Your version is an acceptance test, a policy rule or an {{< term "eval-gate" >}}eval gate{{< /term >}}, written by someone other than the agent. An agent that writes its own definition of done will always be done.

Check with more than one checker, and treat the output as data. Several kernels in several languages make it unlikely that one checker's bug decides the verdict, and the inert export kept the proof from running during its own trial. Never judge an agent's work by running it somewhere it could do damage. The safest review is one the work under review can't touch.

## Let it be wrong cheaply

A checker also changes what failure costs. Alpöge [worked back and forth with Claude for six weeks](https://www.sciencenews.org/article/riemann-hypothesis-solved-math-ai), and Claude's first attempt at the problem in August produced [650 ideas, none of which worked](https://www.anthropic.com/research/riemann-zeta). With a strict checker, a wrong attempt costs only its compute. That's what makes it safe to hand an agent a hard problem: its failures stop at the checker.

## Someone still has to understand it

Checks get a result trusted, and someone still has to own it. Seventeen million lines that pass every check are still debt if no one can explain them. Shrinking them took a separate effort, and the readable account is still being written. When an agent hands you a correct change that nobody understands, budget for the rewrite and for a person who can explain it.

Explaining is part of shipping, too. Number theorist Andrew Granville said Alpöge should have [prepared a clearer write-up](https://www.nature.com/articles/d41586-026-03812-7) before announcing. A result that arrives without its explanation hands the hardest work to everyone else.

## So what does it mean for you?

A 17-million-line proof earned trust in a day because of what surrounded it: a statement written in advance, and several checkers that read the proof as inert data. Give your agents the same. Write down what "correct" means before they start, check their work with tools they didn't build, and keep a person who can explain the result. The lines were certified in a day; the explanation behind the four-page note is still being written.

## References & further reading

In the order the post cites them.

{{< ml/references >}}
