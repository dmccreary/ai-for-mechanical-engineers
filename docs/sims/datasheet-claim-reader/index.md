---
title: "Datasheet Claim Reader"
description: "The learner will use an illustrative servo data sheet to answer six questions by selecting the row that applies to the stated condition and then choosing the correct verdict, with at least 5 of 6 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Datasheet Claim Reader



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 5: Verifying AI Output](../../chapters/05-verifying-ai-output/index.md).

```text
Type: microsim
**sim-id:** datasheet-claim-reader<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** use<br/>
**Learning Objective:** The learner will use an illustrative servo data sheet to answer six questions by selecting the row that applies to the stated condition and then choosing the correct verdict, with at least 5 of 6 correct on the first attempt.

**Prerequisites:** datasheet, absolute maximum rating, recommended operating range, typical value, condition, stall torque (all defined in the sections "Primary Source" and "Datasheet" above).

**Evidence of Mastery:** For each question the learner selects one table row as evidence and chooses one of three answers. A question is correct when both the row and the answer match the key in Content. Mastery is 5 of 6 correct. Reading the table without committing is not evidence.

**Misconceptions:** (1) The largest number in the table is the one to design with. (2) A typical value is guaranteed. (3) A value is true without its condition. (4) Operating a part above its recommended range but below its damage point is acceptable.

**Instructional Rationale:** Apply-level skill needs practice on a realistic document with the answer committed before feedback. Each question is built so that the headline number is the wrong one, so the learner practices matching the condition instead of grabbing a value.

**Content:**

The data sheet shown is the illustrative SV-9 sheet. It is labeled "illustrative, not a real product," and its rows are numbered:

| Row | Parameter | Condition | Min | Typical | Max | Unit |
|---|---|---|---|---|---|---|
| 1 | Operating supply voltage | Recommended | 4.8 | | 6.0 | V |
| 2 | Absolute maximum supply voltage | Do not exceed | | | 7.2 | V |
| 3 | Stall torque | At 4.8 V | | 0.15 | | N·m |
| 4 | Stall torque | At 6.0 V | | 0.18 | | N·m |
| 5 | No-load speed | At 6.0 V | | 0.11 | | s per 60° |
| 6 | Operating temperature | Ambient | 0 | | 50 | °C |

Six questions, in fixed order, each with three answers shown in a fixed order:

| # | Question | Answers | Correct answer | Row | Why (shown as feedback) |
|---|---|---|---|---|---|
| 1 | The lab supply is 5.0 V. Is it a suitable supply? | (a) Yes, it is inside the recommended range. (b) No, it is below the recommended range. (c) No, it is above the absolute maximum. | (a) | 1 | 4.8 V ≤ 5.0 V ≤ 6.0 V, so the supply is inside the recommended range |
| 2 | A student proposes a 9 V battery. What does the data sheet say? | (a) Acceptable, since a servo is rugged. (b) Acceptable if the servo is not stalled. (c) Not acceptable, because 9 V exceeds the 7.2 V absolute maximum. | (c) | 2 | 9 V is above 7.2 V, which is the level at which damage is possible |
| 3 | Which stall torque do you design with at the 5.0 V lab supply? | (a) 0.18 N·m, the largest value. (b) 0.15 N·m, the row at 4.8 V. (c) 0.165 N·m, the average of the rows. | (b) | 3 | The 4.8 V row is the published point at or below the supply, and the 0.18 N·m value belongs to 6.0 V |
| 4 | Is the 0.15 N·m a guaranteed minimum? | (a) Yes, it is in the table. (b) No, it is a typical value, and the table gives no minimum. (c) Yes, because it is at 4.8 V. | (b) | 3 | The value is in the Typical column, and a typical value is not a guarantee |
| 5 | How long does a 60° move take at 6.0 V with the arm carrying the pod? | (a) 0.11 s. (b) Longer than 0.11 s, because the value is for no load. (c) 0.11 s, because speed does not depend on load. | (b) | 5 | The speed is a no-load value, and a load slows the servo |
| 6 | The servo sits in an enclosure that reaches 55 °C. Is that inside the specification? | (a) Yes. (b) Yes, if the servo is not moving. (c) No, the ambient maximum is 50 °C. | (c) | 6 | 55 °C is above the 50 °C maximum, and the table gives no exception for a stationary servo |

**Provenance:** The data sheet is invented for this book and labeled "illustrative." Its values appear in the chapter's section "Datasheet." The questions are constructed.

**Rules:** A question is correct only if the selected row equals the Row column and the chosen answer equals the Correct answer column. One attempt per question. Rows 3 and 4 are different rows, and selecting the wrong one counts as incorrect even if the answer text is right.

**Learner Activity:**

1. The learner reads question 1, selects the table row that answers it, and chooses one of three answers.
2. The learner presses Check. The sim marks the row and the answer separately and shows the "Why" text.
3. The learner moves through the six questions in order.
4. A summary lists the six results and the rows the learner selected against the correct rows.

**Feedback:** One attempt per question. Correct: "Correct: row <n> answers this. <Why>". Row right and answer wrong: "The right row, but check the condition: <Why>". Row wrong: "Look again at the condition in the question. <Why>". The summary says "Mastery reached" at 5 or more.

**Starting State:** The data sheet and question 1, with no row selected.

**Chapter Anchors:** The SV-9 values: 4.8 V to 6.0 V operating, 7.2 V absolute maximum, 0.15 N·m at 4.8 V, 0.18 N·m at 6.0 V, and the 5.0 V lab supply. The 9 V battery appears in the chapter's drill. The pod torque of 0.0736 N·m appears in the chapter's worked example for the data sheet.
```

## Related Resources

- [Chapter 5: Verifying AI Output](../../chapters/05-verifying-ai-output/index.md)
