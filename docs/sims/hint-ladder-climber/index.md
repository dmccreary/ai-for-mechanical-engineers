---
title: "Hint Ladder Climber"
description: "The learner will use a five-rung hint ladder, one rung at a time, to reach a correct torque within 0.0005 N·m on two problems, after first committing an unaided attempt."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Hint Ladder Climber



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 6: Learning with AI and Academic Integrity](../../chapters/06-learning-with-ai-integrity/index.md).

```text
Type: microsim
**sim-id:** hint-ladder-climber<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** use<br/>
**Learning Objective:** The learner will use a five-rung hint ladder, one rung at a time, to reach a correct torque within 0.0005 N·m on two problems, after first committing an unaided attempt.

**Prerequisites:** torque, uniform link, hint ladder, attempt-first rule, productive struggle (defined in this chapter above this block or in Chapters 1 and 5).

**Evidence of Mastery:** For each of two problems, the learner types an unaided first attempt before any hint is available. The attempt is correct when it is within ±0.0005 N·m of the model answer. If it is not, the learner requests rungs in order and re-answers after each. Each submitted answer is evidence. Reading a rung without answering is exploration. Mastery is a correct answer on both problems at rung 3 or lower.

**Misconceptions:** (1) The link's weight acts at its far end, which doubles the torque. (2) A mass in grams can be used directly in \( m g \). (3) Force alone is a torque. (4) Asking for the most help first is the efficient way to learn.

**Instructional Rationale:** Apply-level practice needs the learner to carry out the procedure, not watch it. Withholding the hints until after a committed attempt makes the learner do the retrieval and setup, and the rungs add only the help that the wrong answer calls for.

**Content:**

Problem A: A uniform link has a mass of 40 g and a length of 200 mm. Find the torque of its weight about the shoulder end, in N·m. Model answer: 0.0392 N·m, from \( 0.040 \times 9.81 \times 0.100 \).

Problem B: A uniform link has a mass of 30 g and a length of 240 mm. Find the torque of its weight about the shoulder end, in N·m. Model answer: 0.0353 N·m, from \( 0.030 \times 9.81 \times 0.120 \).

Rungs for Problem A:

| Rung | Text shown |
|---|---|
| 1 | This is torque from a weight: force times perpendicular distance. |
| 2 | Where does the weight of a uniform link act, and how far is that point from the shoulder? |
| 3 | Convert 40 g to kilograms, multiply by 9.81 m/s² to get the force, then multiply by the distance in meters. |
| 4 | \( \tau = (0.040\ \text{kg})(9.81\ \text{m/s}^2)(\_\_\ \text{m}) \) |
| 5 | A solved example: a 25 g link, 150 mm long, gives \( 0.025 \times 9.81 \times 0.075 = 0.0184 \) N·m. Repeat with your numbers. |

Rungs for Problem B:

| Rung | Text shown |
|---|---|
| 1 | This is torque from a weight: force times perpendicular distance. |
| 2 | Where does the weight of a uniform link act, and how far is that point from the shoulder? |
| 3 | Convert 30 g to kilograms, multiply by 9.81 m/s² to get the force, then multiply by the distance in meters. |
| 4 | \( \tau = (0.030\ \text{kg})(9.81\ \text{m/s}^2)(\_\_\ \text{m}) \) |
| 5 | A solved example: a 50 g link, 100 mm long, gives \( 0.050 \times 9.81 \times 0.050 = 0.0245 \) N·m. Repeat with your numbers. |

Known wrong answers and their feedback (a wrong answer matches when it is within 1% of the listed value):

| Problem | Wrong answer | Cause | Feedback shown |
|---|---|---|---|
| A | 0.0785 N·m | Used the full 0.200 m length | The weight of a uniform link acts at its midpoint, 0.100 m out, not at the end. |
| A | 39.2 | Used grams in \( m g \) | The mass must be in kilograms. 40 g is 0.040 kg. |
| A | 0.392 | Left out the distance | 0.392 N is a force. A torque is that force times a distance. |
| B | 0.0706 N·m | Used the full 0.240 m length | The weight of a uniform link acts at its midpoint, 0.120 m out, not at the end. |
| B | 35.3 | Used grams in \( m g \) | The mass must be in kilograms. 30 g is 0.030 kg. |
| B | 0.294 | Left out the distance | 0.294 N is a force. A torque is that force times a distance. |

**Provenance:** Both problems and all numbers are invented for this chapter and are labeled illustrative in the sim. The rung texts follow the table in the chapter section "Hint Ladder". The value \( g = 9.81 \) m/s² is the standard value used throughout the book.

**Rules:** The model answer is \( m g (L/2) \) with \( m \) in kilograms, \( L \) in meters, and \( g = 9.81 \) m/s², rounded to four decimal places. An answer is correct when its absolute difference from the model answer is <= 0.0005 N·m. The learner may request only the next unrevealed rung, so rungs cannot be skipped. Revealed rungs stay visible. The rung count for a problem is the highest rung revealed when the correct answer is submitted, and 0 if the unaided attempt is correct.

**Learner Activity:**

1. The learner reads Problem A and types an unaided attempt in N·m before any rung is available.
2. If the attempt is correct, the sim records rung 0 and moves on. If it is not, the sim shows the feedback for a known wrong answer, or "Not within 0.0005 N·m. Request a hint" for any other value.
3. The learner requests rung 1, reads it, and types a new answer. This repeats up to rung 5. After a wrong answer at rung 5, the sim shows the full worked solution and records rung 5 as missed.
4. The same sequence runs for Problem B.
5. The sim then shows the rung count for each problem and the sentence "Fewer rungs mean more of the thinking was yours."

**Feedback:** Two problems, fixed order, unlimited answers per rung but only forward rung movement. Correct: "Correct: \( \tau \) = <model answer> N·m, reached at rung <n>." Incorrect: the matching row of the feedback table, otherwise the generic message. At the end the sim reports rung counts only, and mastery is stated as met when both counts are <= 3.

**Starting State:** Problem A is shown with an empty answer box and no rungs. The question on screen is "What can you do before asking for any help?"

**Chapter Anchors:** The chapter's hint ladder has five rungs named name the idea, ask a guiding question, give the setup, fill in blanks, and show a similar solved problem. The chapter's table uses the 40 g link and the 25 g solved example with the value 0.0184 N·m.
```

## Related Resources

- [Chapter 6: Learning with AI and Academic Integrity](../../chapters/06-learning-with-ai-integrity/index.md)
