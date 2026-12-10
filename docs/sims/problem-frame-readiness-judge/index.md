---
title: "Problem Frame Readiness Judge"
description: "The learner will judge whether each of 8 problem cards is ready to decide, and name the faulty field of each card that is not, with at least 7 of the 8 judgments correct."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Problem Frame Readiness Judge



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 3: Framing Engineering Problems and Writing Prompts](../../chapters/03-framing-problems-prompts/index.md).

```text
Type: microsim
**sim-id:** problem-frame-readiness-judge<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of 8 problem cards is ready to decide, and name the faulty field of each card that is not, with at least 7 of the 8 judgments correct.

**Prerequisites:** given, unknown, engineering assumption, requirement, ready to decide, problem card (all defined in the sections "Structured Problem Solving" through "Checking the Frame" above).

**Evidence of Mastery:** For each of the 8 cards the learner commits one of five judgments: "Ready to decide", "Problem is in the givens", "Problem is in the unknown", "Problem is in the assumptions", or "Problem is in the requirement". A judgment is correct when it matches the Answer column in Content. Mastery is 7 of 8 correct on the first commit. Reading the reason after a judgment is feedback and not evidence.

**Misconceptions:** (1) A card with numbers is ready, whatever its units. (2) "Is it strong enough?" is a valid unknown. (3) A requirement with the word "strong" in it is testable. (4) Any assumption is acceptable as long as it is stated.

**Instructional Rationale:** Evaluate-level judgment needs a criterion applied to a case the learner has not seen. Eight cards that each differ in one field force the learner to apply the four-part "ready to decide" test and to say which field fails, instead of reciting the definitions.

**Content:**

Every card has four fields: Givens, Unknown, Assumptions, Requirement. The task on every card is the sensor-pod arm: "Decide whether the shoulder servo can hold the sensor pod with the arm stretched out." All values are labeled "illustrative". Cards are shown in this fixed order.

| # | Givens | Unknown | Assumptions | Requirement | Answer | Why (shown as feedback) |
|---|---|---|---|---|---|---|
| 1 | Pod mass 50 g; link length 150 mm; stall torque 0.18 N·m | Shoulder torque with the arm horizontal | Link has no mass; arm held still | Shoulder torque at most 0.09 N·m | Ready to decide | Every field is a quantity or a testable statement, with units and a number. |
| 2 | A small pod on a short link; a fairly strong servo | Shoulder torque with the arm horizontal | Link has no mass; arm held still | Shoulder torque at most 0.09 N·m | Problem is in the givens | The givens have no numbers or units, so the relationship \( \tau = m\,g\,d \) cannot be evaluated. |
| 3 | Pod mass 50 g; link length 150 mm; stall torque 0.18 N·m | Whether the arm works well | Link has no mass; arm held still | Shoulder torque at most 0.09 N·m | Problem is in the unknown | "Works well" is a judgment and not a quantity. The unknown is the torque. |
| 4 | Pod mass 50 g; link length 150 mm; stall torque 0.18 N·m | Shoulder torque with the arm horizontal | (none stated) | Shoulder torque at most 0.09 N·m | Problem is in the assumptions | With no assumptions written down, the calculation still uses some, and nobody can check them. |
| 5 | Pod mass 50 g; link length 150 mm; stall torque 0.18 N·m | Shoulder torque with the arm horizontal | Link has no mass; arm held still | The arm should be strong enough | Problem is in the requirement | "Strong enough" has no number, unit, or test, so no result can pass or fail it. |
| 6 | Pod mass 80 g; link length 100 mm; stall torque 0.18 N·m | Shoulder torque with the arm horizontal | Link has no mass; arm held still | Shoulder torque at most 0.09 N·m | Ready to decide | All fields are complete. The torque would be 0.080 × 9.81 × 0.100 = 0.078 N·m. |
| 7 | Pod mass 50; link length 150; stall torque 0.18 | Shoulder torque with the arm horizontal | Link has no mass; arm held still | Shoulder torque at most 0.09 N·m | Problem is in the givens | The numbers have no units, so grams could be read as kilograms and the answer would be off by a factor of 1000. |
| 8 | Pod mass 50 g; link length 150 mm; stall torque 0.18 N·m | The largest shoulder torque the pod can cause | The arm is held pointing straight up | Shoulder torque at most 0.09 N·m | Problem is in the assumptions | Pointing straight up makes the pod's torque zero, which hides the largest torque the unknown asks for. |

The answer key has 2 "Ready to decide", 2 "Problem is in the givens", 1 "Problem is in the unknown", 2 "Problem is in the assumptions", and 1 "Problem is in the requirement".

**Provenance:** The cards are written for this sim from the chapter's problem card. The values (50 g, 80 g, 150 mm, 100 mm, 0.18 N·m, 0.09 N·m) are the chapter's illustrative values, and the sim labels them "illustrative".

**Rules:** Each card has exactly one answer, as in the Answer column. A judgment is correct when it equals that column. The score counts correct first commits only. There is no partial credit.

**Learner Activity:**

1. The learner reads a card and its four fields, and chooses one of the five judgments.
2. The sim reveals whether the judgment is correct and shows the Why sentence for that card.
3. The learner moves to the next card. This repeats until all 8 are judged.
4. A summary shows the count correct out of 8 and lists each missed card with its correct answer and Why sentence.

**Feedback:** Eight cards, fixed order, one attempt each. Correct: "Correct: <answer>. <Why>". Incorrect: "Not quite: <answer>. <Why>". A running count "Correct: n of 8" is shown. The summary says "Mastery reached" when the count is 7 or more, and otherwise shows the four-part "ready to decide" test again with "Review the test and try again". Trying again restarts with all 8 cards.

**Starting State:** Card 1 with its four fields and the five judgments, and the question "Is this card ready to decide? If not, which field is the problem?"

**Chapter Anchors:** The "ready to decide" test has four parts (a named unknown quantity, givens with numbers and units, written and consistent assumptions, testable requirements). The card values are 50 g, 150 mm, 0.18 N·m, and 0.09 N·m, with the 80 g and 100 mm variant giving 0.078 N·m.
```

## Related Resources

- [Chapter 3: Framing Engineering Problems and Writing Prompts](../../chapters/03-framing-problems-prompts/index.md)
