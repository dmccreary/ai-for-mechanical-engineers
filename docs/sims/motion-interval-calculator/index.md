---
title: "Motion Interval Calculator"
description: "The learner will calculate displacement, distance traveled, average velocity, average speed, acceleration, final velocity, and distance covered for eight one-dimensional hand motions, with each answer within 2% of the model value and with the correct sign."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Motion Interval Calculator



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 9: Mechanics Models Checked with AI](../../chapters/09-mechanics-models-ai/index.md).

```text
Type: microsim
**sim-id:** motion-interval-calculator<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate displacement, distance traveled, average velocity, average speed, acceleration, final velocity, and distance covered for eight one-dimensional hand motions, with each answer within 2% of the model value and with the correct sign.

**Prerequisites:** displacement, distance traveled, average velocity, average speed, acceleration, the constant-acceleration equations, and the sign convention (positive toward +x or +z), all defined in the sections "Displacement and Velocity" and "Acceleration" above.

**Evidence of Mastery:** For each of eight challenges the learner types the requested values before the sim plays the motion. A challenge is correct on the first attempt when every requested value, with its sign, is within tolerance (see Rules). Mastery is 7 of 8 challenges correct on the first attempt. Watching the animation is not evidence.

**Misconceptions:** (1) Displacement and distance traveled are the same. (2) A negative acceleration always means the object slows down. (3) Velocity has no sign. (4) A round trip has a nonzero average velocity.

**Instructional Rationale:** Apply-level calculation with signs needs a commit-then-reveal loop. The animation shows direction after the learner commits, which lets the learner see why a negative sign belongs in an answer.

**Content:**

Every challenge uses a hand moving along the x axis, with +x to the right. The constant-acceleration challenges use g = 9.81 m/s² and ignore air.

| # | Situation | Values requested | Correct answer | Feedback when wrong |
|---|---|---|---|---|
| 1 | The hand moves from x = 0.040 m to x = 0.190 m in 0.50 s | Displacement (m), average velocity (m/s) | +0.150 m, +0.300 m/s | Displacement is final minus initial, 0.190 - 0.040 = 0.150 m. Divide by 0.50 s to get 0.300 m/s. |
| 2 | The hand returns from x = 0.190 m to x = 0.040 m in 0.60 s | Displacement (m), average velocity (m/s) | -0.150 m, -0.250 m/s | The hand moves toward -x, so both are negative. 0.150 / 0.60 = 0.250 m/s. |
| 3 | Challenges 1 and 2 as one trip of 1.10 s | Displacement (m), distance traveled (m), average velocity (m/s), average speed (m/s) | 0.000 m, 0.300 m, 0.000 m/s, 0.273 m/s | The hand ends where it started, so displacement and average velocity are zero. Distance counts both legs, 0.300 m, and 0.300 / 1.10 = 0.273 m/s. |
| 4 | The hand's velocity changes from +0.18 m/s to +0.30 m/s in 0.40 s | Acceleration (m/s²) | +0.30 m/s² | a = (0.30 - 0.18) / 0.40 = 0.30 m/s². |
| 5 | The hand moving at +0.30 m/s stops in 0.25 s | Acceleration (m/s²) | -1.2 m/s² | a = (0 - 0.30) / 0.25 = -1.2 m/s². The sign is negative because the change in velocity points toward -x. |
| 6 | The hand starts from rest and accelerates at +0.90 m/s² for 0.20 s | Final velocity (m/s), distance covered (m) | +0.18 m/s, 0.018 m | v = 0.90 × 0.20 = 0.18 m/s. Distance = ½ × 0.90 × 0.20² = 0.018 m. |
| 7 | The velocity changes from +0.20 m/s to -0.10 m/s in 0.30 s | Acceleration (m/s²) | -1.0 m/s² | The change in velocity is -0.10 - 0.20 = -0.30 m/s. Divide by 0.30 s to get -1.0 m/s². |
| 8 | A pod is released from rest and falls for 0.15 s, with up taken as positive | Final velocity (m/s), distance fallen (m) | -1.47 m/s, 0.110 m | Falling is downward, so v = -9.81 × 0.15 = -1.47 m/s. The distance fallen is ½ × 9.81 × 0.15² = 0.110 m, reported as a positive length. |

**Provenance:** Challenge 6 uses the chapter's worked example for acceleration. Challenges 1 to 5, 7, and 8 are constructed for this sim with illustrative values. g = 9.81 m/s² is the value used throughout the book.

**Rules:** Displacement is x_final - x_initial. Average velocity is displacement divided by elapsed time. Distance traveled is the sum of the lengths of the legs. Average speed is distance divided by elapsed time. Average acceleration is the change in velocity divided by elapsed time. For constant acceleration, v = v0 + a t and Δx = v0 t + ½ a t². A value is within tolerance when it differs from the model value by at most 2% of the model value, or by at most 0.005 in the answer's unit when the model value is 0. A value with the wrong sign is wrong.

**Learner Activity:**

1. The learner reads a challenge and types each requested value with its sign.
2. The learner presses Check. The sim plays the motion of the hand along a rail, with an arrow for its velocity and a second arrow for its acceleration where one applies.
3. The learner compares the arrows with the signs typed. The learner should notice that in challenge 5 the acceleration arrow points opposite to the velocity arrow.
4. After the eighth challenge a summary lists each missed challenge with its feedback.

**Feedback:** Eight challenges in fixed order, two attempts each. A wrong first answer shows the "Feedback when wrong" text and allows one more try. After a second wrong answer the model values and the worked steps are shown, and the challenge counts as missed. A running count "First-attempt correct: n of 8" is shown, and the summary says "Mastery reached" at 7 or more.

**Starting State:** Challenge 1 is shown with the hand at x = 0.040 m at rest and empty answer boxes. The question on screen is "Where does the hand end up, and what was its average velocity?"

**Chapter Anchors:** The chapter's worked example for acceleration: rest to 0.18 m/s in 0.20 s gives 0.90 m/s² and 0.018 m, and slowing to a stop gives -0.90 m/s². The chapter states that g is 9.81 m/s² and that a hand moving out 0.150 m and back has displacement zero and distance 0.300 m.
```

## Related Resources

- [Chapter 9: Mechanics Models Checked with AI](../../chapters/09-mechanics-models-ai/index.md)
