---
title: "Arm Sketch Distance Reader"
description: "The learner will calculate the horizontal distance and the pod torque from an engineering sketch of the arm at three angles, with at least 5 of the 6 answers within tolerance."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Arm Sketch Distance Reader



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 3: Framing Engineering Problems and Writing Prompts](../../chapters/03-framing-problems-prompts/index.md).

```text
Type: microsim
**sim-id:** arm-sketch-distance-reader<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the horizontal distance and the pod torque from an engineering sketch of the arm at three angles, with at least 5 of the 6 answers within tolerance.

**Prerequisites:** engineering sketch, horizontal distance, torque \( \tau = m g d \), \( d = L\cos\theta \) (all defined in the section "Engineering Sketch" above; the torque relationship is from Chapter 1).

**Evidence of Mastery:** For each of three sketches the learner types two numbers before any answer is shown: the horizontal distance \( d \) from the shoulder axis to the pod's weight line, in meters, and the pod's torque, in N·m. An answer is correct when it is within the tolerance in Content. Mastery is 5 of 6 answers correct on the first commit. Looking at the sketch before typing is not evidence until an answer is committed.

**Misconceptions:** (1) The distance in the torque equation is the link length at every angle. (2) Torque depends on the angle in a way that has nothing to do with distance. (3) A raised arm needs more torque than a level one.

**Instructional Rationale:** An Apply-level calculation needs a case to apply the formula to. Reading the distance off a labeled sketch and then calculating forces the learner to use the sketch as a source of givens, which is its job.

**Content:**

Each sketch shows: the shoulder axis O; a straight link of length 0.150 m at the stated angle above horizontal; the pod (mass 0.050 kg) at the tip; a downward arrow for the pod's weight; and a horizontal dimension line from O to the arrow's line, left unlabeled for the learner. The link's own weight is ignored in these three sketches. Values use \( g = 9.81 \) m/s². All values are labeled "illustrative".

| Sketch | Angle \( \theta \) | Correct \( d \) (m) | Tolerance on \( d \) | Correct \( \tau \) (N·m) | Tolerance on \( \tau \) | Why (shown as feedback) |
|---|---|---|---|---|---|---|
| A | 0° | 0.150 | ±0.002 m | 0.074 | ±0.002 N·m | The link is horizontal, so \( d = 0.150 \) m and \( \tau = 0.4905 \times 0.150 = 0.0736 \) N·m. |
| B | 30° | 0.130 | ±0.002 m | 0.064 | ±0.002 N·m | \( d = 0.150 \cos 30^\circ = 0.1299 \) m, so \( \tau = 0.4905 \times 0.1299 = 0.0637 \) N·m. |
| C | 60° | 0.075 | ±0.002 m | 0.037 | ±0.002 N·m | \( d = 0.150 \cos 60^\circ = 0.075 \) m, so \( \tau = 0.4905 \times 0.075 = 0.0368 \) N·m. |

For each sketch, the likely wrong answer for \( d \) is 0.150 m (the link length) and the sim names it in the feedback.

**Provenance:** The values come from the chapter's worked example in the section "Engineering Sketch". The pod mass, link length, and angles are illustrative.

**Rules:** \( d = 0.150\cos\theta \) in meters and \( \tau = 0.050 \times 9.81 \times d \) in N·m. An answer is correct when its absolute difference from the correct value is at most the tolerance. The torque is checked against the correct \( d \) for that sketch, not against the learner's own \( d \), so one wrong distance does not cause a second wrong answer.

**Learner Activity:**

1. The learner sees sketch A with its dimension line unlabeled, types the horizontal distance \( d \), and types the torque, then presses Check.
2. The sim shows both answers as correct or incorrect and displays the Why sentence.
3. Sketches B and C follow in the same way.
4. A summary compares the three distances and torques. The learner should notice that the torque falls as the angle rises, although the link length never changes.

**Feedback:** Three sketches, fixed order (A, B, C), one attempt per answer. Correct: "Correct: <value>. <Why>". Incorrect for \( d \) equal to 0.150 at B or C: "Not quite: 0.150 m is the link length. The weight acts straight down, so use the horizontal distance." Other incorrect answers show the correct value and the Why sentence. A running count "Correct: n of 6" is shown. The summary says "Mastery reached" at 5 or more.

**Starting State:** Sketch A with the arm horizontal, an empty answer for \( d \), and the question "How far, horizontally, is the pod's weight from the shoulder axis?"

**Chapter Anchors:** Pod 50 g, link 150 mm, torques 0.0736 N·m at 0°, 0.0637 N·m at 30°, and 0.0368 N·m at 60°, with the horizontal distance \( d = 0.150\cos\theta \).
```

## Related Resources

- [Chapter 3: Framing Engineering Problems and Writing Prompts](../../chapters/03-framing-problems-prompts/index.md)
