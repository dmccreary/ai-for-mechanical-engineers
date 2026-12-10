---
title: "Prompt Revision Stepper"
description: "The learner will classify the defect in each of 4 replies in a prompt revision log by comparing the reply with a hand estimate of 0.0736 N·m, with at least 3 of the 4 classifications correct."
status: scaffold
library: p5.js
bloom_level: Understand
---

# Prompt Revision Stepper



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 4: Context, Privacy, and Prompt Iteration](../../chapters/04-context-privacy-iteration/index.md).

```text
Type: microsim
**sim-id:** prompt-revision-stepper<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>
**Learning Objective:** The learner will classify the defect in each of 4 replies in a prompt revision log by comparing the reply with a hand estimate of 0.0736 N·m, with at least 3 of the 4 classifications correct.

**Prerequisites:** iterative refinement, hand estimate, tolerance, defect, the five defect names, stop rule (all defined in the section "Iterative Refinement" above).

**Evidence of Mastery:** For each of the 4 versions the learner commits one of five defect names before the correct name is shown. A classification is correct when it matches the Defect column in Content. Mastery is 3 of 4 correct on the first commit. Reading the "change made" line afterwards is feedback and not evidence.

**Misconceptions:** (1) A fluent reply is a good reply. (2) A number with no unit is nearly correct. (3) When a reply is wrong, rewrite the whole prompt. (4) Keep revising until the reply sounds right.

**Instructional Rationale:** Understand-level classification needs concrete data for each case and a commitment before the answer is revealed. Showing each prompt, reply, and estimate together lets the learner see that each defect has a different visible sign, which is the basis for choosing the next change.

**Content:**

The learner always sees the hand estimate, 0.0736 N·m, and the tolerance rule: a reply is acceptable when its torque is within 5% of the estimate, which is 0.0699 to 0.0773 N·m. The five defect names offered as choices are: No checkable number, Number with no unit, Changed problem, Wrong step, Matches the estimate.

The prompt lines in each version, written out in full:

- Version 1: "Will my servo lift my arm with a sensor on it?"
- Version 2: Goal: Calculate the torque the shoulder servo must supply to hold a sensor pod with the arm horizontal, and say whether it meets my requirement. Givens: pod mass 50 g; link length 150 mm, with the pod at the end; servo stall torque 0.18 N·m (from the data sheet, which I will confirm). Requirement: the required torque must be at most half the stall torque.
- Version 3: the Version 2 lines plus "Units: Use SI units. Give the torque in N·m."
- Version 4: the Version 3 lines plus "Assumptions: the link has no mass; the arm is held still; the weight of the pod acts at the end of the link."

| Version | Reply shown to the learner (illustrative) | Defect | Why (shown as feedback) |
|---|---|---|---|
| 1 | "Probably. Most hobby servos can lift a small sensor on a short arm." | No checkable number | The reply gives no torque, so there is nothing to compare with 0.0736 N·m. The prompt has no goal or givens. |
| 2 | "Torque: 73.6. The requirement is not met." | Number with no unit | 73.6 has no unit. As N·m it is 1,000 times the estimate. As N·mm it equals 0.0736 N·m, which would meet the requirement, so the verdict cannot be trusted either. |
| 3 | "Pod torque 0.0736 N·m. Link torque, for an assumed link mass of 25 g at 0.075 m, 0.0184 N·m. Total 0.092 N·m. The requirement is not met." | Changed problem | The arithmetic is right, but the 25 g link mass was never given. The total is 25% above the estimate, so the reply solved a different problem. |
| 4 | "Pod torque 0.0736 N·m. The link has no mass, so this is the total. It is below the 0.09 N·m limit, so the requirement is met." | Matches the estimate | 0.0736 is inside the tolerance band and uses only the assumptions in the prompt. Stop revising and measure. |

The choice "Wrong step" is correct for none of the four versions and appears as a choice in every version.

**Provenance:** All values come from the chapter's worked example in the section "Iterative Refinement" and from Chapter 3 (0.0736 N·m, 0.092 N·m, the 25 g link at 0.075 m). The replies are illustrative, were written for this sim, and are not output from any assistant. The sim labels them "illustrative".

**Rules:** The correct defect for each version is the Defect column. A classification is correct when it equals that column. The score counts correct first commits only. A torque is within tolerance when it is at least 0.0699 and at most 0.0773 N·m.

**Learner Activity:**

1. The learner sees the estimate, the tolerance rule, and the prompt for version 1. The reply for version 1 is shown.
2. The learner chooses one of the five defect names and presses Commit.
3. The sim reveals whether the choice is correct and shows the Why sentence. It then shows the one change made to the prompt for the next version.
4. Versions 2, 3, and 4 follow in the same way. After version 4 a summary shows the count correct and the four versions side by side as a revision log. The learner should notice that every revision changed one line and that the estimate made each defect visible.

**Feedback:** Four versions, fixed order, one attempt each. Correct: "Correct: <defect>. <Why>". Incorrect: "Not quite: <defect>. <Why>". A running count "Correct: n of 4" is shown. The summary says "Mastery reached" when the count is 3 or more, and otherwise shows the defect table again with "Review the five defects and try again". Trying again restarts at version 1.

**Starting State:** The estimate 0.0736 N·m, the tolerance rule, the version 1 prompt and reply, and the question "What is wrong with this reply?"

**Chapter Anchors:** The estimate is 0.0736 N·m with a tolerance of 5%, giving 0.0699 to 0.0773 N·m. The log has four versions. Version 3 gives 0.092 N·m, which is 25% above the estimate and comes from an assumed 25 g link at 0.075 m (0.0184 N·m). The limit is 0.09 N·m.
```

## Related Resources

- [Chapter 4: Context, Privacy, and Prompt Iteration](../../chapters/04-context-privacy-iteration/index.md)
