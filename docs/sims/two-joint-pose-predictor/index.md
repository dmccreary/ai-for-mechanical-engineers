---
title: "Two-Joint Pose Predictor"
description: "The learner will calculate the hand position \\( (x,\\ z) \\) of the two-joint arm from its shoulder and elbow angles, to within 0.002 m on each coordinate, in six problems, with at least 5 of 6 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Two-Joint Pose Predictor



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 16: Robot Arms and Safe AI Control](../../chapters/16-robot-arms-safe-ai/index.md).

```text
Type: microsim
**sim-id:** two-joint-pose-predictor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the hand position \( (x,\ z) \) of the two-joint arm from its shoulder and elbow angles, to within 0.002 m on each coordinate, in six problems, with at least 5 of 6 correct on the first attempt.

**Prerequisites:** link, joint, joint angle and limits, the angle convention (shoulder from horizontal, elbow from link 1, counterclockwise positive), forward kinematics (all defined in the sections above this block).

**Evidence of Mastery:** For each of six problems the learner types the \( x \) and \( z \) coordinates in meters before the arm is shown at that pose. A problem is correct when both coordinates are within 0.002 m of the Correct columns in Content. Mastery is 5 of 6 correct on the first attempt. Changing the angles in Explore mode is exploration, not evidence.

**Misconceptions:** (1) Link 2 points at the elbow angle alone, not at the shoulder angle plus the elbow angle. (2) The hand's \( x \) is always positive. (3) Angles go into sine and cosine in degrees without conversion.

**Instructional Rationale:** An Apply-level calculate objective needs repeated use of a formula on new numbers with an immediate check. Committing the numbers before the arm is drawn makes the learner do the arithmetic, and the drawing then confirms or corrects the sign and the quadrant.

**Content:**

Both links are 0.10 m, and \( x \) and \( z \) are in meters from the shoulder axis, with \( x \) to the right and \( z \) up. The joint limits are shoulder 10° to 80° and elbow 0° to 90°. Six problems in fixed order:

| # | Shoulder (°) | Elbow (°) | Correct \( x \) (m) | Correct \( z \) (m) | Why (shown as feedback) |
|---|---|---|---|---|---|
| 1 | 30 | 60 | 0.0866 | 0.1500 | Link 2 points at 90°. \( x = 0.1\cos 30° + 0.1\cos 90° = 0.0866 \) and \( z = 0.1\sin 30° + 0.1\sin 90° = 0.1500 \). |
| 2 | 10 | 0 | 0.1970 | 0.0347 | The arm is straight, so the hand is 0.20 m out at 10°: \( 0.2\cos 10° = 0.1970 \) and \( 0.2\sin 10° = 0.0347 \). |
| 3 | 80 | 90 | -0.0811 | 0.1158 | Link 2 points at 170°. \( x = 0.1\cos 80° + 0.1\cos 170° = 0.0174 - 0.0985 \), which is negative, so the hand is behind the shoulder axis. |
| 4 | 45 | 45 | 0.0707 | 0.1707 | Link 2 points at 90°. \( x = 0.1\cos 45° = 0.0707 \) and \( z = 0.1\sin 45° + 0.1 = 0.1707 \). |
| 5 | 60 | 30 | 0.0500 | 0.1866 | Link 2 points at 90°. \( x = 0.1\cos 60° = 0.0500 \) and \( z = 0.1\sin 60° + 0.1 = 0.1866 \). |
| 6 | 30 | 90 | 0.0366 | 0.1366 | Link 2 points at 120°. \( x = 0.0866 - 0.0500 = 0.0366 \) and \( z = 0.0500 + 0.0866 = 0.1366 \). |

| Explore quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Shoulder angle | 10 | 80 | 5 | 30 | degrees |
| Elbow angle | 0 | 90 | 5 | 60 | degrees |

**Provenance:** The formula and the angle convention come from this chapter's Forward Kinematics and Joint Angle and Limits sections, which match Chapters 7 and 9. The coordinates are computed from the formula and rounded to 0.0001 m. The problems are written for this sim and labeled "illustrative" on screen.

**Rules:** \( x = l_1\cos\theta_1 + l_2\cos(\theta_1+\theta_2) \) and \( z = l_1\sin\theta_1 + l_2\sin(\theta_1+\theta_2) \), with \( l_1 = l_2 = 0.10 \) m and angles in degrees converted to radians for the calculation. The hand is never farther than 0.20 m from the shoulder axis. An answer is correct when each coordinate is within 0.002 m of the table value, with the sign counted.

**Learner Activity:**

1. The learner reads problem 1: the two angles and the convention, with no drawing of the arm.
2. The learner types \( x \) and \( z \) in meters and presses Check.
3. The sim draws the arm at those angles with the two link vectors adding to the hand position, marks the learner's point and the correct point, and shows the Why sentence.
4. The learner presses Next and repeats for problems 2 to 6.
5. After problem 6, Explore mode opens, and the learner changes the angles and watches the hand move. The learner should notice that the hand can sit behind the shoulder axis even though both joint angles are positive.

**Feedback:** Six problems, fixed order, two attempts each. Correct: "Correct: \( (x,\ z) \) = the table values. <Why>". Incorrect on the first attempt: "Not quite. Hint: link 2 points at the shoulder angle plus the elbow angle." After the second wrong attempt the correct values and the Why sentence are shown, and the problem counts as missed. The score counts first-attempt correct problems only, shown as "Correct: n of 6". The summary says "Mastery reached" when the score is 5 or more, and otherwise says "Re-read the Forward Kinematics section and try again".

**Starting State:** Problem 1 with an empty answer for \( x \) and \( z \), and the question "Where is the hand?"

**Chapter Anchors:** The chapter's corner table gives the hand at (10°, 0°) as (0.1970, 0.0347) m, at (10°, 90°) as (0.0811, 0.1158) m, at (80°, 0°) as (0.0347, 0.1970) m, and at (80°, 90°) as (-0.0811, 0.1158) m. The home pose (30°, 60°) gives (0.0866, 0.1500) m, and link 2 points at the sum of the two angles.
```

## Related Resources

- [Chapter 16: Robot Arms and Safe AI Control](../../chapters/16-robot-arms-safe-ai/index.md)
