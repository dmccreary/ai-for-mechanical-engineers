---
title: "Source Trail Ranker"
description: "The learner will assess twelve sources across three scenarios by placing each in one of three bins (settles it, confirm first, lead only), with at least 10 of 12 placed correctly on the first attempt."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Source Trail Ranker



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 5: Verifying AI Output](../../chapters/05-verifying-ai-output/index.md).

```text
Type: microsim
**sim-id:** source-trail-ranker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>
**Learning Objective:** The learner will assess twelve sources across three scenarios by placing each in one of three bins (settles it, confirm first, lead only), with at least 10 of 12 placed correctly on the first attempt.

**Prerequisites:** primary source, datasheet, engineering handbook, source reliability and its four questions: accountability, closeness, conditions and version, traceability (all defined in the sections "Primary Source" through "Source Reliability" above).

**Evidence of Mastery:** For each source the learner places it in a bin before the key is revealed. A placement is correct when it matches the Bin column in Content. Mastery is 10 of 12 correct. Reading the explanations is not evidence.

**Misconceptions:** (1) An assistant that names a source has given you a source. (2) A professional-looking seller page is as good as the maker's document. (3) A personal success story proves a rating.

**Instructional Rationale:** Evaluate-level judgment needs the learner to rank trust in a stated claim, with a reason, in a setting where the sources look alike. The bin labels describe what the learner may do with a source, so a placement is also a decision about action.

**Content:**

The three bins and their meaning:

- Settles it: you may use the source's value for this claim.
- Confirm first: you may use it after checking it against a primary source or a measurement.
- Lead only: use it to find where to look, not as evidence.

Scenario 1, the claim is "the maximum supply voltage of the lab's SV-9 servo" (illustrative part):

| # | Source shown | Bin | Why (shown as feedback) |
|---|---|---|---|
| 1 | The manufacturer's SV-9 data sheet, current revision, absolute maximum table | Settles it | The maker's own document states the limit with its conditions |
| 2 | A distributor's listing that copies the voltage range and names the data sheet revision | Confirm first | It is a copy with a trail, so match it to the data sheet |
| 3 | A video comment: "I ran mine at 8 V for a week" | Lead only | An anecdote on an unnamed unit says nothing about the rating |
| 4 | An assistant reply giving 7.2 V with no document named | Lead only | The value may be right, but nothing lets you trace it |

Scenario 2, the claim is "the tip deflection formula for a cantilever with an end load":

| # | Source shown | Bin | Why (shown as feedback) |
|---|---|---|---|
| 5 | A mechanical engineering handbook's beam table, current edition, with the loading diagram | Settles it | An edited reference shows the case, and the formula is established mechanics |
| 6 | Lecture slides with the formula, no author named, no diagram | Confirm first | Likely right but unaccountable, so match it to a handbook |
| 7 | A forum answer that gives a formula without naming its loading case | Lead only | The case is missing, and the same letters could mean a different beam |
| 8 | An assistant reply giving a formula with no source | Lead only | It may be the formula for a different loading case |

Scenario 3, the claim is "the voltage on the echo pin of the lab's HC-SR04 module when it is powered at 5 V":

| # | Source shown | Bin | Why (shown as feedback) |
|---|---|---|---|
| 9 | Your own multimeter reading of the echo pin with the Pico disconnected | Settles it | It is a measurement on your own module |
| 10 | A seller's data sheet copy that does not name the maker of the module | Confirm first | Modules sold under one name can differ, so match it to a measurement |
| 11 | The Learning MicroPython book's section on 3.3 V and 5 V logic | Confirm first | A trustworthy secondary source, not a measurement of your module |
| 12 | An assistant reply saying "about 5 V" | Lead only | It is a guess about a generic module |

The key has 3 "Settles it", 4 "Confirm first", and 5 "Lead only". Whatever the bins say, the lab rule holds: a 5 V signal never goes to a Pico pin without the divider.

**Provenance:** The sources are constructed for this chapter and labeled "illustrative." The values (7.2 V and the divider guidance) match the chapter's examples.

**Rules:** Each source is a card that the learner places into a bin. A scenario is complete when all four of its cards are placed. Placements can be changed until the learner presses Check for that scenario. After Check, that scenario is locked.

**Learner Activity:**

1. The learner reads the claim for a scenario and the four source cards.
2. The learner places each card in one bin and presses Check.
3. The sim shows the key and the "Why" for each card, and marks correct and incorrect placements.
4. The learner repeats for scenarios 2 and 3. A final summary lists the count correct and the cards misplaced.

**Feedback:** One check per scenario. Correct: "Correct: <bin>. <Why>". Incorrect: "Not quite: this belongs under <bin>. <Why>". The summary shows "x of 12" and says "Mastery reached" at 10 or more.

**Starting State:** Scenario 1 with its claim and four unplaced cards, and the question "How far can each source take you on this claim?"

**Chapter Anchors:** The 7.2 V maximum from the illustrative SV-9 data sheet, the four questions of source reliability, and the rule that a 5 V signal never goes to a Pico pin without a divider.
```

## Related Resources

- [Chapter 5: Verifying AI Output](../../chapters/05-verifying-ai-output/index.md)
