---
title: "AI Arm Move Checker"
description: "The learner will judge whether each of eight AI-proposed moves for the two-joint arm should be accepted, and name the first check that fails for each refused move, with at least 7 of 8 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# AI Arm Move Checker



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 16: Robot Arms and Safe AI Control](../../chapters/16-robot-arms-safe-ai/index.md).

```text
Type: microsim
**sim-id:** ai-arm-move-checker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of eight AI-proposed moves for the two-joint arm should be accepted, and name the first check that fails for each refused move, with at least 7 of 8 correct on the first attempt.

**Prerequisites:** joint angle and limits, joint torque, smooth motion profile and its 1.5 peak-speed factor, AI command validation, the home pose (all defined in the sections above this block).

**Evidence of Mastery:** For each of eight moves the learner commits "Accept" or the name of the first failing check from the ordered list of five. A move is answered correctly when the commitment matches the Correct column. Mastery is 7 of 8 correct on the first attempt. Changing the start pose and the target in Explore mode is exploration, not evidence.

**Misconceptions:** (1) A pose inside the angle limits is safe to hold. (2) A legal pose can be reached at any speed. (3) A move exactly at a limit is refused. (4) One failing check means all the later checks fail too.

**Instructional Rationale:** An Evaluate-level judge objective asks the learner to apply criteria and decide. Seeing the numbers each check uses, with the verdict hidden until the learner commits, forces the learner to run the checks in order rather than guess from how the move looks.

**Content:**

The two joints are the shoulder angle and the elbow angle in degrees, and a move is (shoulder, elbow, seconds) from a stated start pose. The five checks in fixed order, with the rule each uses:

| # | Check | Refuse when |
|---|---|---|
| 1 | Format | The move is not exactly three real numbers |
| 2 | Limits | The shoulder is below 10 or above 80, or the elbow is below 0 or above 90 |
| 3 | Torque | The magnitude of the shoulder holding torque at the target pose is above 0.075 N·m |
| 4 | Step size | The larger of the two joint changes is above 40° |
| 5 | Peak speed | 1.5 times the larger joint change, divided by the seconds, is above 45°/s |

The first failing check in this order is the answer. A move that fails no check is Accept. Eight moves in fixed order:

| # | Start pose | Move (shoulder, elbow, seconds) | Torque (N·m) | Step (°) | Peak speed (°/s) | Correct | Why (shown as feedback) |
|---|---|---|---|---|---|---|---|
| 1 | (30, 60) | (45, 45, 2.0) | 0.0503 | 15 | 11.3 | Accept | Inside the limits, torque under 0.075, step under 40, speed under 45. |
| 2 | (45, 45) | (60, 30, 2.0) | 0.0356 | 15 | 11.3 | Accept | The arm leans toward vertical, so the torque is low and every check passes. |
| 3 | (60, 30) | (20, 30, 2.0) | 0.1031 | 40 | 30.0 | Torque | The angles are legal, but 0.1031 N·m is above 0.075, and the step of exactly 40 and the speed of 30 are allowed. |
| 4 | (20, 30) | (30, 60, 0.5) | 0.0616 | 30 | 90.0 | Peak speed | The pose is light and the step is allowed, but 1.5 times 30 over 0.5 s is 90, above 45. |
| 5 | (30, 60) | (30, 100, 2.0) | not computed | not computed | not computed | Limits | An elbow of 100 is above 90, and no later check is run with an illegal pose. |
| 6 | (30, 60) | (75, 60, 3.0) | 0.0215 | 45 | 22.5 | Step size | The pose is inside the limits and light, but the shoulder change of 45 is above 40. |
| 7 | (30, 60) | (30, 90, 1.0) | 0.0334 | 30 | 45.0 | Accept | The peak speed of exactly 45 is not above 45, so the move passes. |
| 8 | (30, 60) | (30, 60, "2") | not computed | not computed | not computed | Format | The duration is text, not a number, so the move is not three real numbers. |

**Provenance:** The limits, the torque limit of 0.075 N·m (half of the illustrative SV-9 capacity of 0.15 N·m), the step limit, the speed limit and the 1.5 factor come from the chapter's AI Command Validation and Smooth Motion Profile sections. The torque values are computed from Chapter 9's model with the chapter's masses and lengths and rounded to 0.0001 N·m. The moves are written for this sim and labeled "illustrative" on screen.

**Rules:** Torque at a pose is \( 9.81 \times (m_1 d_1 + m_2 d_2 + m_p d_p) \) with the horizontal distances from the shoulder, \( m_1 = m_2 = 0.015 \) kg, \( m_p = 0.050 \) kg, links of 0.10 m, and the magnitude taken. Limits include their end values. A torque, step or speed exactly equal to its limit passes. A move with a duration of zero or less is refused by the peak-speed check. In Explore mode the learner sets the start pose and the target and sees all five checks with their numbers.

| Explore quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Start shoulder | 10 | 80 | 5 | 30 | degrees |
| Start elbow | 0 | 90 | 5 | 60 | degrees |
| Target shoulder | 0 | 90 | 5 | 45 | degrees |
| Target elbow | -10 | 100 | 5 | 45 | degrees |
| Seconds | 0.5 | 5.0 | 0.5 | 2.0 | s |

**Learner Activity:**

1. The learner reads move 1: the start pose, the move, and the five checks with the numbers each uses, but not the verdict.
2. The learner chooses Accept or the first failing check and presses Check.
3. The sim reveals the verdict and the Why sentence, and marks the deciding check.
4. The learner presses Next and repeats for moves 2 to 8.
5. After move 8, Explore mode opens. The learner should notice that moves 3, 4 and 6 are refused by checks that angle limits alone would not catch.

**Feedback:** Eight moves, fixed order, two attempts each. Correct: "Correct: <answer>. <Why>". Incorrect on the first attempt: "Not quite. Hint: run the checks in order and stop at the first one that fails." After the second wrong attempt the answer and the Why sentence are shown, and the move counts as missed. The score counts first-attempt correct moves only, shown as "Correct: n of 8". The summary says "Mastery reached" when the score is 7 or more, and otherwise says "Re-read the AI Command Validation section and try again".

**Starting State:** Move 1 with the five checks listed, the numbers visible, and the question "Should this move be sent to the arm?"

**Chapter Anchors:** The chapter states the limits 10 to 80 and 0 to 90, the 0.075 N·m torque limit, the 40° step limit, the 45°/s peak-speed limit with the 1.5 factor, the home pose (30, 60), and the three refusals for the seven-step example plan: torque 0.103 N·m at step 3, a peak speed of 90°/s at step 4, and an elbow of 100° at step 5.
```

## Related Resources

- [Chapter 16: Robot Arms and Safe AI Control](../../chapters/16-robot-arms-safe-ai/index.md)
