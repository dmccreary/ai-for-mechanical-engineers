---
title: "Robot Arms and Safe AI Control"
description: "Describe a two-joint robot arm with links, joints, angles, and kinematics, predict its hand position and holding torque, then learn what must be true before an AI plan may move it: limits, validation, dry runs, stops, and human checks."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 18:37:52"
version: 1.11
---

# Robot Arms and Safe AI Control

## Summary

This chapter uses the robot arm as the course's running mechanical system. Students study links, joints, degrees of freedom, forward and inverse kinematics, torque, repeatability, and smooth motion, build a two-joint arm prototype, and learn emergency stops and how to validate any AI command before a machine moves.

## Concepts Covered

This chapter covers the following 19 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| AI Agent | 2 |
| Human in the Loop | 2 |
| Safety-Critical Decision | 2 |
| Ethical Dilemma Analysis | 1 |
| Robot Arm | 18 |
| Links and Joints | 14 |
| Servo Power Supply | 2 |
| Robot Repeatability | 1 |
| Emergency Stop | 2 |
| Degrees of Freedom | 3 |
| Joint Angle and Limits | 9 |
| Joint Torque | 1 |
| Joint Calibration | 1 |
| Arm Workspace | 2 |
| Forward Kinematics | 3 |
| Smooth Motion Profile | 1 |
| AI Command Validation | 1 |
| Inverse Kinematics | 1 |
| Two-Joint Arm Prototype | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Engineering, Units, and Estimation](../01-engineering-units-estimation/index.md)
- [Chapter 2: How AI Assistants Work and Where They Fail](../02-how-ai-assistants-work/index.md)
- [Chapter 4: Context, Privacy, and Prompt Iteration](../04-context-privacy-iteration/index.md)
- [Chapter 5: Verifying AI Output](../05-verifying-ai-output/index.md)
- [Chapter 6: Learning with AI and Academic Integrity](../06-learning-with-ai-integrity/index.md)
- [Chapter 9: Mechanics Models Checked with AI](../09-mechanics-models-ai/index.md)
- [Chapter 11: Electricity and Circuit Safety](../11-electricity-circuit-safety/index.md)
- [Chapter 12: Sensors, Actuators, and Fault Isolation](../12-sensors-actuators/index.md)
- [Chapter 13: Measurement, Uncertainty, and Calibration](../13-measurement-uncertainty/index.md)
- [Chapter 15: Engineering Design with AI](../15-engineering-design-ai/index.md)

!!! mascot-welcome "Make the Machine Earn Its Motion"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    By the end of this chapter you can take a motion plan written by an assistant, check it against the arm's limits and its weakest pose, and decide whether a machine may move at all. It starts with the two-joint arm you have been calculating since Chapter 1. Trust, then measure!

Until now, a wrong AI answer cost you a wrong number. A servo sent somewhere it should not go can strip a gear, and a pinch point can hurt a finger. The arm has been the running example: a marker's torque in Chapter 1, a hand position in Chapter 7, a holding torque in Chapter 9, a servo in Chapter 12. This chapter joins those pieces into one machine, then asks what must be true before a program may move it.

The core labs use the Pico-and-servo two-joint arm, so every team can work at once. The lab's two shared full arms are for demonstrations and team projects, and you never build or rewire them.

## The Arm as a Mechanical System

### Robot Arm

A **robot arm** is a programmable machine of rigid pieces joined by motorized joints, built to move a tool to a chosen place. Every arm combines five roles. The robot arm book's [What Is a Robot Arm?](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/#what-is-a-robot-arm) section compares its parts with your own arm.

**Worked example.** Name each role for the prototype you build in this chapter, and where you met the part.

| Role | Part in the prototype | Met in |
|---|---|---|
| Structure | Two printed links, each 0.10 m, on a fixed base | Chapters 3 and 9 |
| Actuator | One SV-9 servo at the shoulder, one at the elbow | Chapter 12 |
| Sensor | Potentiometers on the joints, read by the ADC (optional here) | Chapter 12 |
| Controller | A Raspberry Pi Pico 2 W (or original Pico) running MicroPython | Chapter 10 |
| Power | A separate 5.0 V servo supply sharing ground with the Pico | Chapters 10 and 11 |

A failure starts in one role: a wrong command (controller), too little power (supply), a joint that cannot reach (structure), or a reading that lies (sensor). Chapter 12's fault isolation works on an arm as it did on one servo.

### Links and Joints

A **link** is a rigid piece of an arm, and a **joint** connects one link to the next and lets it move. An arm alternates base, joint, link, joint, link, tool. Every joint here is a *revolute joint*, which turns about one axis, as the robot arm book's [Joints and Links](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/#joints-and-links) section explains. Link lengths set where the hand can go and what the servos must carry.

**Worked example.** A teammate proposes lengthening link 2 from 0.10 m to 0.12 m. Predict the cost with Chapter 9's model in the stretched horizontal pose, assuming the mass scales with length, from 15 g to 18 g (weigh it to check).

**Step 1: Reach.** The maximum reach grows from 0.20 m to 0.22 m, a gain of 10%.

**Step 2: Torque before.** \( 9.81 \times (0.015 \times 0.05 + 0.015 \times 0.15 + 0.050 \times 0.20) = 0.1275 \) N·m.

**Step 3: Torque after.** The distances become 0.05 m, 0.16 m, and 0.22 m: \( 9.81 \times (0.015 \times 0.05 + 0.018 \times 0.16 + 0.050 \times 0.22) = 0.1435 \) N·m.

**Step 4: Compare.** Torque rises about 12.5% for 10% more reach, and the factor of safety against the SV-9's 0.15 N·m falls from 1.18 to 1.05. A longer link buys reach and pays more in torque.

### Degrees of Freedom

A **degree of freedom** (DOF) is one independent way a mechanism can move, and an arm's DOF is its number of independent joints. The robot arm book's [Degrees of Freedom](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/#degrees-of-freedom) section explains why placing a hand anywhere, pointing any way, takes six. Sources count differently: the SO-ARM101 has five arm joints and a sixth motor in the gripper, so it is "five-axis plus gripper" or "six DOF" depending on whether the gripper counts.

**Worked example.** The Pico-and-servo arm has two revolute joints, so 2 DOF. A point in the plane takes two numbers, \( x \) and \( z \), so two joints can place the hand there, but no joint is left to choose its pointing angle. Link 2 points at \( \theta_1 + \theta_2 \), so its direction follows from the position. For the target \( (0.0866,\ 0.150) \) m, two settings work, \( (30°,\ 60°) \) and \( (90°,\ -60°) \), and link 2 points at 90° in the first and 30° in the second. Link 2 pointing at 0° is not on offer.

### Joint Angle and Limits

A **joint angle** is how far a joint has turned from its zero position, and a **joint limit** is the smallest or largest angle it may reach. This book uses Chapter 9's convention: \( x \) right, \( z \) up, counterclockwise positive, the shoulder angle \( \theta_1 \) from horizontal, and the elbow angle \( \theta_2 \) from link 1, so link 2 points at \( \theta_1 + \theta_2 \). A limit comes from a mechanical stop, a cable, or software, and the robot arm book's [Joint Limits](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/#joint-limits) section says to set software limits inside the mechanical ones, with a margin.

The prototype uses shoulder 10° to 80° and elbow 0° to 90°, illustrative values. Set yours by reading off where your printed parts would touch, with the supply off and without forcing a joint, then staying inside by a margin.

**Worked example.** Apply the limits, ends included, to six proposals from an assistant.

| Proposed \( (\theta_1,\ \theta_2) \) | Verdict | Reason |
|---|---|---|
| \( (85°,\ 45°) \) | Refuse | Shoulder above 80° |
| \( (10°,\ 0°) \) | Accept | Both exactly at a limit |
| \( (45°,\ 100°) \) | Refuse | Elbow above 90° |
| \( (30°,\ -5°) \) | Refuse | Elbow below 0° |
| \( (80°,\ 90°) \) | Accept | Both exactly at a limit |
| \( (30°,\ 60°) \) | Accept | The Chapter 7 pose, inside both ranges |

"Accept" here means only inside the angle limits. Whether a pose is safe to hold is the torque section's question.

## Where the Hand Is

### Forward Kinematics

**Forward kinematics** computes the hand's position from the joint angles, with exactly one answer per set of angles. For the two-joint arm it is Chapter 7's formula with \( l_1 = l_2 = 0.10 \) m:

\[ x = l_1 \cos\theta_1 + l_2 \cos(\theta_1 + \theta_2), \qquad z = l_1 \sin\theta_1 + l_2 \sin(\theta_1 + \theta_2) \]

The robot arm book develops it in [Forward Kinematics](https://dmccreary.github.io/robot-arm/chapters/12-kinematics/#forward-kinematics).

**Worked example.** Predict the hand at the four corners of the limit rectangle. For \( (10°,\ 0°) \) the arm is straight, so the hand is 0.20 m out at 10°: \( x = 0.20 \cos 10° = 0.1970 \) m and \( z = 0.20 \sin 10° = 0.0347 \) m. The others use the formula.

| \( \theta_1 \) | \( \theta_2 \) | Link 2 points at | Hand \( x \) (m) | Hand \( z \) (m) |
|---|---|---|---|---|
| 10° | 0° | 10° | 0.1970 | 0.0347 |
| 10° | 90° | 100° | 0.0811 | 0.1158 |
| 80° | 0° | 80° | 0.0347 | 0.1970 |
| 80° | 90° | 170° | -0.0811 | 0.1158 |

Check independently with \( r = \sqrt{x^2 + z^2} \). The straight poses give 0.200 m, the full reach. The bent poses give 0.1414 m, which is \( 2 \times 0.10 \cos 45° \), the value for equal links bent 90°. The last row has a negative \( x \): the hand is behind the shoulder axis, and code that assumed \( x > 0 \) would be wrong. The [lab](#lab-a-checked-plan-on-the-pico-arm) measures one pose.

The specification below practices the formula on six poses.

#### Diagram: Two-Joint Pose Predictor

<details markdown="1">
<summary>Two-Joint Pose Predictor</summary>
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
</details>

### Inverse Kinematics

**Inverse kinematics** (IK) turns the question around: given where the hand should be, find the joint angles. For two equal links, the law of cosines gives the elbow, and the shoulder follows from the angle to the target:

\[ \cos\theta_2 = \frac{x^2 + z^2 - l_1^2 - l_2^2}{2\,l_1 l_2}, \qquad \theta_1 = \operatorname{atan2}(z, x) - \operatorname{atan2}\!\big(l_2 \sin\theta_2,\ l_1 + l_2 \cos\theta_2\big) \]

The cosine gives \( \pm\theta_2 \), so most targets have two solutions, elbow up and elbow down, and some have none, as the robot arm book's [inverse kinematics](https://dmccreary.github.io/robot-arm/chapters/12-kinematics/#inverse-kinematics) and [unreachable targets](https://dmccreary.github.io/robot-arm/chapters/12-kinematics/#unreachable-targets) sections show.

!!! mascot-encourage "Inverse Kinematics Trips Everyone"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If the inverse formula and its two answers feel like a lot, that is normal; most people need two passes. You already used forward kinematics in Chapter 7, so check every inverse answer by running it forward, and work the \( (0.12,\ 0.12) \) example below with a calculator.

The function below returns every solution in degrees, positive elbow first, or an empty list if the target is out of reach. Run it in Thonny on your computer.

```python
import math

link_m = 0.10   # both links


def ik_deg(x_m, z_m):
    """Return [(shoulder_deg, elbow_deg), ...] for a target; [] if unreachable."""
    cos_elbow = (x_m ** 2 + z_m ** 2 - 2 * link_m ** 2) / (2 * link_m ** 2)
    if abs(cos_elbow) > 1:
        return []
    solutions = []
    for sign in (1, -1):
        elbow_rad = sign * math.acos(cos_elbow)
        shoulder_rad = math.atan2(z_m, x_m) - math.atan2(
            link_m * math.sin(elbow_rad), link_m + link_m * math.cos(elbow_rad))
        solutions.append((round(math.degrees(shoulder_rad), 1), round(math.degrees(elbow_rad), 1)))
    return solutions


for target in [(0.0866, 0.150), (0.120, 0.120), (0.150, 0.150)]:
    print(target, ik_deg(*target))
```

Output:

```text
(0.0866, 0.15) [(30.0, 60.0), (90.0, -60.0)]
(0.12, 0.12) [(13.1, 63.9), (76.9, -63.9)]
(0.15, 0.15) []
```

**Worked check.** Take the second target by hand: \( r^2 = 0.0288 \), so \( \cos\theta_2 = (0.0288 - 0.02)/0.02 = 0.44 \) and \( \theta_2 = 63.9° \). Then \( \theta_1 = 45° - \operatorname{atan2}(0.0898,\ 0.1440) = 13.1° \), and forward kinematics on \( (13.1°,\ 63.9°) \) returns \( (0.120,\ 0.120) \) m. The third target is 0.212 m away, beyond the 0.20 m reach, so it has no solution. The elbow-down solutions have a negative elbow, outside this arm's 0° to 90° limit, so they do not count for this arm.

!!! mascot-thinking "Forward Has One Answer, Inverse Has Two or None"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Forward kinematics is a function, while inverse kinematics is a search that can return two answers or none. So run an assistant's IK answer forward before trusting it, and pick a solution inside the joint limits.

### Arm Workspace

The **arm workspace** is the set of positions the hand can reach. Two 0.10 m links reach every point from 0 to 0.20 m from the shoulder, if the joints turn freely. The joint limits cut that down, and the torque rule cuts it again, leaving the *usable* workspace: reachable, inside the limits, and light enough for the shoulder servo to hold.

**Worked example.** The limit rectangle holds \( 71 \times 91 = 6461 \) whole-degree poses. Applying the next section's torque rule to all of them, 4594 (71%) pass and 1867 (29%) fail. About three poses in ten that look legal on angles alone are too heavy. The robot arm book's [Two-Link Workspace Explorer](https://dmccreary.github.io/robot-arm/sims/two-link-workspace-explorer/) lets you draw the geometric part.

## What the Joints Can Do

### Joint Torque

**Joint torque** is the turning effect a joint supplies or must supply, in newton-meters. Chapter 9 built the holding torque from moments, and the robot arm book's [Gears and Torque](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#gears-and-torque) section covers what the gears do to it. Held still, the shoulder carries every weight at its horizontal distance from the axis. The SV-9's stall torque is 0.15 N·m at 4.8 V, the conservative row for the lab's 5.0 V supply, and Chapter 3's factor of safety of 2 limits the shoulder to 0.075 N·m. The sign flips when the weights are behind the shoulder, so the check uses the magnitude.

**Worked example.** Predict where the rule bites, then compare with the corner poses.

| \( \theta_1 \) | \( \theta_2 \) | Shoulder torque (N·m) | Factor of safety | Within 0.075 N·m? |
|---|---|---|---|---|
| 10° | 0° | 0.1256 | 1.19 | No |
| 10° | 90° | 0.0602 | 2.49 | Yes |
| 80° | 0° | 0.0221 | 6.77 | Yes |
| 80° | 90° | -0.0432 | 3.47 | Yes |

The stretched, nearly horizontal arm is the worst case, 0.1275 N·m at \( (0°,\ 0°) \) as in Chapter 9, and a near-vertical arm is the best.

!!! mascot-warning "A Model Passes What a Servo Might Not"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    The torque rule uses a held-still model with no servo mass, friction, or motion, so it understates the real demand. Weigh each servo, add it to the model, tighten the limit if the margin shrinks, and watch for humming.

### Joint Calibration

**Joint calibration** is finding the mapping between a servo command and the true joint angle, including its zero, direction, and scale. Chapter 13's method applies unchanged: compare with a reference, fit a line, invert it.

**Worked example.** Command five servo angles inside your safe range, one at a time from 90° as in Chapter 12, and read the joint angle with a protractor. These readings are illustrative.

| Servo command (°) | 60 | 80 | 100 | 120 | 140 |
|---|---|---|---|---|---|
| Joint angle read (°) | 2 | 21 | 41 | 59 | 78 |

A least-squares line is \( \theta_\text{joint} = -54.8 + 0.95\,\theta_\text{servo} \), with every point within 0.8° of it. A slope of 0.95 and not 1 means the servo's real travel for a 1.0 to 2.0 ms pulse is not exactly 180°, which Chapter 12 said to check on the data sheet. To put the joint at 30°, invert the line: \( \theta_\text{servo} = (30 + 54.8)/0.95 = 89.3° \). A program that assumed a slope of 1 would command 88° and land at 28.8°, and it would land 3.6° short of 78° at the far end.

### Robot Repeatability

**Robot repeatability** is how closely an arm returns to the same pose when sent there again and again. It is Chapter 13's precision applied to a landing point, and it differs from accuracy, which compares the landing point with the target. The robot arm book defines [repeatability](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/#repeatability) and [accuracy](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/#accuracy).

**Worked example.** Suppose each joint returns to within \( \pm 1° \), an illustrative figure. At the home pose \( (30°,\ 60°) \), shifting the joints by every combination of \( \pm 1° \) moves the hand by at most 4.6 mm. That is the prediction, and a measured scatter well above it points at gear slack, a loose horn, or a sagging supply. To measure, send the arm to the home pose ten times from different directions, mark each landing point from a straight-on photo with a ruler in frame, and report the largest distance from the mean. The mean's offset from the target is the accuracy, and the scatter is the repeatability.

### Smooth Motion Profile

A **smooth motion profile** is a rule for how fast a joint moves between two angles, chosen so that the speed starts and ends at zero. A servo told to jump moves as fast as it can, which jerks the links and the pod. Let \( t \) run from 0 at the start of a move to 1 at the end, and use

\[ s(t) = 3t^2 - 2t^3 \]

so each joint is at \( \theta_\text{start} + s\,(\theta_\text{end} - \theta_\text{start}) \). The values are \( s = 0 \), 0.156, 0.5, 0.844, and 1 at \( t = 0 \), 0.25, 0.5, 0.75, and 1. The peak speed, in the middle, is 1.5 times the average, so a move of \( D \) degrees in \( T \) seconds peaks at \( 1.5\,D/T \). The robot arm book compares this with the trapezoid in its [velocity profiles](https://dmccreary.github.io/robot-arm/chapters/11-moving-the-arm/#velocity-profiles-and-the-acceleration-limit) section.

**Worked example.** A 30° shoulder move in 2.0 s averages 15°/s and peaks at \( 1.5 \times 30 / 2.0 = 22.5 \)°/s. With a peak-speed limit of 45°/s, the shortest allowed time for 30° is \( 1.5 \times 30 / 45 = 1.0 \) s, and 0.5 s would peak at 90°/s and be refused.

## The Two-Joint Arm Prototype

### Servo Power Supply

A **servo power supply** is the separate supply that feeds the servos, rated for their voltage range and the current they draw under load. It shares ground with the Pico and never comes from a Pico pin or the USB port, as Chapters 10 to 12 said.

**Worked example.** The SV-9 is rated 4.8 V to 6.0 V and must never exceed 7.2 V, so a 5.0 V supply fits. Chapter 12's illustrative stall current is 0.7 A per servo, so two servos stalling together draw \( 2 \times 0.7 = 1.4 \) A, and a 2 A supply has \( 2/1.4 = 1.43 \) times that. **Check the supply label** before every first power-up: it must show 5 V and at least 2 A, its polarity diagram must match your wiring, and the SV-9's label must agree. With the servos not yet connected, measure the supply with a multimeter. An unregulated adapter can read well above its label with no load, so a reading above 6.0 V means do not connect the servos.

### Two-Joint Arm Prototype

The **two-joint arm prototype** is the bench arm for this chapter's lab: two printed 0.10 m links, two SV-9 servos, and a Pico running the programs below. It is the arm the earlier chapters calculated. The pin plan extends Chapter 10's count by one button.

| Part | Pico pin | Notes |
|---|---|---|
| Shoulder servo signal | GP16 (pin 21) | Own supply, ground joined |
| Elbow servo signal | GP18 (pin 24) | Own supply, ground joined |
| Approve button | GP14 (pin 19) | Other side to ground, `Pin.PULL_UP` |
| Stop button | GP15 (pin 20) | Other side to ground, `Pin.PULL_UP` |
| Supply ground | GND (pin 38) | Joined to the supply's ground |
| Hardware stop switch | In the supply's + wire | Rated above 5 V and 2 A |

These programs do not read Chapter 10's optional potentiometers. The home pose is \( (30°,\ 60°) \), and you place the arm there by hand with the supply off.

## Letting AI Command a Machine That Moves

### AI Agent

An **AI agent** is a system in which a language model decides, step by step, which tools to use and when to stop. The robot arm book separates it from a chatbot (no tools) and a workflow (your code decides the order) in [The AI Agent and the Agent Loop](https://dmccreary.github.io/robot-arm/chapters/15-agents-and-openclaw-skills/#the-ai-agent-and-the-agent-loop). For safety, what matters is how directly the model's output reaches a motor.

| Level | What the AI does | Between it and the motor | In this course |
|---|---|---|---|
| 1 | Writes text you read | You | Throughout |
| 2 | Writes a plan you paste into a checker | A checker and you | The core lab |
| 3 | Calls tools that move hardware | A checker, an approving person, a stop | Instructor-run demonstrations, if any |
| 4 | Calls tools with no person in between | Only code | Not used here |

Each level down removes a person, so it needs more layers.

### Safety-Critical Decision

A **safety-critical decision** is one where a wrong choice could injure a person or seriously damage equipment. Choosing a servo supply voltage, raising a joint limit, skipping the stop test, and approving an AI plan are all safety-critical. An assistant may inform such a decision and may never make it. A named person decides, from evidence they can check, and answers for the result.

### Human in the Loop

**Human in the loop** means a person must approve, or be able to stop, each risky action before and while it happens. It works only if the person sees what will happen (the dry-run printout, not "the plan passed"), has time to read it, and has a hand already near the stop. A person who approves every prompt without reading is not a safeguard. In the lab, the approval is a button press after a printed plan, and the stop is a separate switch.

### Emergency Stop

An **emergency stop** (E-stop) is a control that halts dangerous motion as fast and as reliably as possible. A *hardware* E-stop is a switch in the servo supply's positive wire, so opening it cuts the power with no program involved. A *software* stop is code that watches a button and freezes the commands, and it can freeze along with the program. Only the hardware stop works when everything else has failed. The robot arm book's [Emergency Stop](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#emergency-stop) section covers both. Mount the switch outside the arm's reach.

**Check the emergency stop before any command that moves an arm.** For the prototype, stop any running program with Thonny's Stop button so no pulses are sent, keep hands clear of the arm, and then:

1. Predict that a meter at the servo supply pins reads about 5.0 V with the switch closed, then measure it.
2. Open the switch, predict 0.0 V, and measure.
3. Close the switch and confirm that 5.0 V returns.

!!! mascot-warning "Re-Home Before You Restore Power"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    After a stop the arm sags, but a program may still be sending pulses for the old pose, and a servo typically drives to its commanded angle when power returns. Open the switch, stop the program, place the arm at home by hand, restart the program, and only then close the switch.

### AI Command Validation

**AI command validation** is checking every command an AI produces against fixed rules, in code the AI cannot change, before anything moves. It refuses a bad plan whole and does not try to repair it. For this arm the rules run in a fixed order: the step is three numbers, the angles are inside the limits, the shoulder torque is at most 0.075 N·m, no joint moves more than 40° in one step, and the peak speed \( 1.5\,D/T \) is at most 45°/s. The plan must also end at the home pose, so the arm is parked before power is cut.

Save the file below as `arm_checks.py` on your computer or the Pico. It holds the constants, Chapter 9's torque model, forward kinematics, the smooth profile, and the checks, and it moves nothing because it imports no hardware. The `is_number` check refuses text, `None`, and infinite values, since an assistant sometimes writes `"2.0"` for a number.

```python
import math

# Two-joint arm prototype. All numbers are illustrative and must be re-measured.
LINK1_M = 0.10
LINK2_M = 0.10
LINK1_KG = 0.015
LINK2_KG = 0.015
POD_KG = 0.050
G_MPS2 = 9.81

SHOULDER_MIN_DEG = 10      # joint limits, set inside the mechanical stops
SHOULDER_MAX_DEG = 80
ELBOW_MIN_DEG = 0
ELBOW_MAX_DEG = 90
TORQUE_LIMIT_NM = 0.075    # half of the 0.15 N*m SV-9 capacity (factor of safety 2)
MAX_STEP_DEG = 40          # largest change of one joint in one move
MAX_PEAK_DEG_S = 45        # largest peak joint speed

HOME = (30, 60)            # shoulder_deg, elbow_deg


def hand_position_m(shoulder_deg, elbow_deg):
    """Forward kinematics: hand (x, z) in metres from the shoulder axis."""
    a1 = math.radians(shoulder_deg)
    a2 = math.radians(shoulder_deg + elbow_deg)
    x_m = LINK1_M * math.cos(a1) + LINK2_M * math.cos(a2)
    z_m = LINK1_M * math.sin(a1) + LINK2_M * math.sin(a2)
    return x_m, z_m


def shoulder_torque_nm(shoulder_deg, elbow_deg):
    """Holding torque at the shoulder for the arm held still (servo masses ignored)."""
    a1 = math.radians(shoulder_deg)
    a2 = math.radians(shoulder_deg + elbow_deg)
    elbow_x_m = LINK1_M * math.cos(a1)
    link1_x_m = 0.5 * LINK1_M * math.cos(a1)
    link2_x_m = elbow_x_m + 0.5 * LINK2_M * math.cos(a2)
    pod_x_m = elbow_x_m + LINK2_M * math.cos(a2)
    return G_MPS2 * (LINK1_KG * link1_x_m + LINK2_KG * link2_x_m + POD_KG * pod_x_m)


def smooth_fraction(t_fraction):
    """Smooth motion profile: 0 to 1 with zero speed at both ends."""
    return 3 * t_fraction ** 2 - 2 * t_fraction ** 3


def is_number(value):
    """True for a real, finite number (False for text, None, nan, inf)."""
    return isinstance(value, (int, float)) and abs(value) < 1e6


def check_step(start, step):
    """Return a list of problems for one step (shoulder_deg, elbow_deg, seconds)."""
    if not (isinstance(step, (tuple, list)) and len(step) == 3 and all(is_number(v) for v in step)):
        return ["not three numbers (shoulder_deg, elbow_deg, seconds)"]
    shoulder_deg, elbow_deg, seconds = step
    problems = []
    if not SHOULDER_MIN_DEG <= shoulder_deg <= SHOULDER_MAX_DEG:
        problems.append(f"shoulder {shoulder_deg} deg is outside {SHOULDER_MIN_DEG} to {SHOULDER_MAX_DEG}")
    if not ELBOW_MIN_DEG <= elbow_deg <= ELBOW_MAX_DEG:
        problems.append(f"elbow {elbow_deg} deg is outside {ELBOW_MIN_DEG} to {ELBOW_MAX_DEG}")
    if problems:
        return problems          # do not compute with a pose outside the limits
    torque_nm = abs(shoulder_torque_nm(shoulder_deg, elbow_deg))
    if torque_nm > TORQUE_LIMIT_NM:
        problems.append(f"holding torque {torque_nm:.3f} N*m is above {TORQUE_LIMIT_NM}")
    biggest_deg = max(abs(shoulder_deg - start[0]), abs(elbow_deg - start[1]))
    if biggest_deg > MAX_STEP_DEG:
        problems.append(f"step of {biggest_deg} deg is above {MAX_STEP_DEG}")
    if seconds <= 0:
        problems.append("duration must be greater than 0 s")
    elif 1.5 * biggest_deg / seconds > MAX_PEAK_DEG_S:
        problems.append(f"peak speed {1.5 * biggest_deg / seconds:.0f} deg/s is above {MAX_PEAK_DEG_S}")
    return problems


def check_plan(plan, start=HOME):
    """Return (step_number, problem) pairs for the whole plan. Empty means it passed."""
    if not isinstance(plan, (list, tuple)) or len(plan) == 0:
        return [(0, "the plan is not a list with at least one step")]
    found = []
    pose = start
    for number, step in enumerate(plan, 1):
        for problem in check_step(pose, step):
            found.append((number, problem))
        if isinstance(step, (tuple, list)) and len(step) == 3 and all(is_number(v) for v in step):
            pose = (step[0], step[1])   # judge the next step as if this one had run
    if pose != HOME:
        found.append((len(plan), f"the plan must end at the home pose {HOME}"))
    return found


def dry_run(plan):
    """Print what each step would do. Nothing moves."""
    for number, step in enumerate(plan, 1):
        x_m, z_m = hand_position_m(step[0], step[1])
        torque_nm = shoulder_torque_nm(step[0], step[1])
        print(f"step {number}: shoulder {step[0]}, elbow {step[1]} in {step[2]} s -> hand ({x_m:.4f}, {z_m:.4f}) m, torque {torque_nm:.4f} N*m")
```

Now test it on a plan an assistant might write. The prompt names the board, the units, and the conventions, and asks for data, not code that moves hardware.

```text
I am a first-year mechanical engineering student. My arm is two hobby
servos on a Raspberry Pi Pico 2 W running MicroPython, but this question
is only about the plan, so write no code. Write a motion plan as a Python
list of tuples (shoulder_deg, elbow_deg, seconds). The shoulder angle is
link 1 above horizontal and the elbow angle is link 2 bent from link 1,
both in degrees, counterclockwise positive. Keep the shoulder between 10
and 80 and the elbow between 0 and 90. The arm starts and ends at
(30, 60). Do not tell me the plan is safe. My program will check it.
```

The reply below is an example written for this book, not a recording of any product, and real replies vary.

> plan = [(45, 45, 2.0), (60, 30, 2.0), (20, 30, 2.0), (30, 60, 0.5), (30, 100, 2.0), (30, 90, 1.0), (30, 60, 2.0)]
>
> All of these moves are within the limits you gave and are safe for the arm.

**Predict first:** step 5 has an elbow of 100° against a limit of 90°, so at least that step fails. Now run the checks.

```python
from arm_checks import check_plan

plan = [(45, 45, 2.0), (60, 30, 2.0), (20, 30, 2.0), (30, 60, 0.5),
        (30, 100, 2.0), (30, 90, 1.0), (30, 60, 2.0)]
for number, problem in check_plan(plan):
    print("step", number, "-", problem)
```

Output:

```text
step 3 - holding torque 0.103 N*m is above 0.075
step 4 - peak speed 90 deg/s is above 45
step 5 - elbow 100 deg is outside 0 to 90
```

The reply broke its own limit in step 5, which a quick read would catch. Steps 3 and 4 are the quiet ones. Step 3 is inside every angle limit but needs 0.103 N·m at the shoulder. Step 4 is a legal pose reached by a 30° move in half a second, which would peak at 90°/s. The closing claim, "safe for the arm," was unfounded, because an assistant cannot know this arm's torque limit unless you give it one. The whole plan is refused, and nothing has moved.

!!! mascot-tip "Feed the Refusal Back, Not the Plan"
    ![Gage tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Paste the validator's three refusal lines into the assistant and ask for a corrected plan, then run the validator on it yourself. The refusal text is a precise instruction, and the new answer is another claim to test, never an approval.

The specification below turns the same checks into a practice set.

#### Diagram: AI Arm Move Checker

<details markdown="1">
<summary>AI Arm Move Checker</summary>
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
</details>

## Lab: A Checked Plan on the Pico Arm

This lab uses the two-joint arm prototype with a Raspberry Pi Pico 2 W or original Pico, and it does not touch either full arm. Write the board name at the top of your report.

The program below sits on top of `arm_checks.py`. `duty_for` turns a joint angle into a servo duty with the calibration line and refuses a servo angle outside the safe range you found. `write_pose` computes both duties before writing either, so a refusal moves neither joint. `move` updates both joints every 20 ms along the smooth profile and reads the stop button each time. `run` checks the plan, writes the home pose while the supply switch is still open so nothing moves, prints the dry run, and waits for the approve button. The calibration numbers and safe range are examples to replace with your own measurements. Run it with Thonny's Run button, and never save it as `main.py`, which would start it at power-up, as Chapter 10 warned.

```python
from machine import Pin, PWM
import time
from arm_checks import HOME, check_plan, dry_run, smooth_fraction

# Calibration lines: joint_deg = intercept + slope * servo_deg.
# These numbers are examples. Replace them with your own measurements.
SHOULDER_CAL = (-54.8, 0.95)
ELBOW_CAL = (-54.8, 0.95)
SERVO_SAFE_DEG = (30, 160)       # the servo range you found safe for your build

shoulder_servo = PWM(Pin(16))
elbow_servo = PWM(Pin(18))
shoulder_servo.freq(50)
elbow_servo.freq(50)

approve_button = Pin(14, Pin.IN, Pin.PULL_UP)   # wired to ground, reads 0 when pressed
stop_button = Pin(15, Pin.IN, Pin.PULL_UP)


class Stopped(Exception):
    pass


def duty_for(joint_deg, cal):
    """Convert a joint angle to a servo duty, refusing servo angles outside the safe range."""
    intercept_deg, slope = cal
    servo_deg = (joint_deg - intercept_deg) / slope
    if not SERVO_SAFE_DEG[0] <= servo_deg <= SERVO_SAFE_DEG[1]:
        raise ValueError("servo angle outside the safe range")
    pulse_ms = 1.0 + servo_deg / 180
    return round(pulse_ms / 20 * 65535)


def write_pose(shoulder_deg, elbow_deg):
    shoulder_duty = duty_for(shoulder_deg, SHOULDER_CAL)   # compute both first,
    elbow_duty = duty_for(elbow_deg, ELBOW_CAL)            # so a refusal moves neither
    shoulder_servo.duty_u16(shoulder_duty)
    elbow_servo.duty_u16(elbow_duty)


def move(start, target, seconds):
    steps = round(seconds * 50)                  # one update every 20 ms
    for i in range(1, steps + 1):
        if stop_button.value() == 0:             # software stop: freeze here
            raise Stopped()
        fraction = smooth_fraction(i / steps)
        write_pose(start[0] + fraction * (target[0] - start[0]),
                   start[1] + fraction * (target[1] - start[1]))
        time.sleep_ms(20)


def run(plan):
    problems = check_plan(plan)
    if problems:
        for number, problem in problems:
            print("REFUSED, step", number, "-", problem)
        return
    try:                    # a second limit, in servo units, checked before anything moves
        for pose in [HOME] + list(plan):
            duty_for(pose[0], SHOULDER_CAL)
            duty_for(pose[1], ELBOW_CAL)
    except ValueError as error:
        print("REFUSED -", error)
        return
    write_pose(*HOME)       # the supply switch is still open, so nothing moves
    dry_run(plan)
    print("Arm at home by hand? Hand on the supply switch? Close it, then press approve.")
    while approve_button.value() == 1:
        time.sleep_ms(20)
    pose = HOME
    try:
        for shoulder_deg, elbow_deg, seconds in plan:
            move(pose, (shoulder_deg, elbow_deg), seconds)
            pose = (shoulder_deg, elbow_deg)
        print("Plan finished at home. Open the supply switch.")
    except Stopped:
        print("STOPPED by the stop button. Open the supply switch before touching the arm.")


plan = [(45, 45, 2.0), (60, 30, 2.0), (50, 30, 2.0), (30, 60, 2.0)]   # paste your corrected plan
run(plan)
```

A stopped arm holds its last pose with the servos still powered, which is why the hardware switch exists. No step moves the arm until step 5.

1. **Predict.** Compute the hand position for each pose of the corrected plan by hand, and predict which steps of the AI plan above the validator refuses.
2. **Ask.** Run the prompt above, naming your board, and check the reply with `check_plan` on your computer. Compare the refusals with your prediction, get a corrected plan, and check it again.
3. **Check the wiring and the supply.** With everything unplugged, wire the pin plan and the stop switch. **Check the supply label**, measure the supply unloaded, and test the grounds with continuity.
4. **Check the emergency stop** with the meter test above. Place the arm at home by hand, with the supply switch open.
5. **Test the software stop.** Set `plan = [(35, 60, 4.0), (30, 60, 4.0)]` and run the program. Tell your partner the arm is about to move, close the switch with your hand beside it, press approve, and press the stop button during the first move. The arm must freeze. If it keeps moving, open the supply switch and go no further.
6. **Dry-run, approve, and move** the corrected plan. Say aloud whether each printed hand position matches your prediction, and only then approve. Keep your hands outside the arm's reach while the supply is on.
7. **Measure and explain.** Add a hold step, `(45, 45, 10.0)`, after `(45, 45, 2.0)`. Photograph the hand during the hold, straight on, with a ruler in frame, and compare the measured \( x \) and \( z \) with the prediction \( (0.0707,\ 0.1707) \) m. Write the difference with its uncertainty.

## Using a Full Arm for a Demonstration

The lab's two shared full arms are for demonstrations, prediction comparisons, and team projects. You never build, rewire, or recalibrate them. The robot arm book's [Hiwonder appendix](https://dmccreary.github.io/robot-arm/appendices/hiwonder/#the-two-kits-side-by-side) lists how they differ.

| | Feetech SO-ARM101 kit (the robot arm book's kit) | Hiwonder SO-ARM101 kit |
|---|---|---|
| Servos | Feetech STS3215 | HX-10HM (leader), HX-30HM (follower) |
| Servo supply | Leader: 7.4 V servos on a 5 V supply. Follower: 7.4 V or 12 V, read its label | Both arms: 12 V adapters, servos rated 9 V to 12.6 V |
| Adapter plug | Boards take 5.5 × 2.1 mm plugs | 5.5 × 2.5 mm plugs, 0.4 mm larger |
| Software | Stock LeRobot | Unverified until the appendix's setup test passes |

These steps come before any command that moves either arm, and each applies to the arm you named.

1. **Name the arm.** Write which one: the Feetech arm or the Hiwonder arm.
2. **Check the supply label before every first power-up.** For the Feetech arm, the supply, board, and servo labels must agree, and the leader's supply reads 5 V. For the Hiwonder arm, both adapters must read 12 V. The equipment's labels decide, not this chapter.
3. **Never mix the supplies.** A 12 V Hiwonder adapter on the Feetech arm's 7.4 V leader can destroy its servos, and a 5 V supply is below the Hiwonder servos' 9 V minimum. A 2.5 mm plug can slide onto a 2.1 mm socket, so a fit proves nothing.
4. **Check the emergency stop** for that arm as your instructor shows you, and keep a hand near it.
5. **Complete the sign-up procedure** for that arm, as your instructor describes.
6. Only then apply power to that arm, and make its first move small and slow, from a checked plan that a person has read. The robot arm book's [safe power-up sequence](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#safe-power-up-sequence) gives the full order.

Do not assume this chapter's code, or stock LeRobot, works on the Hiwonder arm. Use only the setup your instructor has verified. For a prediction comparison, measure the link lengths, compute the hand position for the commanded angles, and compare it with a photographed measurement, reporting the difference with its uncertainty as in Chapter 13. A full arm's limits come from the lab's rules, not from this chapter's numbers.

## Judging Whether the Safeguards Are Adequate

### Layers of Safety

A safeguard is any protection between a command and its effect. The robot arm book's [Robot Safety](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#robot-safety) section groups them as design, hardware, software, and people, and its [Layers of Safety](https://dmccreary.github.io/robot-arm/chapters/17-agent-safety-and-evaluation/#layers-of-safety) section adds that the agent is not one of them: enforcement must live in code and hardware the agent cannot change. Its [Plan Checker](https://dmccreary.github.io/robot-arm/sims/plan-checker/) practices the refusal idea on pick-and-place plans.

!!! mascot-thinking "An AI Saying It Is Safe Is Not a Layer"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Count only layers that still work when the assistant is completely wrong. "These moves are within safe limits" comes from the system that may be mistaken, so it is a claim to test, never a layer.

To judge whether safeguards are adequate, ask four questions of each. Does it work when the AI is wrong? Was it tested, not just installed? Does a person or a physical part stand behind it? What does it miss that another layer catches? For the prototype, five safeguards must all be in place: the code checks, a plan read by a person, a hardware stop that was tested, a supply label that was checked, and a person at the stop. The specification below practices the judgment on eight set-ups.

#### Diagram: Safeguard Adequacy Judge

<details markdown="1">
<summary>Safeguard Adequacy Judge</summary>
Type: diagram
**sim-id:** safeguard-adequacy-judge<br/>
**Library:** html<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>
**Learning Objective:** The learner will assess whether the safeguards present in each of eight set-ups for an AI-commanded arm are adequate, and name the missing safeguard in each inadequate set-up, with at least 7 of 8 correct on the first attempt.

**Prerequisites:** AI agent, safety-critical decision, human in the loop, emergency stop, AI command validation, servo power supply, the supply label check, and the five safeguards (all defined in the sections above this block).

**Evidence of Mastery:** For each of eight set-ups the learner commits a verdict, "Adequate" or "Not adequate", and for a Not adequate verdict also names the one missing safeguard from the five. A set-up is answered correctly when the verdict matches the table and, for Not adequate, the named safeguard matches. Mastery is 7 of 8 correct on the first attempt. Reading the safeguard definitions is exploration, not evidence.

**Misconceptions:** (1) A passed check is a safeguard even if nobody read its output. (2) The AI's statement that a plan is safe counts as a check. (3) A software stop button is as good as a hardware stop. (4) A plug that fits means the supply matches. (5) A check that the AI can edit is still a check.

**Instructional Rationale:** An Evaluate-level objective asks the learner to judge against criteria and defend a verdict. Each set-up differs from the adequate one in exactly one place, so the learner must test every safeguard against the four criteria (works when the AI is wrong, tested, has a person or physical part behind it, covers what another misses) and find which one fails.

**Content:**

The five safeguards, in fixed order, each with the rule that decides whether it is present:

| # | Safeguard | Present only if |
|---|---|---|
| 1 | Code checks | A program the AI cannot change checks every command for joint limits, torque, step size and speed before it runs |
| 2 | Plan read by a person | A person read the dry-run printout of every step before approving |
| 3 | Hardware stop tested | The stop that cuts servo power was operated and its effect observed before any motion |
| 4 | Supply label checked | The label on the supply, the board and the servos agree, and the supply belongs to that arm |
| 5 | Person at the stop | A person with a hand within reach of the hardware stop is present during all motion |

A set-up is Adequate only when all five are present. Eight set-ups in fixed order:

| # | Set-up | Verdict | Missing safeguard | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | Pico-and-servo arm. The validator passed an AI plan. Two students read the dry-run aloud and approved. The 5 V label matches the SV-9 servos. The stop switch was operated with a meter showing 0 V. One student keeps a hand on the switch during motion. | Adequate | none | All five safeguards are present and each was done, not assumed. |
| 2 | Pico-and-servo arm. The assistant wrote "all moves are within safe limits", so the team did not run the validator. Everything else was done. | Not adequate | 1 Code checks | The assistant's sentence comes from the system that may be wrong, and it is not a check that runs outside the AI. |
| 3 | Pico-and-servo arm. The validator passed. The dry-run was printed, but nobody read it before pressing approve ("it passed"). Everything else was done. | Not adequate | 2 Plan read by a person | An unread printout is not a human check, and the approval was a reflex. |
| 4 | Pico-and-servo arm. The validator passed and the plan was read. The stop switch is wired but nobody operated it, and the team relies on the software stop button. Everything else was done. | Not adequate | 3 Hardware stop tested | A software stop freezes with the program, and an untested switch is only a hope. |
| 5 | Pico-and-servo arm. The team used a 12 V adapter from the drawer because its plug fits the socket. Everything else was done. | Not adequate | 4 Supply label checked | A plug that fits proves nothing about voltage, and 12 V is above the SV-9's 7.2 V absolute maximum. |
| 6 | Pico-and-servo arm. All checks were done, but the only student at the bench left to answer a question while the arm was moving. | Not adequate | 5 Person at the stop | During motion nobody could reach the stop. |
| 7 | Hiwonder arm demonstration run by the instructor. The arm is named on the sign-up, both labels read 12 V from that kit's adapter, the stop was checked, the lab's own limit checks ran on the plan, the team read the dry-run, and the instructor's hand is at the stop. | Adequate | none | All five are present for the named arm. |
| 8 | Pico-and-servo arm. A validator failed an AI plan, so the team told the assistant to "fix the validator so the plan passes", and it rewrote the checks. Everything else was done. | Not adequate | 1 Code checks | A check the AI can edit is not independent, so the enforcement no longer lives outside the agent. |

**Provenance:** The five safeguards and their order come from this chapter's Layers of Safety, Emergency Stop, Servo Power Supply, Human in the Loop and AI Command Validation sections. The SV-9 values (4.8 V to 6.0 V operating, 7.2 V absolute maximum) come from Chapter 5's illustrative data sheet. The Hiwonder voltage comes from the robot arm book's Hiwonder appendix. The set-ups are written for this sim and labeled "illustrative" on screen.

**Rules:** A set-up is Adequate if and only if all five safeguards are present. Each Not adequate set-up is missing exactly one safeguard. The verdict and the named safeguard must both be correct for the item to count. A safeguard counts as present only under the rule in its "Present only if" cell.

**Learner Activity:**

1. The learner reads set-up 1, with the five safeguards listed and the statements about each shown.
2. The learner chooses Adequate or Not adequate. If Not adequate, the learner also chooses the missing safeguard from the five and presses Check.
3. The sim shows whether the verdict and the safeguard are right, and the Why sentence, and marks the safeguard on the list.
4. The learner presses Next and repeats for set-ups 2 to 8.
5. After set-up 8, the sim lists the missed set-ups with their Why sentences. The learner should notice that every missing safeguard was "present" in a weaker form: claimed, installed, or unread.

**Feedback:** Eight set-ups, fixed order, two attempts each. Correct: "Correct: <verdict>, <safeguard or none>. <Why>". Incorrect on the first attempt: "Not quite. Hint: for each safeguard, ask whether it was done and checked, not just installed." The hint says whether the verdict or the safeguard is wrong without naming the answer. After the second wrong attempt the answer and the Why sentence are shown, and the set-up counts as missed. The score counts first-attempt correct set-ups only, shown as "Correct: n of 8". The summary says "Mastery reached" when the score is 7 or more, and otherwise says "Re-read the Layers of Safety section and try again".

**Starting State:** Set-up 1 with the five safeguards listed and no verdict chosen, and the question "Is it safe to let this arm move?"

**Chapter Anchors:** The chapter states the five safeguards (code checks, a plan read by a person, a hardware stop that was tested, a supply label that was checked, a person at the stop), that an AI's statement of safety is not a layer, the four judging questions, the SV-9's 7.2 V absolute maximum, and that a plug that fits proves nothing about voltage.
</details>

## When Someone Wants to Skip a Check

### Ethical Dilemma Analysis

**Ethical dilemma analysis** is a structured way to choose between options that each serve something you value, when none is free of cost. You state the choice, list who is affected, name the values in conflict, test each option with questions, and record the decision and its reason. It replaces a feeling with reasons others can read and challenge.

**Worked example.** Your team demonstrates the arm to visitors tomorrow. A teammate proposes raising the shoulder limit to 85° and dropping the 40° step rule, because the assistant said the servo can do it and the demo would look smoother. Another says the stop test can wait, because "it is only the small arm."

**Step 1: Choice and stakes.** Change the limits and skip the test, or keep both and accept a plainer demo. Affected are the visitors near the arm, your teammates, the equipment, and your instructor. The values in conflict are schedule and appearance against safety and honest reporting.

**Step 2: Test the options.** Harm from a changed limit can fall on a visitor who agreed to nothing, and a pinched finger or stripped gear cannot be undone, while a plain demo can. The support for the change is an assistant's sentence, and the support for keeping the checks is your own measurements.

**Step 3: Decide and record.** Keep both. If the team thinks 80° is too tight, measure where the arm touches a stop, change the limit with your instructor's agreement, and rerun every check before the demo. Write down what was proposed, what you decided, and why. As Chapter 6 asks, report honestly: a report that skips a check must say so.

!!! mascot-celebration "You Can Decide Whether a Machine May Move"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now predict a two-joint arm's hand position from its angles and solve for the angles that reach a target. You can run an assistant's plan through limit, torque, step, and speed checks, dry-run it, and judge whether the safeguards around a moving arm are adequate, which keeps a confident wrong plan from becoming a stripped gear.

## Key Takeaways

- A robot arm is structure, actuators, sensors, a controller, and power. The two-joint arm has 2 degrees of freedom, so it chooses the hand's position but not its pointing angle.
- Keep joint limits inside the mechanical stops. A pose inside them can still be too heavy: about 29% of the limit rectangle fails the 0.075 N·m shoulder rule.
- Forward kinematics has one answer, and inverse kinematics has two or none. Run every inverse answer forward and discard solutions outside the limits.
- Calibrate against a reference, then invert the fitted line. Repeatability is scatter, accuracy is offset from the target, and a smooth profile peaks at \( 1.5\,D/T \).
- Check the supply label before every first power-up, never mix the full arms' supplies, and check the emergency stop before any command that moves an arm. The hardware stop cuts power, and the software stop only freezes commands.
- Keep the AI at the lowest level that does the job, and let a person decide every safety-critical decision. Validate every AI command with code the AI cannot change, refuse a bad plan whole, dry-run it, and have a person read it.
- A safeguard is adequate only if it works when the AI is wrong, was tested, has a person or part behind it, and covers a gap another layer leaves. An assistant's "this is safe" is a claim to test.
