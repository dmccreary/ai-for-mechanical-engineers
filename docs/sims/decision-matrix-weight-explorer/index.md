---
title: "Decision Matrix Weight Explorer"
description: "The learner will judge whether the pod-mount matrix's winner is robust by predicting the base winner, predicting the effect of one-point and two-point weight changes, and choosing the statement that best defends the decision, with all 4 answers correct on the first commit."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Decision Matrix Weight Explorer



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 15: Engineering Design with AI](../../chapters/15-engineering-design-ai/index.md).

```text
Type: microsim
**sim-id:** decision-matrix-weight-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether the pod-mount matrix's winner is robust by predicting the base winner, predicting the effect of one-point and two-point weight changes, and choosing the statement that best defends the decision, with all 4 answers correct on the first commit.

**Prerequisites:** decision matrix, weight, score, weighted total, weight sensitivity check, defended weight (all defined in the sections "Decision Matrix" and "Weight Sensitivity Check" above).

**Evidence of Mastery:** The learner commits four answers before exploration unlocks, and each answer is correct when it matches the Correct answer in Content. Mastery is 4 of 4 correct on the first commit. Moving the weight controls afterward is exploration and is not evidence.

**Misconceptions:** (1) The highest total is the best design whatever the weights. (2) A matrix result is either solid or worthless. (3) A winner that changes under a large weight change is a fragile winner, even when that weight cannot be defended.

**Instructional Rationale:** Judging a decision needs the learner to predict what would change it and then compare the prediction with the computed result. Locking the predictions before the controls unlock stops the learner from simply reading the answer off the table.

**Content:**

Concepts: A snap-fit clip, B dovetail slide, C two-screw plate. Criteria, weights and scores (all illustrative, from the chapter):

| Criterion | Base weight | A | B | C |
|---|---|---|---|---|
| Holds position | 5 | 2 | 4 | 5 |
| Swap speed | 4 | 5 | 4 | 1 |
| Low mass | 3 | 5 | 4 | 3 |
| Easy to print | 3 | 3 | 3 | 5 |
| Low cost | 2 | 4 | 4 | 3 |

Base weighted totals: A 62, B 65, C 59. Scores are fixed. The learner changes only the five weights.

Each weight can be changed:

| Quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Weight of each criterion | 1 | 5 | 1 | base weight in the table | points |

The four questions, in this order:

| # | Question | Correct answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | Which concept has the highest weighted total with the base weights? | B dovetail slide | B totals 65, A 62, C 59 |
| 2 | If any one weight is raised or lowered by one point, can the winner change? | No | Every one-point change leaves B ahead, though by as little as 1 point when Holds position drops to 4 (B 61, A 60) |
| 3 | If Holds position is cut from 5 to 3, does the winner change? | Yes, to A | At weight 3 the totals are A 58, B 57, C 49 |
| 4 | Which statement best defends the decision? | B wins under every defensible set of weights; it loses only if Holds position falls to 3 or lower, which R3 contradicts | See Feedback |

Question 4 options:

| Option | Statement | Correct |
|---|---|---|
| a | B wins under every defensible set of weights. It loses only if Holds position falls to 3 or lower, which contradicts R3. | Yes |
| b | B wins, so the decision is final and needs no further record. | No |
| c | The result is unreliable because some weights can flip the winner. | No |

**Provenance:** All weights, scores and totals come from the chapter's section "Decision Matrix". The sensitivity results come from the script output in that section.

**Rules:** Total for concept X is the sum over the five criteria of weight times score. The winner is the concept with the highest total. If two or more concepts share the highest total, the sim reports a tie and names them. A weight change is flagged "changes the winner" when the set of leaders differs from the base set, which is B alone. Reference results for a single-weight change: Holds position at 4 gives A 60, B 61, C 54; Holds position at 3 gives A 58, B 57, C 49; Swap speed at 2 gives A 52, B 57, C 57, a tie between B and C; Swap speed at 1 gives A 47, B 53, C 56, so C wins.

**Learner Activity:**

1. The learner sees the matrix with the totals hidden and commits answers to questions 1 to 3 one at a time.
2. The learner chooses an option for question 4 and commits.
3. The totals are revealed and the weight controls unlock. The learner changes any weight and sees the totals and the winner update at once.
4. The learner finds the smallest cut in Holds position that flips the winner, and the cut in Swap speed that ties B with C. The learner should notice that only large cuts to the two highest weights change the winner.

**Feedback:** Four answers, one attempt each, committed before the weights unlock. Correct: "Correct: <Why>." Incorrect: "Not quite: <Why>." For question 4, an incorrect choice shows: option b is wrong because a decision needs its reasons recorded, and option c is wrong because some weights flipping the winner is expected and the question is whether they can be defended. The reveal happens after the fourth commit. The score "n of 4 correct on the first commit" is shown.

**Starting State:** The matrix with base weights, totals hidden, and the question "Which concept wins?"

**Chapter Anchors:** Totals A 62, B 65, C 59. Weights 5, 4, 3, 3, 2. No one-point change flips the winner. Cutting Holds position from 5 to 3 gives A 58, B 57. Cutting Swap speed from 4 to 2 ties B and C at 57, and to 1 gives C.
```

## Related Resources

- [Chapter 15: Engineering Design with AI](../../chapters/15-engineering-design-ai/index.md)
