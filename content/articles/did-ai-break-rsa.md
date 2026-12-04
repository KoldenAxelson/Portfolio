---
title: 'Did AI Break RSA? What Actually Happened, and What It Means for You'
description: "In late November 2026 the internet decided an AI lab had cracked the encryption behind most of the web. Nobody had. What the factoring records really show, what Anthropic published, and what to do before the next rumour."
pubDate: 2026-12-03
tags: ['ml', 'security', 'cryptography', 'explainer']
cover: '/covers/did-ai-break-rsa.webp'
image: '/share/did-ai-break-rsa.jpg'
glossary: "ml"
thoughts:
  - "The easiest claim in the world to check, and a week of panic because nobody asked for the check."
  - "Two primes would have ended it. Nobody posted them."
---

On Sunday, November 29, 2026, Elon Musk replied to a post claiming a frontier AI lab may have cracked 2048-bit {{< term "rsa" >}}RSA{{< /term >}}. His whole reply was ["I've heard this from a few people."](https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/) By Monday's close, cybersecurity stocks had rallied, partly on other news, with Cloudflare up 11.8%, and Germany's cybersecurity agency was [reviewing the claim](https://securityaffairs.com/204348/hacking/bsi-reviews-unproven-rsa-2048-cracking-claim.html). That night Anthropic published four papers, and none of them were about RSA.

The week is a lesson in checking a claim before acting on it. A broken RSA key is unusually easy to prove: post its two primes, and anyone can multiply them. Nobody posted any, and the real news that night was about RSA's replacement.

## Two primes, one product

Checking that claim starts with what RSA is: {{< term "public-key-cryptography" >}}public-key cryptography{{< /term >}}, which lets your browser set up a secret channel with a site it has never met. Its public key is one huge number made by multiplying two secret {{< term "prime-number" >}}primes{{< /term >}}. The private key is worked out from those two primes. Multiplying them takes a computer microseconds, and that ease is only half of the design.

Going back the other way is {{< term "factoring" >}}factoring{{< /term >}}, and nobody knows a fast way to do it on an ordinary computer. An RSA-2048 key is a 617-digit product. Whoever finds its two primes holds the private key, so "RSA is broken" means exactly one thing: someone can factor numbers that size.

## Thirty-five years of records

That's been tested in public since 1991, when RSA Laboratories published challenge numbers to factor. RSA-100, 330 bits long, fell that year. The record crept up for three decades, to [RSA-250 in 2020](https://en.wikipedia.org/wiki/RSA_numbers), at 829 bits and about 2,700 core-years of computing on ordinary processors. Progress came a few dozen bits at a time.

Then, in September 2026, AI coding {{< term "agent" >}}agents{{< /term >}} helped break the record twice in sixteen days, first with Cognition's agent on RSA-260. Anthropic engineer Stephen Weis had Claude port the open-source factoring tool CADO-NFS to graphics chips. He then [factored RSA-896](https://postquantum.com/security-pqc/rsa-896-factored-claude-gpus/) on up to 2,048 GPUs in ten days, about 30 GPU-years in all. That progress made the rumour plausible: AI was already helping with factoring.

Before you read on: RSA-2048 is about 2.3 times as long as RSA-896. How much more work does it take?

## Twice the length, 35 billion times the work

Far more than twice. The fastest known method, the {{< term "number-field-sieve" >}}number field sieve{{< /term >}}, gets more expensive with every bit the number gains. Across this range each extra bit adds about 2% more work, and those few percent compound like interest.

Under the standard estimate, compounding makes the work double about every 33 bits, and RSA-2048 sits 1,152 bits past RSA-896: about 35 doublings, or roughly 35 billion times the work. RSA-896 took about 30 GPU-years, so RSA-2048 needs roughly a trillion GPU-years, about 500 million years on Weis's 2,048 GPUs.

{{< ml/factor-wall >}}

Each record buys tens of bits, and RSA-2048 sits 1,152 bits past the largest. Faster ports of a known method won't close that gap: it would take a new method, or a different kind of machine.

## The machine that could do it doesn't exist yet

A different kind of machine is the one real threat. In 1994 Peter Shor showed that a large {{< term "quantum-computer" >}}quantum computer{{< /term >}} could run {{< term "shors-algorithm" >}}Shor's algorithm{{< /term >}} and factor quickly. Google's Craig Gidney [estimated in 2025](https://arxiv.org/abs/2505.15917) that RSA-2048 would fall to fewer than a million noisy {{< term "qubit" >}}qubits{{< /term >}} in under a week. As of December 2026, nobody has built that machine, so the threat to RSA is real but waits on hardware, not on new math.

RSA is on its way out even without that machine. In October, NIST finalized a plan that [deprecates RSA after 2030 and disallows it after 2035](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf). Its replacements are {{< term "post-quantum-cryptography" >}}post-quantum cryptography{{< /term >}}: {{< term "ml-kem" >}}ML-KEM{{< /term >}} and {{< term "ml-dsa" >}}ML-DSA{{< /term >}}, standardized in 2024 and built on {{< term "lattice-cryptography" >}}lattices{{< /term >}}. So RSA is retiring on schedule, and the week's real news was about its replacement.

## A slow attack on RSA's replacement

The papers that ended the week were about that replacement. On November 30, Anthropic released four papers, [541 pages in all](https://quantumcomputingreport.com/anthropic-publishes-ai-discovered-quasi-polynomial-quantum-algorithm-for-structured-lattices/), with the main theorems formalized in {{< term "lean" >}}Lean{{< /term >}} and, it says, found by unreleased Claude models. The headline result is a quantum algorithm against {{< term "lattice-cryptography" >}}structured lattices{{< /term >}}, the math under ML-KEM and {{< term "ml-dsa" >}}ML-DSA{{< /term >}}. It beats earlier methods only {{< term "asymptotic" >}}asymptotically{{< /term >}}: as the problem grows far past anything deployed.

At real sizes, Anthropic says, it's ["dramatically slower than the methods that already exist."](https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/) The new Cryptography Incident Review Group, a panel of independent cryptographers, called the cost ["galactic"](https://cirg.org/statements/1/): even 2^1000 quantum operations fall short of breaking the smallest standard version. Still, Anthropic says the result lowers its long-term confidence in {{< term "lattice-cryptography" >}}structured lattices{{< /term >}}, which makes it a warning about the replacement, not a break of anything in use.

## How a rumour outran its evidence

The rumour had no paper behind it, only people repeating people. On November 24, quantum computing professor Scott Aaronson told a blog reader he'd heard ["many, many rumors"](https://thenextweb.com/news/scott-aaronson-ai-labs-cryptography-rsa-rumours) of a fast factoring method, and later asked people to stop citing it. On November 28, a [viral post on X](https://securityaffairs.com/204348/hacking/bsi-reviews-unproven-rsa-2048-cracking-claim.html) claimed a frontier lab had cracked RSA-2048, and Musk's reply, survival checklists and stock moves followed. None of it came with the one thing that would settle it.

A real RSA-2048 break is checkable by anyone in a millisecond: publish the two primes, p and q, and the world multiplies them. Here's that check on RSA-896's published factors, plus a box to try your own factor of RSA-2048:

{{< ml/factor-check >}}

Nobody posted RSA-2048's two primes, and that silence was the strongest evidence of the week. A thousand reposts of "I've heard" add up to zero checkable claims.

## What to do before the next rumour

The useful moves don't change with the rumours.

1. Ask for the artifact. A real break comes with something you can check: factors, a recovered key, working code. Count independent sources.
2. Keep migrating. On December 2 the NSA told national security systems to ["immediately accelerate"](https://www.theregister.com/security/2026/12/02/nsa-pushes-post-quantum-cryptography-but-quantum-computers-not-the-cause/5314095) the move. It cited discoveries AI labs disclosed to the government without naming the systems affected, and a joint statement judged them no "immediate and widespread threat".
3. Turn on hybrids. Pair ML-KEM with a classic {{< term "elliptic-curve-cryptography" >}}elliptic-curve{{< /term >}} exchange, so an attacker must break both. As of September 2026, about [70% of browser traffic to Cloudflare](https://blog.cloudflare.com/post-quantum-visibility/) already did.
4. Don't panic-swap to another old scheme. The weekend's checklists [pushed Ed25519 keys](https://youtu.be/_uakNjlJ718), which a quantum computer breaks just like RSA.
5. Make swapping cheap. Know where every key lives, so replacing one scheme takes days.

None of the five depends on whether AI has broken RSA.

## So did AI break RSA?

No. AI helped push the public factoring record to 896 bits, still 35 billion times short of RSA-2048. It also found a weakness in the lattices meant to replace RSA, one that only bites far past deployed sizes, which argues for migrating with hybrids. The next time someone has heard this from a few people, ask for the two primes.

## References & further reading

In the order the post cites them.

{{< ml/references >}}
