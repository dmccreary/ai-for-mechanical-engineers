---
title: "Vector Component Resolver"
description: "The learner will calculate the x and z components of a vector and the components, magnitude, and direction of the sum of two vectors for six challenge cases, with each answer within 2% of the model value."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Vector Component Resolver



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 9: Mechanics Models Checked with AI](../../chapters/09-mechanics-models-ai/index.md).

```text
Type: microsim
**sim-id:** vector-component-resolver<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the x and z components of a vector and the components, magnitude, and direction of the sum of two vectors for six challenge cases, with each answer within 2% of the model value.

**Prerequisites:** scalar, vector, magnitude, vector components, tip-to-tail addition, the sign convention (x to the right, z up, angles counterclockwise from +x), and the plain-language meanings of distance, displacement, speed, velocity, weight, and energy, all defined in the sections "Scalar and Vector" and "Vector Components" above.

**Evidence of Mastery:** In each of six challenges the learner types the requested numbers before the sim draws the answer arrows. A challenge counts as correct on the first attempt when every requested value is within tolerance (see Rules). Mastery is 5 of 6 challenges correct on the first attempt. The warm-up sorting in Part A is practice and is not evidence. Rotating a free vector to see its components change is exploration and is not evidence.

**Misconceptions:** (1) The magnitude of a sum equals the sum of the magnitudes. (2) The sine goes with the horizontal component and the cosine with the vertical one. (3) A negative component means a smaller quantity, not a direction. (4) Speed and distance are vectors.

**Instructional Rationale:** Apply-level calculation needs repeated practice with a check. The learner commits numbers before the sim shows the arrows, so a wrong sign or a swapped sine and cosine is caught against the picture, not only against a score.

**Content:**

Part A, warm-up with eight quantities. The learner labels each Scalar or Vector, and the "Why" is shown as feedback.

| # | Quantity shown | Answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | Mass of the pod, 0.050 kg | Scalar | A number and a unit describe it completely |
| 2 | Weight of the pod, 0.49 N straight down | Vector | It has a direction, down |
| 3 | Temperature of the room, 20 °C | Scalar | No direction is involved |
| 4 | Speed of the hand, 0.18 m/s | Scalar | Speed is the magnitude of velocity and has no direction |
| 5 | Velocity of the hand, 0.18 m/s in the +x direction | Vector | A speed together with a direction |
| 6 | Distance the hand travels along its curved path, 0.091 m | Scalar | Path length has no direction |
| 7 | Displacement of the hand from (0.0866, 0.150) m to (0.000, 0.1732) m | Vector | It points from the start to the end |
| 8 | Energy needed to lift the pod 0.10 m, 0.049 J | Scalar | Energy has no direction |

Part B, six challenges in fixed order. The learner types every requested value, with units shown.

| # | Task | Given | Values requested | Correct answer | Feedback when wrong |
|---|---|---|---|---|---|
| 1 | Resolve | A string pulls with 2.0 N at 30° | Fx, Fz in N | 1.73, 1.00 | Fx = 2.0 cos 30° = 1.73 N and Fz = 2.0 sin 30° = 1.00 N. At 30° from the x axis the x part is the larger one. |
| 2 | Resolve | The hand's velocity is 0.18 m/s at 120° | vx, vz in m/s | -0.09, +0.156 | cos 120° = -0.5, so vx = -0.09 m/s, which means moving toward -x. sin 120° = 0.866 gives vz = 0.156 m/s. |
| 3 | Resolve | The pod's weight, 0.49 N, acts straight down (270°) | Fx, Fz in N | 0.00, -0.49 | cos 270° = 0 and sin 270° = -1, so all of the weight is in the z direction and it is negative because it points down. |
| 4 | Add | Link 1 is 0.10 m at 30°; link 2 is 0.10 m at 90° | x, z in m; magnitude in m; direction in degrees | 0.0866, 0.1500; 0.1732; 60.0 | Add components: x = 0.0866 + 0.0000 and z = 0.0500 + 0.1000. Adding the lengths gives 0.20 m, which is wrong because the links do not point the same way. |
| 5 | Add | Force 1 is 3.0 N at 0°; force 2 is 4.0 N at 90° | x, z in N; magnitude in N; direction in degrees | 3.0, 4.0; 5.0; 53.1 | The components are (3.0, 0.0) and (0.0, 4.0), so the sum is (3.0, 4.0) and the magnitude is 5.0 N. Adding magnitudes gives 7.0 N, which is wrong. |
| 6 | Add | Force 1 is 5.0 N at 0°; force 2 is 5.0 N at 180° | x, z in N; magnitude in N | 0.0, 0.0; 0.0 | The forces point in opposite directions and cancel. The sum of magnitudes, 10 N, is wrong. No direction is asked, because a zero vector has none. |

**Provenance:** The warm-up quantities and the link vectors come from the sections "Scalar and Vector" and "Vector Components" and from Chapter 7's two-link example. The 3.0 N and 4.0 N forces and the 5.0 N opposite forces are constructed for this sim. All values are illustrative.

**Rules:** For a vector of magnitude A at angle θ counterclockwise from +x, Ax = A cos θ and Az = A sin θ. A sum is found by adding components. The magnitude is √(x² + z²). The direction is atan2(z, x) in degrees from 0 to 360. A value is within tolerance when its difference from the model value is at most 0.02 times the magnitude of the given vector (challenges 1 to 3) or of the larger given vector (challenges 4 to 6). The direction is within tolerance when it differs by at most 1°. Sign matters: a value with the wrong sign is wrong.

**Learner Activity:**

1. The learner labels the eight warm-up quantities in Part A, one at a time, and sees the reason after each.
2. In Part B the learner reads a challenge, types every requested value, and presses Check.
3. The sim draws the given vectors, the learner's answer, and the model answer on the same axes, with the components shown as dashed legs.
4. If the answer is wrong, the learner sees the feedback text and tries once more. The learner should notice how a sign error flips the arrow into the wrong quadrant.
5. After the six challenges, a summary lists the challenges missed and the feedback for each.

**Feedback:** Warm-up items have one attempt and show the answer at once. Challenges have two attempts each, in fixed order. A correct answer shows "Correct" and the model values. A wrong first answer shows the "Feedback when wrong" text and allows one more try. After a second wrong answer the model values and the full worked steps are shown, and the challenge counts as missed. A running count "First-attempt correct: n of 6" is shown, and the summary says "Mastery reached" at 5 or more.

**Starting State:** Part A item 1 is shown, with the question "Is this quantity a scalar or a vector?"

**Chapter Anchors:** The chapter states a string force of 2.0 N at 30° gives components 1.73 N and 1.00 N; a velocity of 0.18 m/s at 120° gives -0.09 m/s and +0.156 m/s; link vectors of 0.10 m at 30° and at 90° sum to (0.0866, 0.150) m with magnitude 0.1732 m at 60°; the sum of magnitudes is 0.20 m.
```

## Related Resources

- [Chapter 9: Mechanics Models Checked with AI](../../chapters/09-mechanics-models-ai/index.md)
