---
title: "Mechanics Models Checked with AI"
description: "Build introductory mechanics models by hand for vectors, motion, forces, free-body diagrams, statics, energy, and heat, then check an AI-assisted setup of a two-joint robot arm for errors, assumptions, and validity range."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 17:15:31"
version: 1.11
---

# Mechanics Models Checked with AI

## Summary

This chapter applies the verification habit to introductory mechanics: forces, free-body diagrams, equilibrium, stress, motion, work, power, and heat. Students build mathematical models, state their assumptions and validity range, and learn where AI setup help and AI diagrams commonly go wrong.

## Concepts Covered

This chapter covers the following 25 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Scalar and Vector | 107 |
| Vector Components | 8 |
| Displacement and Velocity | 43 |
| Acceleration | 4 |
| Mass and Weight | 57 |
| Pendulum Period | 1 |
| Temperature and Heat | 3 |
| Force | 55 |
| Newtons Law of Cooling | 1 |
| Mathematical Model | 14 |
| Free-Body Diagram | 7 |
| Newtons Second Law | 39 |
| Stress and Strain | 8 |
| Model Assumptions | 8 |
| Static Equilibrium | 4 |
| Friction | 1 |
| Factor of Safety | 3 |
| Work and Energy | 38 |
| AI Diagram Errors | 1 |
| Moment of a Force | 3 |
| Power | 3 |
| Center of Mass | 1 |
| Efficiency | 1 |
| AI-Assisted Problem Setup | 1 |
| Model Validity Range | 7 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Engineering, Units, and Estimation](../01-engineering-units-estimation/index.md)
- [Chapter 2: How AI Assistants Work and Where They Fail](../02-how-ai-assistants-work/index.md)
- [Chapter 3: Framing Engineering Problems and Writing Prompts](../03-framing-problems-prompts/index.md)
- [Chapter 5: Verifying AI Output](../05-verifying-ai-output/index.md)

!!! mascot-welcome "Check the Physics Before You Believe the Picture"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    By the end of this chapter you can take an assistant's setup for a two-joint robot arm, hold it up against a free-body diagram and a hand calculation, and say which arrow, angle, or sign is wrong before anyone computes a number. That is what keeps a confident wrong answer from turning into a stripped servo gear. Trust, then measure!

Mechanics is the part of the course where an assistant sounds most convincing and fails most quietly. A reply can list the forces on a robot arm in tidy numbered steps, use the right formulas, and still have a missing force or a link angle that is 30° off. You cannot see that from the tone. You can see it if you built the same model by hand first.

So each section follows the course loop. You **predict** with a model you build yourself, **ask** an assistant for its version, **check** the reply against your model with units, signs, and limiting cases, **measure** where a Pico, a ruler, or a kitchen scale can, and **explain** any gap. The chapter moves through six topics, and the robot arm from Chapters 1, 3, 5, and 7 runs through all of them.

- **Models**: what a mathematical model is, and what makes one trustworthy.
- **Vectors and motion**: positions, velocities, and accelerations that have directions.
- **Forces**: mass, weight, friction, free-body diagrams, and Newton's second law.
- **Statics**: moments, equilibrium, stress, and factor of safety.
- **Energy and heat**: work, power, efficiency, and cooling.
- **Limits**: assumptions, validity ranges, and how to ask an assistant for a setup.

A note on numbers. Every value for the arm, the servo, and the sled is an illustrative value chosen for this book, unless a section says it came from a calculation earlier in the chapter. The servo is the invented SV-9 from Chapter 5. Material and thermal values are typical values, and you must confirm them against a data sheet or a measurement before you design with them. We use \( g = 9.81 \) m/s² throughout. Every computed result was recalculated with a short Python program before it went into the text.

## Mathematical Models

### Mathematical Model

A **mathematical model** is a set of equations, together with the assumptions behind them, that predicts something about a real system from numbers describing it. Every model has the same parts.

- An **input** is a quantity you choose or measure, such as an arm angle.
- A **parameter** is a fixed number that describes the system, such as a mass, a length, or \( g \).
- An **output** is the quantity the model predicts, such as the torque a servo must supply.
- An **assumption** is a simplification that makes the equations possible. The model is only as good as these.

The one-link arm from Chapter 3 gives a first model. A 25 g link, 150 mm long, carries a 50 g sensor pod at its end. Chapter 5 found the shoulder torque with the arm horizontal. Tilt the arm up by an angle \( \theta \), and both weights move closer to the shoulder's vertical line, so each horizontal distance shrinks by the factor \( \cos\theta \).

#### One-Link Arm Torque Model

\[ \tau(\theta) = \left( m_L\, d_L + m_p\, d_p \right) g \cos\theta \]

where:

- \( \tau \) is the holding torque at the shoulder, in newton-meters (N·m)
- \( \theta \) is the arm angle above horizontal, in degrees (°); this is the input
- \( m_L = 0.025 \) kg and \( m_p = 0.050 \) kg are the link and pod masses; these are parameters
- \( d_L = 0.075 \) m and \( d_p = 0.150 \) m are the distances along the arm to the link's midpoint and to the pod; these are parameters
- \( g \) is 9.81 m/s²

**Worked example.** Predict the torque at four angles. With the arm horizontal, \( (0.025 \times 0.075 + 0.050 \times 0.150) \times 9.81 = 0.0920 \) N·m, so the model is \( \tau = 0.0920 \cos\theta \).

| Arm angle \( \theta \) | \( \cos\theta \) | Predicted torque (N·m) |
|---|---|---|
| 0° | 1.000 | 0.0920 |
| 30° | 0.866 | 0.0796 |
| 60° | 0.500 | 0.0460 |
| 90° | 0.000 | 0.0000 |

The 30° and 60° values agree with the 0.0797 and 0.046 that Chapter 5's sign check used, apart from the rounding of 0.092. The 90° value says an arm pointing straight up needs no holding torque. That is a limiting case you can check by thinking: every weight is directly above the pivot, so nothing turns it. The model passes that test.

The model is not the arm. It has no servo gear friction, no sag in the printed link, and no motion. It treats the link as one uniform bar. Each of those is an assumption, and the later section on Model Assumptions shows how to list and test them.

!!! mascot-thinking "One Arm, Many Models"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Notice that the same arm could be described by a one-line torque formula, a free-body diagram, or a full simulation. Picking the simplest model that can answer your question, and then checking it against a measurement, is the real engineering skill. Pretending the model is the arm is the mistake.

## Scalars, Vectors, and Components

### Scalar and Vector

A **scalar** is a quantity described completely by a number and a unit. Mass (0.050 kg), time (0.50 s), temperature (20 °C), energy (0.049 J), and speed (0.18 m/s) are scalars. A **vector** is a quantity that also has a direction, so it needs a number, a unit, and a direction to be complete. Weight, displacement, velocity, acceleration, and force are vectors. The number-and-unit part of a vector is its **magnitude**, which is a scalar. "A force of 2.0 N" is incomplete in mechanics. "A force of 2.0 N at 30° above horizontal" is a full description.

| Quantity | Scalar or vector | Example value |
|---|---|---|
| Mass | Scalar | 0.050 kg |
| Weight (a force) | Vector | 0.49 N, straight down |
| Distance traveled | Scalar | 0.091 m along a curved path |
| Displacement | Vector | 0.150 m in the +x direction |
| Speed | Scalar | 0.18 m/s |
| Velocity | Vector | 0.18 m/s in the +x direction |
| Energy | Scalar | 0.049 J |
| Torque in a flat plane | Signed scalar | +0.092 N·m (counterclockwise) |

Four pairs of words in the table are easy to mix up, and the next sections give each its full treatment. *Distance traveled* is the length of the path, and *displacement* is the straight arrow from start to end. *Speed* is how fast something moves, and *velocity* is speed together with a direction. *Weight* is the pull of gravity on an object, and it points down. *Energy* is stored ability to do work, measured in joules, and it has no direction.

One entry needs a note. Torque is a vector in three dimensions, with its direction along the turning axis. In the flat arm problems of this chapter the axis is always the same, so we treat torque as a signed number: counterclockwise is positive and clockwise is negative.

Vectors add differently from scalars. To add two vectors, place the tail of the second at the head of the first, which is called *tip-to-tail*, and draw the sum from the first tail to the last head. In calculations, add the components, which the next section defines, and then find the size. *Controlling a Robot Arm* writes the same idea as arrays of numbers in its section on [vectors](https://dmccreary.github.io/robot-arm/chapters/12-kinematics/#vectors), and its [degrees of freedom](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/#degrees-of-freedom) section explains why a two-joint arm in a plane has two.

**Worked example.** Chapter 7 put the hand of a two-link arm at (0.0866, 0.150) m. Show that the hand's position is the sum of two link vectors. Both links are 0.10 m. Link 1 points 30° above horizontal, and link 2 points at \( 30° + 60° = 90° \) from horizontal, because the elbow bend is measured from link 1.

**Step 1: Write each link as a vector** from its start to its end. Link 1 is 0.10 m at 30°. Link 2 is 0.10 m at 90°.

**Step 2: Find the components.** Link 1 is \( (0.10\cos 30°,\ 0.10\sin 30°) = (0.0866,\ 0.0500) \) m. Link 2 is \( (0.10\cos 90°,\ 0.10\sin 90°) = (0.0000,\ 0.1000) \) m.

**Step 3: Add the components.** The position of the hand relative to the shoulder is \( (0.0866,\ 0.1500) \) m.

**Step 4: Find the size and direction.** The magnitude is \( \sqrt{0.0866^2 + 0.1500^2} = 0.1732 \) m. The direction is \( \arctan(0.1500 / 0.0866) = 60° \) above horizontal.

**Step 5: Check.** The two links are 0.10 m each. Adding their magnitudes gives 0.20 m, which is the reach of a fully straight arm, the largest the hand can ever be from the shoulder. The sum of the vectors is 0.1732 m, which is less than 0.20 m, as it must be when the links do not point the same way. The result also matches Chapter 7's program and the robot arm book's worked example.

!!! mascot-warning "Add the Components, Not the Lengths"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    The trap is writing 0.10 + 0.10 = 0.20 m for the hand's distance. It happens because lengths feel like ordinary numbers. Add the components first and take the magnitude last; the two ways agree only when the vectors point the same way.

### Vector Components

The **components** of a vector are the parts of it along chosen perpendicular axes. In this chapter the axes are \( x \), horizontal and to the right, and \( z \), vertical and up, the same names Chapter 7 used. A vector of magnitude \( A \) pointing at an angle \( \theta \) counterclockwise from the +\( x \) axis has these components.

#### Vector Components from Magnitude and Angle

\[ A_x = A\cos\theta, \qquad A_z = A\sin\theta \]

where:

- \( A \) is the magnitude of the vector, in its own unit
- \( \theta \) is the angle from the +\( x \) axis, counterclockwise, in degrees (°)
- \( A_x \) and \( A_z \) are the components, in the same unit as \( A \); each can be negative

To go back, \( A = \sqrt{A_x^2 + A_z^2} \) and \( \theta = \arctan(A_z / A_x) \), taking care with the quadrant. A component is negative when the vector points toward the negative end of that axis. The sign carries the direction, and it is where assistants slip.

**Worked example.** A string pulls a sled with a force of 2.0 N at 30° above the +\( x \) axis. Find the components.

\[ F_x = 2.0\cos 30° = 1.73\ \text{N}, \qquad F_z = 2.0\sin 30° = 1.00\ \text{N} \]

Check by rebuilding the magnitude: \( \sqrt{1.73^2 + 1.00^2} = 2.00 \) N. Now a vector pointing into the second quadrant. The hand moves at 0.18 m/s at 120°. Then \( v_x = 0.18\cos 120° = -0.09 \) m/s and \( v_z = 0.18\sin 120° = +0.156 \) m/s. The negative \( v_x \) says the hand moves toward −\( x \), and the positive \( v_z \) says it moves up.

!!! mascot-tip "Which Component Should Be Bigger?"
    ![Gage tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Before you trust a pair of components, ask which one should be larger. At 30° from the +\( x \) axis the \( x \) part must be larger, because cos 30° is 0.87 and sin 30° is 0.50. A swapped sine and cosine fails this check in five seconds, and the squares of the components must add to the square of the magnitude.

The sign conventions below hold for the rest of the chapter. When you ask an assistant for any mechanics setup, tell it these conventions, or it will choose its own and may not say which.

| Item | Convention in this chapter |
|---|---|
| Horizontal axis \( x \) | Positive to the right |
| Vertical axis \( z \) | Positive up |
| Angles | Measured counterclockwise from the +\( x \) axis, in degrees |
| Torque or moment | Counterclockwise is positive |
| Gravity | A force in the −\( z \) direction, so its torque about a pivot on its left is negative |
| Velocity and acceleration | Positive when pointing toward +\( x \) or +\( z \) |

The first simulation gives you six vectors to resolve and add, each with a check, so you can practice the sign and quadrant habits before the forces arrive.

#### Diagram: Vector Component Resolver

<iframe src="../../sims/vector-component-resolver/main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run Vector Component Resolver Fullscreen](../../sims/vector-component-resolver/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Vector Component Resolver</summary>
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
</details>

## Describing Motion

### Displacement and Velocity

**Displacement** is the vector from where something started to where it ended. Its magnitude is the straight-line distance between the two positions, and its direction points from start to end. **Distance traveled** is the length of the path actually followed, a scalar that is never smaller than the displacement's magnitude. A hand that moves out 0.150 m and back again has traveled 0.300 m, and its displacement is zero.

Velocity and speed divide these by the time taken. **Average velocity** is displacement divided by the elapsed time, so it is a vector. **Average speed** is distance traveled divided by the elapsed time, so it is a scalar. A reading from a Pico sensor gives you positions at two moments, so you can estimate velocity only as an average over the gap. The shorter the gap, the closer that average comes to the velocity at one instant.

#### Average Velocity

\[ \vec{v}_{\text{avg}} = \frac{\Delta \vec{r}}{\Delta t} = \frac{\vec{r}_2 - \vec{r}_1}{t_2 - t_1} \]

where:

- \( \vec{v}_{\text{avg}} \) is the average velocity, in meters per second (m/s)
- \( \vec{r}_1 \) and \( \vec{r}_2 \) are the position vectors at the start and the end, in meters (m)
- \( t_2 - t_1 \) is the elapsed time, in seconds (s)

**Worked example.** The two-link arm from the last section holds its elbow bent at 60° from link 1 while the shoulder swings from 30° to 60° above horizontal in 0.50 s. Both links are 0.10 m. Find the hand's displacement, distance traveled, average velocity, and average speed.

**Step 1: Find both positions.** At the start the hand is at \( (0.0866,\ 0.1500) \) m. At the end, link 1 points at 60° and link 2 points at \( 60° + 60° = 120° \), so the hand is at

\[ x = 0.10\cos 60° + 0.10\cos 120° = 0.0000\ \text{m}, \qquad z = 0.10\sin 60° + 0.10\sin 120° = 0.1732\ \text{m} \]

**Step 2: Subtract to get the displacement.** \( \Delta\vec{r} = (0.0000 - 0.0866,\ 0.1732 - 0.1500) = (-0.0866,\ +0.0232) \) m. Its magnitude is \( \sqrt{0.0866^2 + 0.0232^2} = 0.0897 \) m.

**Step 3: Divide by the time.** \( \vec{v}_{\text{avg}} = (-0.173,\ +0.046) \) m/s, which has a magnitude of 0.179 m/s. The hand is moving left and a little up.

**Step 4: Find the distance traveled.** Because the elbow angle stays fixed, the arm turns as one rigid piece, and the hand follows a circle around the shoulder with radius 0.1732 m. The shoulder turns 30°, which is 0.5236 rad, so the arc length is \( 0.1732 \times 0.5236 = 0.0907 \) m. The average speed is \( 0.0907 / 0.50 = 0.181 \) m/s.

**Step 5: Check.** Speed (0.181 m/s) is slightly larger than the magnitude of the velocity (0.179 m/s) because the path curves. They would be equal only for straight-line motion. A second check uses the turning rate. The shoulder turns at \( 30° / 0.50\ \text{s} = 60° \)/s, which is 1.047 rad/s, and speed equals turning rate times radius, \( 1.047 \times 0.1732 = 0.181 \) m/s. The 60°/s turn is about 11% of the 545°/s that Chapter 5's illustrative SV-9 data sheet implies for its no-load speed (0.11 s per 60°), so the motion is gentle for this servo.

| Quantity | Type | Value |
|---|---|---|
| Distance traveled | Scalar | 0.0907 m |
| Displacement | Vector | 0.0897 m, pointing at \( (-0.0866,\ +0.0232) \) m |
| Average speed | Scalar | 0.181 m/s |
| Average velocity | Vector | 0.179 m/s, pointing at \( (-0.173,\ +0.046) \) m/s |

Along a single straight line, direction reduces to a sign. A hand moving toward +\( x \) has a positive velocity, and moving back gives a negative one. An assistant that reports the return trip's velocity as positive has dropped the direction.

### Acceleration

**Acceleration** is the rate at which velocity changes, \( \vec{a}_{\text{avg}} = \Delta\vec{v} / \Delta t \), measured in meters per second squared (m/s²). It is a vector, and velocity changes whenever its size or its direction changes. Speeding up, slowing down, and turning are all accelerations. A hand that slows down while moving toward +\( x \) has an acceleration pointing toward −\( x \), so its acceleration is negative even though the hand is still moving forward. For motion along a line with constant acceleration, two equations connect everything.

#### Constant-Acceleration Equations

\[ v = v_0 + a\,t, \qquad \Delta x = v_0\,t + \tfrac{1}{2}\,a\,t^2 \]

where:

- \( v_0 \) and \( v \) are the starting and ending velocities, in meters per second (m/s)
- \( a \) is the constant acceleration, in meters per second squared (m/s²)
- \( t \) is the elapsed time, in seconds (s)
- \( \Delta x \) is the displacement during that time, in meters (m)

**Worked example.** A servo accelerates the hand from rest to 0.18 m/s along +\( x \) in 0.20 s. Find the acceleration and the distance covered while speeding up.

\[ a = \frac{0.18 - 0}{0.20} = 0.90\ \text{m/s}^2, \qquad \Delta x = 0 + \tfrac{1}{2}(0.90)(0.20)^2 = 0.018\ \text{m} \]

Check the distance another way. The velocity rises steadily from 0 to 0.18 m/s, so its average is 0.09 m/s, and \( 0.09 \times 0.20 = 0.018 \) m. If the servo then slows the hand to a stop in another 0.20 s, the acceleration is \( (0 - 0.18)/0.20 = -0.90 \) m/s², the same size with the opposite sign.

Gravity produces the most familiar acceleration. An object in free fall gains 9.81 m/s of downward velocity each second, so its acceleration is \( -9.81 \) m/s² in our axes. An accelerometer module measures this kind of quantity. The *Learning MicroPython* section on [accelerometers](https://dmccreary.github.io/learning-micropython/chapters/10-motion-light-sensors/#accelerometers-sensing-motion-and-tilt) notes that a board lying flat still reads about 1 g on its vertical axis, a surprise worth remembering before Chapter 12 uses one.

The next simulation drills the arithmetic with signs, because a sign slip in motion problems is easy to make and easy to miss.

#### Diagram: Motion Interval Calculator

<iframe src="../../sims/motion-interval-calculator/main.html" width="100%" height="647px" scrolling="no"></iframe>

[Run Motion Interval Calculator Fullscreen](../../sims/motion-interval-calculator/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Motion Interval Calculator</summary>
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
</details>

## Mass, Weight, and Force

### Mass and Weight

**Mass** is the amount of matter in an object, measured in kilograms. It also measures how strongly the object resists a change in its motion. Mass is a scalar, and it does not change when the object moves to another place. **Weight** is the force of gravity on an object. It is a vector that points toward the center of the planet, so in our axes it points in the −\( z \) direction, and its size is the mass times the local gravitational acceleration.

#### Weight

\[ W = m\,g \]

where:

- \( W \) is the weight, a force, in newtons (N)
- \( m \) is the mass, in kilograms (kg)
- \( g \) is the local gravitational acceleration, 9.81 m/s² near Earth's surface

The value 9.81 m/s² is typical. At sea level the real value ranges from about 9.78 m/s² at the equator to about 9.83 m/s² at the poles, which matters little for a robot arm and a great deal for a precision balance. Chapter 1 showed the same confusion in US units, where "pound" names both a mass and a force. The SI units keep them apart: kilograms measure mass, and newtons measure weight and every other force.

| Object | Mass | Weight on Earth, \( g = 9.81 \) m/s² | Weight on the Moon, \( g = 1.62 \) m/s² (typical) |
|---|---|---|---|
| Sensor pod | 0.050 kg | 0.49 N | 0.081 N |
| Sled | 0.50 kg | 4.91 N | 0.81 N |
| Reference mass | 1.00 kg | 9.81 N | 1.62 N |

**Worked example.** A kitchen scale reads 50 g with the pod on it. Report the pod's mass and weight, and say what the scale would read on the Moon.

**Step 1: Convert.** The mass is \( 50\ \text{g} = 0.050 \) kg.

**Step 2: Weight.** \( W = 0.050 \times 9.81 = 0.4905 \) N, which is 0.49 N pointing down.

**Step 3: Think about what the scale measures.** A scale that works by pressing on a spring or a load cell responds to force, and its maker calibrated it for Earth's \( g \). On the Moon the pod's weight is \( 0.050 \times 1.62 = 0.081 \) N, so that scale would read \( 50 \times 1.62 / 9.81 = 8.3 \) g. The pod's mass, and the force needed to accelerate it, would not have changed. A balance that compares the pod with reference masses would still read 50 g.

**Step 4: Check the units.** The mass is in kg and the weight in N. A reply that says "the pod weighs 50 g" or "the pod's mass is 0.49 N" has mixed the two. As a size reference, 1 N is about the weight of a 102 g object, since \( 1 / 9.81 = 0.102 \) kg.

The free-body diagram section below and the auditing simulation in this chapter both rely on the difference. An arrow drawn on a diagram is a force in newtons, never a mass in kilograms.

### Force

A **force** is a push or a pull that one object exerts on another, including the pull of gravity at a distance. It is a vector, measured in newtons, where \( 1\ \text{N} = 1\ \text{kg·m/s}^2 \). The **net force** on a body is the vector sum of all the forces on it. If the net force is zero, the body's velocity does not change. If it is not zero, the velocity changes, and the next sections show by how much.

Every force has an agent, the object that exerts it. Asking "what is pushing or pulling here?" for each arrow is the surest way to count forces correctly. The table lists the kinds you will meet in this chapter.

| Force | Symbol | Exerted by | Direction | Size |
|---|---|---|---|---|
| Weight | \( W \) | Earth's gravity | Straight down | \( m g \) |
| Normal force | \( N \) | A surface that the body presses on | Perpendicular to the surface, away from it | Whatever stops the body from sinking in; found from equilibrium |
| Pull or tension | \( T \) | A string, link, or hand | Along the string, away from the body | Given, or measured with a spring scale |
| Friction | \( f \) | A surface the body slides or tends to slide on | Along the surface, against the sliding | Up to \( \mu N \), defined below |
| Pivot or support force | \( R \) | A joint, hinge, or bearing | Whatever holds the body in place | Found from equilibrium |

Forces come in pairs on *different* bodies. If a table pushes up on a sled, the sled pushes down on the table with an equal force, in the opposite direction. The two forces never cancel inside one diagram, because each acts on a different body. This is Newton's third law, and it is the reason the free-body diagram below draws only the forces *on* the body you chose.

**Worked example.** A hand holds the 0.050 kg pod, with weight 0.4905 N down. Take up as positive and find the net force for three upward pushes by the hand.

| Hand force (up) | Weight (down) | Net force | Result |
|---|---|---|---|
| +0.4905 N | −0.4905 N | 0.0000 N | Velocity does not change; the pod stays still |
| +0.60 N | −0.4905 N | +0.1095 N (up) | The pod speeds up upward |
| +0.30 N | −0.4905 N | −0.1905 N (down) | The pod speeds up downward |

The next sections turn those net forces into accelerations.

### Friction

**Friction** is the force a surface exerts on a body in contact with it, along the surface and opposing the sliding or the tendency to slide. Two simple rules describe it for dry surfaces. While the body slides, the friction force has size \( f = \mu_k N \), where \( N \) is the normal force and \( \mu_k \) is the dimensionless *coefficient of kinetic friction*. While the body is not sliding, the friction force adjusts itself to match the pushing force, up to a limit of \( \mu_s N \), where \( \mu_s \) is the *coefficient of static friction*. Friction depends on the normal force, which is not always the weight.

The coefficients depend on both surfaces and on whether they are clean and dry, so a table or an assistant gives only a starting guess. Measure your own: tilt a board slowly with the sled on it and read the angle \( \theta \) at which the sled starts to slide. Then \( \mu_s = \tan\theta \). To keep the book consistent we use one illustrative value, \( \mu = 0.30 \), for a printed sled on a bench, and treat the static and kinetic values as equal.

**Example.** The sled's weight is 4.905 N, so on a level bench with no other vertical forces \( N = 4.905 \) N and the largest friction force before sliding is \( 0.30 \times 4.905 = 1.47 \) N. A horizontal push of 1.0 N does not move it, and the friction force is then 1.0 N, not 1.47 N.

### Free-Body Diagram

A **free-body diagram** is a sketch of one body, separated from everything around it, with an arrow for every external force on it and a set of axes. It turns a physical scene into a list of forces that equations can use. Mistakes in mechanics are most often mistakes in this diagram, before any algebra starts. Six steps build one.

1. **Choose the body** so that the unknown forces act on it. Everything else in the scene is removed.
2. **Draw the body** alone, as a dot or a simple shape.
3. **Find every contact.** For each thing that touches the body, ask what force it exerts. Then add the forces that act at a distance, which here means weight.
4. **Draw one arrow per force,** with its tail on the body, pointing the way the force acts. Draw only forces *on* the body.
5. **Label each arrow** with its symbol and its value, or "unknown" if you do not yet know it.
6. **Add axes and a sign convention,** and split any slanted arrow into components.

Do not draw velocity or acceleration as arrows among the forces. They are results of the forces, not forces. A feeling such as "the force of motion" is not a force, since nothing exerts it.

**Worked example.** The 0.50 kg sled is pulled to the right across a bench by a string. The pull is 2.0 N at 30° above horizontal, and the sled slides to the right. Build the diagram's table.

| Force | Symbol | Exerted by | Direction | Value | \( x \) component (N) | \( z \) component (N) |
|---|---|---|---|---|---|---|
| Weight | \( W \) | Earth | Down | \( 0.50 \times 9.81 = 4.905 \) N | 0 | −4.905 |
| Normal force | \( N \) | Bench | Up | Unknown | 0 | \( +N \) |
| Pull | \( T \) | String | 30° above +\( x \) | 2.0 N | +1.732 | +1.000 |
| Kinetic friction | \( f \) | Bench | Toward −\( x \) | \( \mu N \), unknown until \( N \) is known | \( -f \) | 0 |

The table has two unknowns, \( N \) and \( f \), and friction depends on \( N \). A diagram does not solve anything by itself. It sets up the equations that do, and the second law supplies them.

!!! mascot-encourage "Free-Body Diagrams Feel Slow at First"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If drawing a table of forces for a single sled feels like a lot of ceremony, that is normal. Most students need to do it on paper five or six times before it becomes quick. Draw the diagram before you ask an assistant, then compare, so you build the habit instead of borrowing it.

### Newton's Second Law

**Newton's second law** states that the net force on a body equals its mass times its acceleration. It is a vector equation, so it holds along each axis separately.

#### Newton's Second Law

\[ \sum \vec{F} = m\,\vec{a}, \qquad \sum F_x = m\,a_x, \qquad \sum F_z = m\,a_z \]

where:

- \( \sum \vec{F} \) is the net force, the vector sum of all external forces on the body, in newtons (N)
- \( m \) is the mass of the body, in kilograms (kg)
- \( \vec{a} \) is the acceleration of the body, in meters per second squared (m/s²)

The units agree, since \( \text{kg} \times \text{m/s}^2 = \text{N} \). The law applies to a body whose mass stays constant, treated as a point at its center of mass, and measured from a frame that is not itself accelerating. A bench or a lab floor counts for our purposes. When the net force is zero, the acceleration is zero, so the body stays at rest or keeps a constant velocity.

**Worked example.** Find the acceleration of the 0.50 kg sled pulled by 2.0 N at 30° with \( \mu = 0.30 \). Use the diagram table above.

**Step 1: Vertical equation.** The sled stays on the bench, so \( a_z = 0 \) and \( \sum F_z = 0 \):

\[ N + 2.0\sin 30° - 4.905 = 0 \quad\Rightarrow\quad N = 4.905 - 1.000 = 3.905\ \text{N} \]

The string lifts part of the sled's weight, so \( N \) is less than \( mg \).

**Step 2: Friction.** \( f = \mu N = 0.30 \times 3.905 = 1.1715 \) N, toward −\( x \).

**Step 3: Horizontal equation.** \( \sum F_x = 2.0\cos 30° - 1.1715 = 1.7321 - 1.1715 = 0.5606 \) N.

**Step 4: Solve.** \( a_x = 0.5606 / 0.50 = 1.12 \) m/s², toward +\( x \).

**Step 5: Check.** The units come out as N/kg = m/s². With no friction the acceleration would be \( 1.7321 / 0.50 = 3.46 \) m/s², larger, as it should be. And 1.12 m/s² is about a ninth of \( g \), a gentle start for a sled pulled by a short string. A common wrong answer takes \( N = mg = 4.905 \) N. That gives \( f = 1.4715 \) N and \( a = 0.52 \) m/s², which is 54% too low. A second check is the measurement. A constant 1.12 m/s² should carry the sled 0.50 m from rest in \( \sqrt{2 \times 0.50 / 1.121} = 0.94 \) s, which a stopwatch and ruler can test. Any gap points first at the value of \( \mu \).

The next simulation lets you vary the pull, the angle, and the friction coefficient, and compare your calculation with the model before it shows the arrows.

#### Diagram: Sled Acceleration Predictor

<iframe src="../../sims/sled-acceleration-predictor/main.html" width="100%" height="652px" scrolling="no"></iframe>

[Run Sled Acceleration Predictor Fullscreen](../../sims/sled-acceleration-predictor/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Sled Acceleration Predictor</summary>
Type: microsim
**sim-id:** sled-acceleration-predictor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the normal force, the friction force, and the acceleration of a 0.50 kg sled pulled by a string, for six combinations of pull force, pull angle, and friction coefficient, with each value within 0.05 of the model value.

**Prerequisites:** mass, weight, force, normal force, friction (kinetic and static, with a limit of μN), free-body diagram, components, and Newton's second law, all defined in the sections above.

**Evidence of Mastery:** For each of six challenges the learner types the normal force N (in N), the friction force f (in N, magnitude), and the acceleration a (in m/s², positive toward +x) before the sled is released. A challenge is correct on the first attempt when all three values are within ±0.05 of the model values. Mastery is 5 of 6 challenges correct on the first attempt. Changing the pull, angle, and friction quantities in free exploration, after the six challenges, is not evidence.

**Misconceptions:** (1) The normal force always equals the weight. (2) Friction always equals μN, even when the sled does not move. (3) A bigger pull always gives a bigger acceleration, whatever the angle. (4) A "force of motion" pushes the sled forward.

**Instructional Rationale:** Apply-level work with Newton's second law needs the learner to complete each step of the setup: the vertical balance, the friction, then the horizontal balance. Committing three linked numbers before the release exposes which step was wrong.

**Content:**

The sled has mass 0.50 kg, weight 4.905 N, and g = 9.81 m/s². The string pulls at an angle above the +x direction. In free exploration the learner can change three quantities.

| Quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Pull force F | 0.0 | 5.0 | 0.5 | 2.0 | N |
| Pull angle θ | 0 | 60 | 15 | 30 | degrees |
| Friction coefficient μ | 0.05 | 0.50 | 0.05 | 0.30 | dimensionless |

The six challenges, in fixed order:

| # | F (N) | θ (degrees) | μ | N (N) | f (N) | a (m/s²) | Feedback when wrong |
|---|---|---|---|---|---|---|---|
| 1 | 2.0 | 30 | 0.30 | 3.91 | 1.17 | 1.12 | N = mg - F sin θ = 4.905 - 1.000 = 3.905 N, so f = 0.30 × 3.905 = 1.17 N and a = (1.732 - 1.17) / 0.50 = 1.12 m/s². Using N = mg gives 0.52 m/s², which is wrong. |
| 2 | 2.0 | 0 | 0.30 | 4.91 | 1.47 | 1.06 | The string is horizontal, so it does not change N: N = 4.905 N, f = 1.47 N, and a = (2.0 - 1.47) / 0.50 = 1.06 m/s². |
| 3 | 2.0 | 60 | 0.30 | 3.17 | 0.95 | 0.10 | A steep pull lifts more weight off the bench: N = 4.905 - 1.732 = 3.17 N. The horizontal pull is only 1.00 N, so a = (1.00 - 0.95) / 0.50 = 0.10 m/s². A bigger angle is not always better. |
| 4 | 3.0 | 30 | 0.50 | 3.41 | 1.70 | 1.79 | N = 4.905 - 1.50 = 3.405 N and f = 0.50 × 3.405 = 1.70 N. The horizontal pull is 2.598 N, so a = (2.598 - 1.70) / 0.50 = 1.79 m/s². |
| 5 | 1.5 | 30 | 0.50 | 4.16 | 1.30 | 0.00 | The largest friction is 0.50 × 4.155 = 2.08 N, which is more than the horizontal pull of 1.299 N, so the sled does not move. Friction equals the pull, 1.30 N, not μN. |
| 6 | 4.0 | 45 | 0.20 | 2.08 | 0.42 | 4.83 | N = 4.905 - 2.828 = 2.077 N and f = 0.20 × 2.077 = 0.415 N. The horizontal pull is 2.828 N, so a = (2.828 - 0.415) / 0.50 = 4.83 m/s². |

**Provenance:** Challenge 1 is the chapter's worked example. The other values are constructed for this sim and are illustrative. Model values are computed from the Rules and rounded to two decimals.

**Rules:** Fx = F cos θ and Fz = F sin θ. N = m g - Fz, with m = 0.50 kg and g = 9.81 m/s². The largest friction force is μN, and the sim uses one coefficient μ for both sliding and not sliding. If Fx ≤ μN, the sled does not move, a = 0, and the friction force equals Fx. Otherwise f = μN and a = (Fx - μN) / m. With the ranges above the largest Fz is 5.0 sin 60° = 4.33 N, which is less than the weight 4.905 N, so N stays positive and the sled never leaves the bench.

**Learner Activity:**

1. The learner reads a challenge (F, θ, μ) and types N, f, and a.
2. The learner presses Check. The sim releases the sled and shows the free-body diagram with all arrows labeled with their model values.
3. The learner compares the model arrows with their own numbers. The learner should notice that the normal arrow is shorter than the weight arrow whenever θ is above 0.
4. After six challenges, free exploration unlocks: the learner changes F, θ, and μ, and the sim updates the arrows, N, f, and a at once. A note appears when the sled does not move.

**Feedback:** Six challenges, fixed order, two attempts each. A wrong first answer shows the "Feedback when wrong" text for that challenge and allows one more try. After a second wrong answer the model values are shown, and the challenge counts as missed. A running count "First-attempt correct: n of 6" is shown, and the summary says "Mastery reached" at 5 or more.

**Starting State:** Challenge 1 is shown with a sled at rest, its free-body diagram partly drawn (weight and pull only), and the question "How fast does the sled speed up?"

**Chapter Anchors:** The chapter's worked example: F = 2.0 N at 30°, μ = 0.30, N = 3.905 N, f = 1.1715 N, a = 1.12 m/s². The wrong value N = mg = 4.905 N gives a = 0.52 m/s². Without friction the sled would accelerate at 3.46 m/s². The chapter states the sled takes 0.94 s to move 0.50 m from rest at 1.12 m/s².
</details>

## Statics

### Moment of a Force

The **moment of a force** about a point is the turning effect that the force has about that point. Its size is the force times the perpendicular distance from the point to the line along which the force acts. Chapter 1 called the turning effect *torque*, and the two words describe the same quantity in newton-meters. Engineers say "moment" when they ask what a force does about a point, and "torque" when they talk about what a motor supplies. A servo's data-sheet torque is the moment it can hold at its output shaft, and the robot arm book explains how its [gears and torque](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#gears-and-torque) set that number.

In a plane, with the pivot at the origin, a force with components \( (F_x, F_z) \) acting at the point \( (x, z) \) has a signed moment, counterclockwise positive.

#### Moment in a Plane

\[ M = x\,F_z - z\,F_x \]

where:

- \( M \) is the moment about the origin, in newton-meters (N·m); counterclockwise is positive
- \( x \) and \( z \) are the coordinates of the point where the force acts, in meters (m)
- \( F_x \) and \( F_z \) are the force components, in newtons (N)

For a weight, \( F_x = 0 \) and \( F_z = -W \), so \( M = -W x \). Only the horizontal distance \( x \) matters, which is Chapter 1's \( \tau = m g d \). A weight to the right of the pivot gives a negative, clockwise moment.

**Worked example.** The arm is tilted so the one-link arm points 30° above horizontal. Find the moment of the pod's weight about the shoulder. The pod is 0.150 m along the arm, and its weight is 0.4905 N.

**Step 1: Position.** The pod is at \( x = 0.150\cos 30° = 0.1299 \) m and \( z = 0.150\sin 30° = 0.0750 \) m.

**Step 2: Force.** \( F_x = 0 \) and \( F_z = -0.4905 \) N.

**Step 3: Moment.** \( M = 0.1299 \times (-0.4905) - 0.0750 \times 0 = -0.0637 \) N·m. The sign is negative, which is clockwise.

**Step 4: Check.** The servo must supply \( +0.0637 \) N·m to hold the pod. Chapter 5 gave the horizontal pod torque as 0.0736 N·m, and \( 0.0736 \times \cos 30° = 0.0637 \) N·m, so the two agree. Also notice that the height \( z = 0.075 \) m did not matter. A vertical force has the same moment wherever it acts along its vertical line.

### Center of Mass

The **center of mass** of a body is the single point at which its whole weight can be taken to act when finding forces and moments. A uniform straight link has its center of mass at the midpoint. For several parts, take the mass-weighted average of their positions.

#### Center of Mass of Several Parts

\[ x_{cm} = \frac{\sum m_i\,x_i}{\sum m_i} \]

where:

- \( m_i \) is the mass of part \( i \), in kilograms (kg)
- \( x_i \) is the distance of that part's own center of mass from the pivot, in meters (m)

The link and pod from the one-link arm give \( x_{cm} = (0.025 \times 0.075 + 0.050 \times 0.150) / 0.075 = 0.125 \) m. The total weight is \( 0.075 \times 9.81 = 0.7358 \) N, so one weight at \( x_{cm} \) gives a moment of \( 0.7358 \times 0.125 = 0.0920 \) N·m, the same 0.092 N·m as before. Treating each part separately and treating the whole at its center of mass give the same moment, which is a useful cross-check.

### Static Equilibrium

A body is in **static equilibrium** when it is at rest and stays at rest. That requires two things: the net force on it is zero, and the net moment about any point is zero. In a plane, that is three equations.

#### Equilibrium Equations in a Plane

\[ \sum F_x = 0, \qquad \sum F_z = 0, \qquad \sum M = 0 \]

where:

- \( \sum F_x \) and \( \sum F_z \) are the sums of the force components on the body, in newtons (N)
- \( \sum M \) is the sum of the moments about a chosen point, in newton-meters (N·m)

With three equations you can find up to three unknowns. The moment equation holds about *any* point, and that freedom is useful: it gives a second route to the same answer, which is exactly what an independent-method check from Chapter 5 asks for.

**Worked example.** Find the pivot force and the holding torque for the one-link arm held horizontal. The body is the link plus pod, and the weights are \( W_L = 0.025 \times 9.81 = 0.2453 \) N at 0.075 m and \( W_p = 0.4905 \) N at 0.150 m. The unknowns are the pivot's vertical force \( R \) and the servo's torque \( \tau_s \). There are no horizontal forces, so \( R_x = 0 \).

**Step 1: Vertical forces.** \( \sum F_z = R - 0.2453 - 0.4905 = 0 \), so \( R = 0.7358 \) N, upward.

**Step 2: Moments about the shoulder.** The pivot force \( R \) has no moment about its own point. Gravity gives negative moments:

\[ \sum M = \tau_s - 0.2453 \times 0.075 - 0.4905 \times 0.150 = 0 \quad\Rightarrow\quad \tau_s = 0.0184 + 0.0736 = 0.0920\ \text{N·m} \]

The result is positive, so the servo turns counterclockwise, against the weights.

**Step 3: Check with a different point.** Take moments about the pod instead. The pivot force acts 0.150 m to the left of the pod, so its moment is \( -0.150 \times 0.7358 = -0.1104 \) N·m. The link's weight acts 0.075 m to the left and points down, so its moment is \( +0.0184 \) N·m. Then \( \sum M = \tau_s - 0.1104 + 0.0184 = 0 \), so \( \tau_s = 0.0920 \) N·m. Two points, one answer.

**Step 4: Compare with the limit.** Chapter 5 found a limit of 0.075 N·m at the lab's 5.0 V supply, so the demand is \( 0.092 / 0.075 = 123\% \) of the limit. The requirement is not met, which agrees with Chapter 5.

!!! mascot-tip "Take Moments Where the Unknown Hides"
    ![Gage tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Choose the point for your moment equation so that the force you do not know passes through it. That force then has zero moment and drops out, so one equation gives you the other unknown directly. Solve it, then check with a second point.

### AI Diagram Errors

An **AI diagram error** is a mistake in a free-body diagram or a force list that an assistant draws or describes. An image tool can draw arrows but cannot count forces, check magnitudes, or keep labels spelled correctly. A text reply can list forces with convincing numbers that no one checked. Five kinds of error appear again and again.

- **Missing force:** a real push or pull is left out, often the normal force or a friction force.
- **Extra force:** an arrow has no agent, such as a "force of motion" or an "inertia force" drawn beside the real forces.
- **Wrong direction:** friction drawn along the motion, a servo torque drawn the wrong way round, or a normal force drawn slanted when the surface is flat.
- **Wrong magnitude:** a value that does not follow from the others, such as a normal force that ignores the pull's vertical part.
- **Force on the wrong body:** an arrow that belongs to the table's diagram or to the string's, not to the sled's.

**Worked example.** An assistant, asked for the forces on the sled, lists: weight 4.905 N down, normal force 4.905 N up, pull 2.0 N at 30°, friction 1.47 N toward −\( x \), and "force of motion" 1.73 N toward +\( x \). This reply is an example written for this book, not a recording from any product. Check it against the diagram built above. The normal force should be 3.905 N, so the friction should be 1.17 N. Those are wrong magnitudes. The "force of motion" has no agent, and its 1.73 N is the pull's \( x \) component, which is already counted, so it is an extra force. Two kinds of error, three wrong arrows. The quick audit is to name an agent for every arrow and then check that the vertical forces sum to zero when the sled stays on the bench. The same audit works for the one-link arm: the pivot force must equal the total weight, and the servo's torque must oppose the weights' turning.

!!! mascot-warning "Redraw Before You Compare"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A clean-looking diagram earns trust that it has not earned, because a picture hides its arithmetic. Build your own force table first, then compare it line by line, so the assistant's picture does not become your starting point.

The simulation below gives you nine descriptions of free-body diagrams, each right or wrong in a specific way.

#### Diagram: Free-Body Diagram Auditor

<iframe src="../../sims/free-body-diagram-auditor/main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run Free-Body Diagram Auditor Fullscreen](../../sims/free-body-diagram-auditor/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Free-Body Diagram Auditor</summary>
Type: microsim
**sim-id:** free-body-diagram-auditor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge nine assistant-written descriptions of free-body diagrams as correct or in error, and name the kind of error in each faulty one, getting at least 7 of the 9 right.

**Prerequisites:** force, weight, normal force, friction, free-body diagram, net force, Newton's second law, moment of a force, static equilibrium, and the five kinds of AI diagram error, all defined in the sections above.

**Evidence of Mastery:** For each item the learner chooses Correct or Has an error. For an item with an error, the learner also chooses one of the five error kinds. An item is right when the verdict matches the answer column and, for an error item, the kind matches too. Mastery is 7 of 9 items right on the single attempt. Viewing the model diagram after an item is not evidence.

**Misconceptions:** (1) The normal force equals the weight in every case. (2) An arrow for "motion" belongs on a free-body diagram. (3) Friction points the way the body moves. (4) A pair of forces from the third law cancels inside one diagram.

**Instructional Rationale:** Evaluate-level work asks the learner to judge a claim against criteria. Each description is a claim from an assistant, and the learner must apply the six steps of the free-body diagram as the criteria.

**Content:**

Two scenarios are used.

Scenario S: the 0.50 kg sled (weight 4.905 N), friction coefficient 0.30, pulled by a string with 2.0 N at 30° above +x and sliding toward +x. Axes: x to the right, z up. The correct forces are weight 4.905 N down, normal force 3.905 N up, pull 2.0 N at 30°, and kinetic friction 1.17 N toward -x.

Scenario A: the one-link arm, held still and horizontal. The link has mass 0.025 kg and a 0.150 m length. The pod has mass 0.050 kg and sits at the end, 0.150 m from the shoulder axis. The body is the link plus pod. Counterclockwise is positive. The correct forces are link weight 0.245 N down at 0.075 m, pod weight 0.491 N down at 0.150 m, pivot force 0.736 N up at the shoulder, and servo torque 0.092 N·m counterclockwise.

The five error kinds offered: Missing force, Extra force, Wrong direction, Wrong magnitude, Force on the wrong body.

| # | Scenario | Description shown to the learner | Answer | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | S | Weight 4.905 N down; normal force 3.905 N up; pull 2.0 N at 30° above +x; friction 1.17 N toward -x | Correct | The four forces on the sled all have agents, and the vertical forces sum to zero: 3.905 + 1.000 - 4.905 = 0. |
| 2 | S | Weight 4.905 N down; normal force 4.905 N up; pull 2.0 N at 30°; friction 1.47 N toward -x | Wrong magnitude | The pull has an upward part of 1.000 N, so the normal force is 3.905 N and friction is 1.17 N. |
| 3 | S | The four correct forces plus a "force of motion" of 1.73 N toward +x | Extra force | Nothing exerts a force of motion. The 1.73 N is the pull's x component and is already counted. |
| 4 | S | Weight 4.905 N down; normal force 3.905 N up; pull 2.0 N at 30°; friction 1.17 N toward +x | Wrong direction | Kinetic friction opposes the sliding, so it points toward -x. |
| 5 | S | Weight 4.905 N down; pull 2.0 N at 30°; friction 1.17 N toward -x | Missing force | The bench pushes up on the sled, so the normal force is missing. Without it the vertical forces do not balance. |
| 6 | A | Link weight 0.245 N down at 0.075 m; pod weight 0.491 N down at 0.150 m; pivot force 0.736 N up at the shoulder; servo torque 0.092 N·m counterclockwise | Correct | The vertical forces sum to zero, and the moments about the shoulder sum to zero within rounding: 0.092 - 0.245 × 0.075 - 0.491 × 0.150 is about 0 (it is -0.00003 N·m). |
| 7 | A | Link weight 0.245 N down at 0.075 m; pod weight 0.491 N down at 0.150 m; pivot force 0.491 N up at the shoulder; servo torque 0.092 N·m counterclockwise | Wrong magnitude | The pivot force must support both weights: 0.245 + 0.491 = 0.736 N. |
| 8 | A | The same forces as item 6, but the servo torque is 0.092 N·m clockwise | Wrong direction | The weights turn the arm clockwise, so the servo must turn it counterclockwise to hold it still. |
| 9 | S | The four correct forces plus a force of 3.905 N down at the bench, labeled "reaction of the sled on the bench" | Force on the wrong body | That force acts on the bench, not on the sled. It belongs on the bench's diagram, so it does not appear on the sled's. |

**Provenance:** All descriptions are constructed for this sim from the values in the chapter sections on the sled and the one-link arm. They are not quotations from any assistant. Values are rounded to three significant figures.

**Rules:** The correct force set for each scenario is given above in Content. An item is right when the verdict matches the Answer column and, for an item with an error, the chosen kind matches too. Each item has exactly one error. The sim does not run learner-drawn diagrams.

**Learner Activity:**

1. The learner reads the scenario and the description in item 1.
2. The learner chooses Correct or Has an error, and for an error also chooses the kind.
3. The learner presses Commit. The sim shows the correct free-body diagram next to the described one and the Why sentence.
4. The learner presses Next. This repeats through all nine items.
5. A summary lists the items missed, with the Why sentence for each.

**Feedback:** Nine items in fixed order, one attempt each. Right: "Correct: <Why>". Wrong: "Not quite: <Why>". A running count "Right: n of 9" is shown, and the summary says "Mastery reached" at 7 or more, and otherwise "Redraw the diagram step by step and try again", which restarts at item 1. The correct diagram is always revealed after the single attempt.

**Starting State:** Scenario S with item 1's description and the question "Is this free-body diagram right? If not, what kind of error is it?"

**Chapter Anchors:** The sled's forces (weight 4.905 N, normal force 3.905 N, pull 2.0 N at 30°, friction 1.17 N), the assistant's wrong list (normal 4.905 N, friction 1.47 N, "force of motion" 1.73 N), and the five kinds of AI diagram error. The arm's pivot force of 0.736 N and servo torque of 0.092 N·m are the results of the section "Static Equilibrium".
</details>

## Strength of Materials

### Stress and Strain

**Stress** is the force carried by a part divided by the area that carries it. It tells you how hard the material is working, which a force alone cannot do: 50 N is nothing to a thick steel bar and a lot to a thin printed strap. **Strain** is the fractional stretch of a part, the change in length divided by the original length. It has no unit. Within a material's *elastic range*, where it springs back when the load is removed, stress and strain are proportional, and the constant of proportionality is the material's stiffness, called Young's modulus.

#### Stress, Strain, and Hooke's Law

\[ \sigma = \frac{F}{A}, \qquad \varepsilon = \frac{\Delta L}{L}, \qquad \sigma = E\,\varepsilon \]

where:

- \( \sigma \) is the stress, in pascals (Pa), where 1 Pa = 1 N/m²
- \( F \) is the force along the part, in newtons (N), and \( A \) is the cross-section area, in square meters (m²)
- \( \varepsilon \) is the strain, a pure number (also written as a percentage)
- \( \Delta L \) is the stretch and \( L \) the original length, in the same unit
- \( E \) is Young's modulus, in pascals (Pa)

The *3D Printing Course* defines stress as force per area in its section on [mechanical properties that matter](https://dmccreary.github.io/3d-printing-course/chapters/06-materials-science/#mechanical-properties-that-matter), along with tensile strength and elongation at break, and its data-sheet section warns that two values may come from different test methods. Treat any \( E \) or strength value in this chapter as a *typical value*, and confirm it against the data sheet of the filament you actually use, or measure it.

**Worked example.** A printed strap is 2.0 mm thick, 10 mm wide, and 100 mm long between its grips. It hangs a 5.0 kg mass. Find the stress, the strain, and the stretch, using \( E = 3.0 \) GPa, a typical stiffness often quoted for PLA that is also used in Chapter 5.

**Step 1: Force and area.** \( F = 5.0 \times 9.81 = 49.05 \) N. \( A = 2.0\ \text{mm} \times 10\ \text{mm} = 20\ \text{mm}^2 = 2.0 \times 10^{-5}\ \text{m}^2 \).

**Step 2: Stress.** \( \sigma = 49.05 / (2.0 \times 10^{-5}) = 2.45 \times 10^{6} \) Pa, which is 2.45 MPa.

**Step 3: Strain.** \( \varepsilon = \sigma / E = 2.45 \times 10^{6} / 3.0 \times 10^{9} = 8.2 \times 10^{-4} \), which is 0.082%.

**Step 4: Stretch.** \( \Delta L = \varepsilon L = 8.2 \times 10^{-4} \times 100\ \text{mm} = 0.082 \) mm.

**Step 5: Check.** Pa divided by Pa leaves a pure number, as strain should be. The stretch is only 0.08 mm, about eight steps on a caliper that displays 0.01 mm, so a loose grip would swamp it. Two limits also apply. Plastics creep, which means they keep stretching slowly under a steady load, and Hooke's law holds only up to the elastic limit. So the model suits a short test at a modest stress, not a strap left hanging for weeks.

### Factor of Safety

The **factor of safety** is the ratio of what a part can carry to what it is expected to carry.

#### Factor of Safety

\[ \text{FS} = \frac{\text{capacity}}{\text{demand}} \]

where:

- capacity is the rated or tested limit, such as a stall torque or a breaking force, in the unit of the demand
- demand is the load expected in use, in the same unit and for the same way of failing

A factor of safety below 1 means the part is expected to fail. A value above 1 leaves a margin for everything the calculation did not capture, such as loads that are larger than estimated, parts weaker than the data sheet's typical value, and model assumptions that fail. The required value is a decision. It comes from a rule, a code, or the team, and it rises with the cost of failure.

Chapter 3's rule that the required torque must not exceed half the stall torque is a factor of safety of 2 on torque.

**Worked example.** Apply it to the one-link arm on the lab's 5.0 V supply, using Chapter 5's capacity of 0.15 N·m, the illustrative SV-9 stall torque at 4.8 V.

**Step 1: Demand.** From the equilibrium example, the demand is 0.092 N·m.

**Step 2: Ratio.** \( \text{FS} = 0.15 / 0.092 = 1.63 \).

**Step 3: Compare.** The requirement is FS ≥ 2, so 1.63 does not meet it, which agrees with Chapter 5's verdict.

**Step 4: Try a fix, then recheck.** Shorten the link to 0.120 m and keep its mass at 25 g, which is the safe side, since a shorter printed link would weigh less. The demand becomes \( 0.050 \times 9.81 \times 0.120 + 0.025 \times 9.81 \times 0.060 = 0.0589 + 0.0147 = 0.0736 \) N·m, and \( \text{FS} = 0.15 / 0.0736 = 2.04 \). That barely meets the requirement.

**Step 5: Decide what to do next.** A margin of 2.04 against a limit of 2 is thin, and the model assumes the arm is held still. The section on Model Assumptions below shows one effect that can eat it. A measurement of the real holding torque is the next step, not a celebration.

A factor of safety is not a percentage of "how safe" a design is. It is a ratio that is only meaningful when demand and capacity describe the same way of failing.

## Energy and Power

### Work and Energy

**Work** is the energy that a force transfers to a body as the body moves. Only the part of the force along the direction of motion does work. **Energy** is the stored ability to do work, measured in joules, where 1 J = 1 N·m. Chapter 1 noted that torque and energy share the same base units while measuring different things. Two kinds of energy matter here: **kinetic energy**, the energy of motion, and **gravitational potential energy**, the energy stored by height.

#### Work Done by a Force

\[ W = F\,d\cos\phi \]

where:

- \( W \) is the work done by the force, in joules (J)
- \( F \) is the magnitude of the force, in newtons (N)
- \( d \) is the distance the body moves, in meters (m)
- \( \phi \) is the angle between the force and the direction of motion, in degrees (°)

Work is positive when the force has a part along the motion, negative when the force opposes it, and zero when the force is perpendicular to it. A weight does no work on a sled sliding along a level bench, and neither does the normal force.

#### Kinetic and Potential Energy

\[ KE = \tfrac{1}{2}\,m\,v^2, \qquad PE = m\,g\,h \]

where:

- \( KE \) and \( PE \) are the kinetic and gravitational potential energies, in joules (J)
- \( m \) is the mass, in kilograms (kg), and \( v \) is the speed, in meters per second (m/s)
- \( h \) is the height above a chosen reference, in meters (m)

The *work-energy principle* says that the net work done on a body equals its change in kinetic energy. When there is friction, energy does not vanish. The work friction does becomes thermal energy, which is heat.

**Worked example 1.** The servo lifts the 0.050 kg pod 0.10 m slowly. The servo does \( +0.4905 \times 0.10 = +0.0491 \) J of work. Gravity does \( -0.0491 \) J. The net work is zero, so the pod's kinetic energy stays about zero, and the 0.0491 J has become potential energy. Release the pod and the energy converts back: \( v = \sqrt{2 g h} = \sqrt{2 \times 9.81 \times 0.10} = 1.40 \) m/s, and \( KE = \tfrac{1}{2}(0.050)(1.40)^2 = 0.0491 \) J.

**Worked example 2.** Find the speed of the sled after it moves 0.50 m from rest under the same 2.0 N pull at 30°, with \( \mu = 0.30 \), and compare with the force method.

| Force | Work over 0.50 m | Why |
|---|---|---|
| Pull | \( 2.0 \times 0.50 \times \cos 30° = +0.866 \) J | Its horizontal part, 1.732 N, acts along the motion |
| Friction | \( -1.1715 \times 0.50 = -0.586 \) J | Opposes the motion |
| Weight | 0 | Perpendicular to the motion |
| Normal force | 0 | Perpendicular to the motion |
| **Net work** | **+0.280 J** | Sum |

The net work equals the kinetic energy, so \( v = \sqrt{2 \times 0.2803 / 0.50} = 1.059 \) m/s. Now use the force method from the second-law example: \( v^2 = 2 a d = 2 \times 1.121 \times 0.50 \), so \( v = 1.059 \) m/s. Two independent methods agree, which is the independent-method check of Chapter 5 working in your favor. The energy ledger also balances: the pull put in 0.866 J, 0.280 J became motion, and 0.586 J became heat in the sled and the bench.

### Power

**Power** is the rate at which work is done or energy is transferred, in watts, where 1 W = 1 J/s.

#### Power

\[ P = \frac{W}{t} = F\,v \]

where:

- \( P \) is the power, in watts (W)
- \( W \) is the work or energy transferred, in joules (J), and \( t \) is the time, in seconds (s)
- \( F \) is a force along the motion, in newtons (N), and \( v \) is the speed, in meters per second (m/s)

**Worked example.** The servo lifts the pod 0.10 m in 0.50 s. The work is 0.0491 J, so \( P = 0.0491 / 0.50 = 0.0981 \) W. A second way: the average speed is \( 0.10 / 0.50 = 0.20 \) m/s, and the force is the pod's weight, 0.4905 N, so \( P = F v = 0.4905 \times 0.20 = 0.0981 \) W. They agree.

This is the *mechanical* power that reaches the pod. The servo draws *electrical* power from its supply, which is the voltage times the current. Chapter 11 defines both, and here all we need is that 5.0 V at 0.10 A is 0.50 W. That figure is an illustrative reading, and you will measure the real one in a later lab.

### Efficiency

**Efficiency** is the fraction of the power or energy put into a machine that comes out as the useful output: \( \eta = P_{\text{out}} / P_{\text{in}} \). It is a number between 0 and 1, or 0% and 100%. An efficiency above 100% breaks conservation of energy, which is the check Chapter 5 called the [conservation law check](../05-verifying-ai-output/index.md#conservation-law-check).

For the lift above, \( \eta = 0.0981 / 0.50 = 0.196 \), or 19.6%. The other 0.40 W is lost, mostly as heat in the motor, the gears, and the electronics, which is about 24 J of heat in each minute of work. A gearbox's own losses are the efficiency factor in the robot arm book's torque formula. The efficiency of a real servo depends on its load, so the 19.6% here describes one illustrative operating point and not a property of the part.

The simulation below drills the energy bookkeeping and the power arithmetic, and ends with a claim that breaks conservation of energy.

#### Diagram: Energy Ledger Explorer

<iframe src="../../sims/energy-ledger-explorer/main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run Energy Ledger Explorer Fullscreen](../../sims/energy-ledger-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Energy Ledger Explorer</summary>
Type: microsim
**sim-id:** energy-ledger-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the work done by each force on a sliding sled, its final speed, and the mechanical power and efficiency of a lifting servo for six cases, with each answer within 2% of the model value, and will state whether a claimed efficiency is physically possible.

**Prerequisites:** work, kinetic energy, gravitational potential energy, the work-energy principle, power, efficiency, and the conservation-of-energy check, all defined in the sections "Work and Energy", "Power", and "Efficiency" above.

**Evidence of Mastery:** In Part 1 the learner types four values for each of three sled cases. In Part 2 the learner types three values (output power, input power, efficiency) for each of three lifting cases and, for the third, also a verdict of Possible or Impossible. A case is correct on the first attempt when every requested value is within tolerance (see Rules). Mastery is 5 of 6 cases correct on the first attempt. Viewing the energy bars is not evidence.

**Misconceptions:** (1) The normal force and the weight do work on a sled that slides along a level bench. (2) Friction makes energy disappear instead of turning it into heat. (3) Efficiency can exceed 100% if the numbers are measured carefully. (4) Power and energy are the same thing.

**Instructional Rationale:** Apply-level work needs the learner to complete the ledger for each force. The final comparison between the ledger and the force method shows two independent routes to one result, and the impossible case shows what a conservation check does.

**Content:**

Part 1, the sled (mass 0.50 kg, g = 9.81 m/s²) slides 0.50 m from rest along a level bench with a string pull at an angle above +x. The learner types the work done by the pull, the work done by friction (with its sign), the net work, and the final speed.

| # | F (N) | θ (degrees) | μ | Work by pull (J) | Work by friction (J) | Net work (J) | Final speed (m/s) | Feedback when wrong |
|---|---|---|---|---|---|---|---|---|
| 1 | 2.0 | 30 | 0.30 | +0.866 | -0.586 | +0.280 | 1.06 | The pull's x part, 1.732 N, acts over 0.50 m. N = 3.905 N, so friction is 1.1715 N and does -0.586 J. Weight and normal force do no work. v = √(2 × 0.280 / 0.50) = 1.06 m/s. |
| 2 | 2.0 | 0 | 0.30 | +1.000 | -0.736 | +0.264 | 1.03 | The string is horizontal, so N = 4.905 N and friction is 1.4715 N: -0.736 J. v = √(2 × 0.264 / 0.50) = 1.03 m/s. |
| 3 | 3.0 | 30 | 0.50 | +1.299 | -0.851 | +0.448 | 1.34 | N = 4.905 - 1.50 = 3.405 N, so friction is 1.7025 N: -0.851 J. v = √(2 × 0.448 / 0.50) = 1.34 m/s. |

The sim also shows the energy ledger after each case: the work of the pull equals the kinetic energy plus the thermal energy, where the thermal energy equals the size of the friction work.

Part 2, the lifting servo raises a 0.050 kg pod through a height. The learner types the mechanical output power, the electrical input power, and the efficiency, and for case 6 also the verdict. All electrical readings are illustrative.

| # | Lift height | Time | Supply | Current | P out (W) | P in (W) | Efficiency | Verdict | Feedback when wrong |
|---|---|---|---|---|---|---|---|---|---|
| 4 | 0.10 m | 0.50 s | 5.0 V | 0.10 A | 0.0981 | 0.50 | 19.6% | Possible | P out = m g h / t = 0.4905 × 0.10 / 0.50. P in = V × I = 0.50 W. Efficiency = 0.0981 / 0.50. |
| 5 | 0.10 m | 0.25 s | 5.0 V | 0.14 A | 0.196 | 0.70 | 28.0% | Possible | The same work in half the time doubles the output power to 0.196 W. P in = 5.0 × 0.14 = 0.70 W. Efficiency = 0.196 / 0.70. |
| 6 | 0.10 m | 0.50 s | 5.0 V | 0.01 A | 0.0981 | 0.050 | 196% | Impossible | The output power exceeds the input power, so the efficiency is above 100%. That breaks conservation of energy, so the reading or the setup is wrong. |

**Provenance:** Case 1 is the chapter's sled example; cases 2 and 3 are constructed for this sim. Cases 4 to 6 use the chapter's lift (0.050 kg through 0.10 m) with illustrative times and currents. The supply voltage of 5.0 V matches the lab supply from Chapter 5.

**Rules:** Work by the pull is F cos θ × 0.50 m. N = m g - F sin θ. The kinetic friction force is μN and its work is -μN × 0.50 m. The weight and the normal force do no work. The net work equals the sum, and v = √(2 × net work / m). Output power is m g h / t. Input power is V × I. Efficiency is output power divided by input power, shown as a percentage to one decimal. A value is within tolerance when it differs from the model value by at most 2% of the model value. An efficiency is within tolerance when it differs by at most 1 percentage point. A verdict of Impossible is correct exactly when the model efficiency is greater than 100%.

**Learner Activity:**

1. The learner reads case 1 and types the four requested values.
2. The learner presses Check. The sim shows an energy ledger as bars: the work put in by the pull, the kinetic energy, and the thermal energy. The learner should notice that the bars balance.
3. The learner repeats for cases 2 and 3, then moves to Part 2 and types power and efficiency for cases 4 to 6.
4. For case 6 the learner also chooses Possible or Impossible before pressing Check.
5. A summary lists each missed case with its feedback.

**Feedback:** Six cases in fixed order, two attempts each. A wrong first answer shows the "Feedback when wrong" text and allows one more try. After a second wrong answer the model values are shown, and the case counts as missed. A running count "First-attempt correct: n of 6" is shown, and the summary says "Mastery reached" at 5 or more.

**Starting State:** Case 1 is shown with the sled at rest and an empty energy ledger, with the question "Where does the pull's energy go?"

**Chapter Anchors:** The chapter's sled example: work by the pull 0.866 J, by friction -0.586 J, net 0.280 J, speed 1.059 m/s. The lift of the pod through 0.10 m in 0.50 s needs 0.0981 W; at 5.0 V and 0.10 A the efficiency is 19.6%. The chapter also states that an efficiency above 100% breaks conservation of energy.
</details>

## Heat

### Temperature and Heat

**Temperature** is a scalar that says how hot something is. In plain terms it reflects the average energy of the random motion of an object's particles. It is measured in degrees Celsius (°C) or kelvin (K), where \( T_K = T_C + 273.15 \), and a *difference* of 1 K is the same size as a difference of 1 °C. **Heat** is energy that moves from one object to another because they are at different temperatures, always from hot to cold. It is measured in joules, like all energy. Temperature and heat are different quantities. A mug of coffee and a thimble of coffee at 60 °C have the same temperature, but the mug holds far more thermal energy and can give away far more heat.

For a body that is not changing state, such as melting or boiling, the heat needed to change its temperature follows the specific heat capacity of its material.

#### Heat and Temperature Change

\[ Q = m\,c\,\Delta T \]

where:

- \( Q \) is the heat added to the body (negative if removed), in joules (J)
- \( m \) is the mass, in kilograms (kg)
- \( c \) is the specific heat capacity of the material, in joules per kilogram per kelvin (J/(kg·K))
- \( \Delta T \) is the temperature change, in kelvin or degrees Celsius (K or °C)

Typical values are about 4,186 J/(kg·K) for liquid water near room temperature and about 900 J/(kg·K) for aluminum. They are typical values to confirm against a reference or data sheet for your own material and temperature.

**Worked example.** A 0.20 kg mug of water cools from 80 °C to 60 °C. How much heat does it give away?

**Step 1: Temperature change.** \( \Delta T = 60 - 80 = -20 \) K. The minus sign says the water loses energy.

**Step 2: Heat.** \( Q = 0.20 \times 4186 \times (-20) = -16{,}744 \) J, about 16.7 kJ lost to the air and the mug.

**Step 3: Check the units.** kg × J/(kg·K) × K = J, as it should be.

**Step 4: Check the size.** This is about 340,000 times the 0.049 J needed to lift the pod 0.10 m. A small servo wasting 0.40 W, like the one in the efficiency example, would need about 11.6 hours to release that much heat. Thermal energies are large compared with the mechanical ones in a small arm, which is why "a little warm" still takes patient sensors and a long log to measure.

### Newton's Law of Cooling

**Newton's law of cooling** says that an object's temperature moves toward the temperature of its surroundings at a rate proportional to the difference between them. Right after you start, the object cools quickly. As it gets close to room temperature the cooling slows down.

#### Newton's Law of Cooling

\[ T(t) = T_{env} + \left( T_0 - T_{env} \right) e^{-k t} \]

where:

- \( T(t) \) is the object's temperature at time \( t \), in degrees Celsius (°C)
- \( T_{env} \) is the surroundings' temperature, in degrees Celsius (°C), assumed constant
- \( T_0 \) is the starting temperature, in degrees Celsius (°C)
- \( k \) is the cooling constant, in 1/s; it depends on the object, its container, and the air, and you find it by measurement

**Example.** A mug of water starts at 80 °C in a 20 °C room. Suppose a measurement shows that half of the 60 K temperature difference is gone after 600 s. Then \( e^{-k \cdot 600} = 0.5 \), so \( k = \ln 2 / 600 = 1.16 \times 10^{-3} \) 1/s. The model then predicts 35.0 °C at 1,200 s and 27.5 °C at 1,800 s. The values are illustrative, not measurements.

The model is a good fit only in a limited range: modest temperature differences, a well-mixed object at one temperature, a constant room, and no boiling or strong evaporation from an uncovered surface. To measure \( k \), log the temperature at regular intervals with a waterproof probe such as the DS18B20 that *Learning MicroPython* describes in its section on the [DS18B20 temperature sensor](https://dmccreary.github.io/learning-micropython/chapters/09-temp-distance-sensors/#ds18b20-waterproof-1-wire-temperature-sensor). Then plot \( \ln(T - T_{env}) \) against time, where a straight line has slope \( -k \). Chapters 12 and 14 cover the sensor and the plotting.

## Limits of a Model

### Model Assumptions

**Model assumptions** are the simplifications that let a model's equations be written and solved. Chapter 3 introduced the engineering assumption as a statement on the problem card. Mechanics models share a short list of standard ones, and the useful question about each is the direction of its error: does it make the demand on the design look larger or smaller? The table lists the ones the arm model uses.

| Assumption | What it leaves out | Effect on the arm's torque demand | How to test it |
|---|---|---|---|
| Each weight acts at one point, the part's center of mass | The part's shape and any uneven mass | Small if the center is measured; unknown if guessed | Balance the part on a pencil edge and mark the balance point |
| Links are rigid | Sag and bending of printed links | Moves the hand below the predicted position | Measure the hand's height with a ruler at the horizontal pose |
| Servos and wires have no mass | The weight of the elbow servo and cables | Demand looks smaller, which is the unsafe direction | Weigh every part on the kitchen scale |
| The arm is held still (static) | The accelerations of a moving arm | Demand looks smaller, which is the unsafe direction | Use Newton's second law with the expected acceleration |
| A servo reaches exactly the angle commanded | Dead band, a horn mounted a few degrees off, gear backlash | Moves the hand away from the predicted spot | Measure the hand's position and compare with the forward-kinematics prediction |
| \( g \) is constant at 9.81 m/s² | Variation of \( g \) with place | Negligible in a lab | Not needed; see the next sections |

**Worked example.** The "held still" assumption deserves a number. The pod alone sits 0.150 m from the shoulder, and the servo speeds it upward at 2.0 m/s² (an illustrative acceleration). The second law gives the force the arm must supply as \( m(g + a) \), because it must both hold the weight and accelerate the pod:

\[ F = 0.050 \times (9.81 + 2.0) = 0.5905\ \text{N} \quad\text{versus}\quad 0.4905\ \text{N when held still} \]

The pod's torque rises from \( 0.4905 \times 0.150 = 0.0736 \) N·m to \( 0.5905 \times 0.150 = 0.0886 \) N·m, an increase of 20.4%. The static model was 17% too low, and that is the dangerous direction. In the factor-of-safety example the demand was 0.092 N·m. Add the extra 0.0150 N·m and the demand becomes 0.107 N·m, and the factor of safety falls from 1.63 to \( 0.15 / 0.107 = 1.40 \). A requirement that fails when held still fails more when moving. A requirement that passes with a thin margin needs the moving case checked before you believe it.

### Pendulum Period

The **pendulum period** is the time a pendulum takes to complete one full swing and return to where it started. For a simple pendulum, a small mass on a light, stiff string or rod that swings through a small angle, the period depends on the length and on \( g \), and not on the mass.

#### Pendulum Period

\[ T = 2\pi\sqrt{\frac{L}{g}} \]

where:

- \( T \) is the period, in seconds (s)
- \( L \) is the distance from the pivot to the center of the bob, in meters (m)
- \( g \) is the gravitational acceleration, 9.81 m/s²

This is the formula Chapter 1 tested by dimensional analysis and Chapter 5 tested by limiting cases. A pendulum with \( L = 1.00 \) m has \( T = 2.01 \) s, and one with \( L = 0.25 \) m has \( T = 1.00 \) s. You can test it with a stopwatch by timing 20 swings and dividing by 20, which shrinks the effect of your reaction time. The model assumes a point bob, a massless string, no air drag, and a *small* swing, and that last assumption is where the formula first fails.

### Model Validity Range

The **model validity range** is the set of conditions over which a model's error stays within a tolerance you chose. A model is not simply true or false. It is right enough for a purpose, in a stated range. Four steps establish a range. First, choose the tolerance, such as 2%. Second, compare the model with a better reference across the inputs. Third, find where the error stays within the tolerance. Fourth, state the range together with the tolerance.

For the pendulum, the better reference is the exact period of an ideal pendulum, which has no simple formula. The program below uses a standard iteration, the arithmetic-geometric mean, to get it. You do not need to follow that step to use the check. It is enough to see that at tiny angles the exact period matches the model. The program prints, for each starting angle, the exact period and how much shorter the model's period is, as a percentage of the exact one.

```python
import math

g_mps2 = 9.81

def small_angle_period_s(length_m):
    return 2 * math.pi * math.sqrt(length_m / g_mps2)

def exact_period_s(length_m, amplitude_deg):
    """Period of an ideal simple pendulum for any amplitude below 180 degrees."""
    a = 1.0
    b = math.cos(math.radians(amplitude_deg) / 2)
    while abs(a - b) > 1e-12:
        a, b = (a + b) / 2, math.sqrt(a * b)
    return small_angle_period_s(length_m) / a

length_m = 1.00
model_s = small_angle_period_s(length_m)
print("model period:", round(model_s, 3), "s")
print("amplitude_deg, exact_period_s, model_too_short_by_pct")
for amplitude_deg in [5, 10, 20, 30, 45, 60, 90]:
    exact_s = exact_period_s(length_m, amplitude_deg)
    short_pct = 100 * (exact_s - model_s) / exact_s
    print(amplitude_deg, round(exact_s, 3), round(short_pct, 2))
```

Output:

```text
model period: 2.006 s
amplitude_deg, exact_period_s, model_too_short_by_pct
5 2.007 0.05
10 2.01 0.19
20 2.021 0.76
30 2.041 1.71
45 2.086 3.84
60 2.153 6.82
90 2.368 15.28
```

Check the output before you use it. At 5° the model and the exact period agree to 0.05%, as they should. An independent check uses the first correction term of a known series, \( T \approx T_0 (1 + \theta_0^2/16) \) with the angle in radians. At 30° that gives \( 2.006 \times (1 + 0.5236^2/16) = 2.040 \) s, which matches the program's 2.041 s. Running the same program with finer steps puts the 2% limit at about 32° and the 5% limit at about 51°. So with a tolerance of 2%, the small-angle model is valid for amplitudes up to about 32°. Chapter 5 tested the formula by changing the length and the bob's mass, and none of those tests changed the size of the swing, which is how a small-angle assumption can stay hidden. The formula says the amplitude does not matter. That is true only inside this range. For a 60° swing the real period is 6.8% longer than the formula says.

A second model has the same structure. The weight formula \( W = m g \) assumes a constant \( g \). Gravity weakens with height, following an inverse-square law, \( g(h) = g_0\,(R/(R+h))^2 \), where \( R \approx 6{,}371 \) km is Earth's mean radius (an approximate value to confirm in a reference).

| Altitude \( h \) | \( g(h) \) in m/s² | Constant-\( g \) model is too high by |
|---|---|---|
| 0 km | 9.810 | 0.00% |
| 1 km | 9.807 | 0.03% |
| 10 km | 9.779 | 0.31% |
| 100 km | 9.509 | 3.16% |
| 400 km | 8.685 | 12.95% |

Any lab on Earth's surface is well inside the range, since a few hundred meters of altitude changes \( g \) by about 0.01%. At the altitude of a space station, 400 km, the pull of gravity is still about 89% of its surface value. The station's crew float because they are falling around the Earth, not because gravity is gone. The table shows how three of this chapter's models behave at their edges.

| Model | Reasonable when | Expect trouble when |
|---|---|---|
| Static torque \( \tau = \sum m g x \) | The arm is held still or moves slowly | The arm accelerates, so \( m a \) terms appear |
| Hooke's law \( \sigma = E\varepsilon \) | Short loads below the elastic limit | The part yields, or a plastic creeps under a steady load |
| Newton's law of cooling | A small to moderate temperature difference, a well-mixed object, still air | Boiling, strong evaporation, or drafts |

An assistant will often state a formula with no range at all. Ask for it directly: "For what range of inputs is this formula valid, and how large is the error at the edge of that range?" Then test one point at the edge with a few lines of code, as above. The answer is a claim like any other.

!!! mascot-thinking "Right Enough for What?"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Think of a validity range as a promise with a tolerance attached. A 2% promise is plenty for timing a pendulum with a stopwatch, and far too loose for a clock. When someone says a model "works," the right question is for what tolerance, and over which inputs.

The last simulation asks you to apply a tolerance to twelve cases from the two models above.

#### Diagram: Model Validity Range Explorer

<iframe src="../../sims/model-validity-range-explorer/main.html" width="100%" height="567px" scrolling="no"></iframe>

[Run Model Validity Range Explorer Fullscreen](../../sims/model-validity-range-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Model Validity Range Explorer</summary>
Type: microsim
**sim-id:** model-validity-range-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge, for twelve cases drawn from two models, whether each model is valid at a 2% tolerance, getting at least 10 of the 12 right, and will identify which cases change their verdict when the tolerance is relaxed to 5%.

**Prerequisites:** mathematical model, model assumptions, the small-angle pendulum model, the constant-g weight model, model validity range, tolerance, and percent error, all defined in the sections "Pendulum Period" and "Model Validity Range" above.

**Evidence of Mastery:** In Part 1 the learner marks each of 12 cases Valid or Not valid at the 2% tolerance, using the model value, the reference value, and the percent error shown. A case is right when the mark matches the 2% column in Content. In Part 2 the learner selects, from the 12 cases, those whose verdict changes at 5%. Part 2 is right when the selected set equals the correct set exactly. Mastery is at least 10 of 12 in Part 1 and Part 2 right, on the single attempt. Studying the error curves after the verdicts are committed is exploration and is not evidence.

**Misconceptions:** (1) A model is either true or false. (2) A model valid at one tolerance is valid at every tolerance. (3) The pendulum period does not depend on the amplitude at any amplitude. (4) Gravity is zero in orbit.

**Instructional Rationale:** Evaluate-level work asks the learner to judge a claim against a stated criterion. The criterion here is a tolerance, so the learner must apply it case by case and then see how a looser tolerance changes the verdicts.

**Content:**

Model 1 is the small-angle pendulum period, T = 2π√(L/g) with L = 1.00 m and g = 9.81 m/s², which gives a model value of 2.006 s. The reference is the exact period of an ideal pendulum for each starting angle. The percent error is (reference - model) / reference × 100.

Model 2 is the constant-g weight model, g = 9.81 m/s². The reference is g(h) = 9.81 × (6371 / (6371 + h))² with h in km. The percent error is (model - reference) / reference × 100.

| # | Model | Case | Model value | Reference value | Percent error | Valid at 2%? | Valid at 5%? | Why (shown as feedback) |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 | Amplitude 5° | 2.006 s | 2.007 s | 0.05% | Valid | Valid | The error is below 2%. |
| 2 | 1 | Amplitude 10° | 2.006 s | 2.010 s | 0.19% | Valid | Valid | The error is below 2%. |
| 3 | 1 | Amplitude 20° | 2.006 s | 2.021 s | 0.76% | Valid | Valid | The error is below 2%. |
| 4 | 1 | Amplitude 30° | 2.006 s | 2.041 s | 1.71% | Valid | Valid | 1.71% is at most 2%. |
| 5 | 1 | Amplitude 45° | 2.006 s | 2.086 s | 3.84% | Not valid | Valid | 3.84% is above 2% but at most 5%. |
| 6 | 1 | Amplitude 60° | 2.006 s | 2.153 s | 6.82% | Not valid | Not valid | 6.82% is above 5%. |
| 7 | 1 | Amplitude 90° | 2.006 s | 2.368 s | 15.28% | Not valid | Not valid | 15.28% is above 5%. |
| 8 | 2 | Altitude 0 km | 9.810 m/s² | 9.810 m/s² | 0.00% | Valid | Valid | The model is exact at the surface. |
| 9 | 2 | Altitude 1 km | 9.810 m/s² | 9.807 m/s² | 0.03% | Valid | Valid | The error is below 2%. |
| 10 | 2 | Altitude 10 km | 9.810 m/s² | 9.779 m/s² | 0.31% | Valid | Valid | The error is below 2%. |
| 11 | 2 | Altitude 100 km | 9.810 m/s² | 9.509 m/s² | 3.16% | Not valid | Valid | 3.16% is above 2% but at most 5%. |
| 12 | 2 | Altitude 400 km | 9.810 m/s² | 8.685 m/s² | 12.95% | Not valid | Not valid | 12.95% is above 5%. Gravity at 400 km is about 89% of its surface value. |

The correct answer for Part 2 is the set of cases 5 and 11.

**Provenance:** Reference periods were computed with the arithmetic-geometric mean method shown in the chapter's program, and reference values of g from the inverse-square formula with R = 6371 km, an approximate Earth radius. Both are computed values for an ideal pendulum and a spherical Earth, not measurements.

**Rules:** A case is Valid at a tolerance when its percent error is less than or equal to the tolerance. Percent errors are shown to two decimal places and compared in that form. Part 2 correct set: the cases that are Valid at 5% and Not valid at 2%.

**Learner Activity:**

1. The learner reads the two model descriptions and the tolerance of 2%.
2. For each of the 12 cases, the learner marks Valid or Not valid and presses Commit. The percent error and the Why sentence appear.
3. After case 12, Part 2 opens. The learner selects the cases whose verdict changes when the tolerance becomes 5% and presses Commit.
4. The sim then shows both error curves on one set of axes, with the two tolerance lines. The learner should notice where each curve crosses the 2% and 5% lines.

**Feedback:** Part 1 has 12 cases in fixed order, one attempt each. Right: "Correct: <Why>". Wrong: "Not quite: <Why>". Part 2 has one attempt, and the correct set is revealed afterwards. A running count "Right: n of 12" is shown. The summary says "Mastery reached" when Part 1 has at least 10 right and Part 2 is right, and otherwise "Compare each percent error with the tolerance and try again", which restarts at case 1.

**Starting State:** Case 1 is shown with the 2% tolerance, and the question "Is the model good enough for this case?"

**Chapter Anchors:** The pendulum table (0.05%, 0.19%, 0.76%, 1.71%, 3.84%, 6.82%, 15.28%), the altitude table (0.00%, 0.03%, 0.31%, 3.16%, 12.95%), the model period of 2.006 s, the limit of about 32° at 2% and about 51° at 5%, and the statement that gravity at 400 km is about 89% of its surface value.
</details>

## Putting It Together: The Two-Joint Arm

### AI-Assisted Problem Setup

**AI-assisted problem setup** means asking an assistant to prepare a mechanics problem, not only to solve it. You ask for the axes and signs, the position of every force, the equations, and the assumptions, written step by step so you can inspect each one. Then you check the setup yourself and do the arithmetic by hand or with code you have tested. The setup is where mechanics errors hide: a missing force, a wrong angle, a flipped sign. A final number from an assistant looks identical whether the setup was right or wrong, and a calculator will never catch a wrong setup.

**Worked example.** The two-joint arm has two links of 0.10 m, each with a mass of 15 g, and a 50 g pod at the hand. The shoulder is at 30° above horizontal and the elbow is bent 60° from link 1, which is the pose Chapter 7's program used. Each joint is driven by an SV-9 servo on the lab's 5.0 V supply, so the capacity is 0.15 N·m, and the requirement from Chapter 3 is a factor of safety of at least 2. These masses are illustrative. Find the holding torque at each joint.

**Step 1: Predict.** Chapter 7 put the hand at \( (0.0866,\ 0.150) \) m. Link 2 is at 90°, so it points straight up, and every weight on link 2 and the pod is directly above the elbow. The elbow torque should be about zero. The pod alone gives \( 0.4905 \times 0.0866 = 0.0425 \) N·m about the shoulder, and the links add a little, so a shoulder torque near 0.06 N·m is expected.

**Step 2: Ask.** The prompt follows the rules from Chapters 3 to 5. It names the device, the units, the conventions, and what to show.

```text
I am a first-year mechanical engineering student. My arm is two hobby
servos driven by a Raspberry Pi Pico 2 W, but this question is only about
physics, so please write no code. Set up, step by step, the holding
torques at the shoulder and elbow of a planar two-link arm held still.

Link 1 and link 2 are each 0.10 m long and have mass 0.015 kg, uniform.
A pod of mass 0.050 kg is at the hand. The shoulder angle is 30 degrees
above horizontal. The elbow is bent 60 degrees from link 1. Use g = 9.81
m/s2, x to the right, z up, angles counterclockwise from +x, and
counterclockwise torque positive. Show each angle, each position, each
weight, each moment arm, and each equation. List your assumptions. Then
compare the shoulder torque with a stall torque of 0.15 N.m using a
factor of safety of 2.
```

An assistant might reply as follows. The reply is an example written for this book, not a recording of any product, and its error is the kind assistants make.

> 1. Axes: x right, z up, counterclockwise positive.
> 2. Angles: link 1 is at 30° above horizontal. Link 2 is at 60° above horizontal, the elbow angle.
> 3. Positions: the elbow is at (0.0866, 0.0500) m and the hand is at (0.1366, 0.1366) m.
> 4. Weights: link 1, 0.147 N at its midpoint; link 2, 0.147 N at its midpoint; pod, 0.4905 N at the hand.
> 5. Moment arms about the shoulder: 0.0433 m, 0.1116 m, and 0.1366 m.
> 6. Shoulder torque: 0.147 × 0.0433 + 0.147 × 0.1116 + 0.4905 × 0.1366 = 0.0898 N·m.
> 7. Elbow torque: 0.0282 N·m.
> 8. Factor of safety at the shoulder: 0.15 / 0.0898 = 1.67, which is below 2, so the requirement is not met.

**Step 3: Check.** Run the checks from Chapter 5 against your own prediction and against Chapter 7.

| Check | Result |
|---|---|
| Prediction: shoulder near 0.06 N·m, elbow near 0 | The reply gives 0.0898 N·m and 0.0282 N·m, so it disagrees on both |
| Hand position against Chapter 7's \( (0.0866,\ 0.150) \) m | The reply puts the hand at \( (0.1366,\ 0.1366) \) m, so it disagrees |
| Units | Every torque is in N·m, so it passes |
| Arithmetic of step 6 | \( 0.0064 + 0.0164 + 0.0670 = 0.0898 \), so the arithmetic is right |

The arithmetic is right and the setup is wrong. The first wrong step is step 2. Link 2's angle is measured from link 1, so its angle from horizontal is \( 30° + 60° = 90° \), and the reply used 60°. Every later step follows from that slip, so the reply never says "my angle is relative", and its confident tone gives no warning. With the corrected angle, the three terms are \( 0.147 \times 0.0433 = 0.0064 \), \( 0.147 \times 0.0866 = 0.0127 \), and \( 0.4905 \times 0.0866 = 0.0425 \), which add to 0.0616 N·m. The elbow torque is zero, because the moment arms about the elbow are zero. Now let a program do the pose-by-pose arithmetic. The program below finds the horizontal distance from each joint to each weight, multiplies by the weight, and adds, using Chapter 7's rule that link 2's angle is the shoulder angle plus the elbow angle. Read its comments, then run it.

```python
import math

g_mps2 = 9.81
link1_m = 0.10
link2_m = 0.10
link1_kg = 0.015
link2_kg = 0.015
pod_kg = 0.050
stall_nm = 0.15   # illustrative SV-9 stall torque used for the 5.0 V supply

def holding_torques_nm(shoulder_deg, elbow_deg):
    """Return (shoulder, elbow) holding torques in N*m for the arm held still."""
    angle1_rad = math.radians(shoulder_deg)
    angle2_rad = math.radians(shoulder_deg + elbow_deg)   # link 2: shoulder + elbow
    elbow_x_m = link1_m * math.cos(angle1_rad)
    link1_x_m = 0.5 * link1_m * math.cos(angle1_rad)
    link2_x_m = elbow_x_m + 0.5 * link2_m * math.cos(angle2_rad)
    pod_x_m = elbow_x_m + link2_m * math.cos(angle2_rad)
    shoulder_nm = g_mps2 * (link1_kg * link1_x_m + link2_kg * link2_x_m + pod_kg * pod_x_m)
    elbow_nm = g_mps2 * (link2_kg * (link2_x_m - elbow_x_m) + pod_kg * (pod_x_m - elbow_x_m))
    return shoulder_nm, elbow_nm

print("shoulder_deg elbow_deg shoulder_nm elbow_nm shoulder_FS")
for shoulder_deg, elbow_deg in [(30, 60), (0, 0), (45, 0)]:
    shoulder_nm, elbow_nm = holding_torques_nm(shoulder_deg, elbow_deg)
    print(shoulder_deg, elbow_deg, round(shoulder_nm, 4), round(elbow_nm, 4), round(stall_nm / shoulder_nm, 2))
```

Output:

```text
shoulder_deg elbow_deg shoulder_nm elbow_nm shoulder_FS
30 60 0.0616 0.0 2.44
0 0 0.1275 0.0564 1.18
45 0 0.0902 0.0399 1.66
```

The first row matches the hand calculation and the prediction, with the elbow torque at zero. A good test is to add the call `holding_torques_nm(90, 0)`, which must give zero at both joints because every weight is directly above the shoulder. The program prints values on the order of 1e-18, which is zero apart from rounding, a case of float rounding from Chapter 7.

The pose-by-pose table changes the conclusion. At the pose the reply analyzed, the shoulder factor of safety is 2.44, which meets the requirement of 2, so the reply's verdict ("not met") was wrong in the end as well as in its steps. But the requirement must hold for every pose the arm may take, and the fully stretched horizontal pose gives 0.1275 N·m, a factor of safety of only 1.18. The worst pose decides. In that pose the elbow servo has a margin of \( 0.15 / 0.0564 = 2.66 \). Chapter 3 said an assumption that makes the demand look smaller is the dangerous one. The program assumes the elbow servo has no mass. A servo of 20 g (illustrative) at the elbow, 0.10 m from the shoulder, adds \( 0.020 \times 9.81 \times 0.10 = 0.0196 \) N·m, which pushes the stretched-out demand to 0.147 N·m and the factor of safety to 1.02. Weigh the real parts before you rely on any of these margins.

**Step 4: Measure.** Set the Pico-and-servo two-joint arm to 30° and 60° and measure the hand's position from the shoulder axis with a ruler. The prediction is 0.0866 m out and 0.150 m up. A 3° error in the shoulder angle moves the hand by about 9 mm, so a few millimeters of disagreement are expected from a horn mounted a little off, and anything much larger points at a wrong angle convention or a wrong link length. Weigh each link and the pod, and measure each link's balance point. Measuring the holding torque directly needs a force sensor, and [Chapter 13](../13-measurement-uncertainty/index.md) covers measurement and uncertainty. *Controlling a Robot Arm* develops [forward kinematics](https://dmccreary.github.io/robot-arm/chapters/12-kinematics/#forward-kinematics) in full for the fixed-link arms you will use later.

This is paper-and-ruler work on the Pico-and-servo arm. Nothing in this chapter commands either of the lab's two full arms. Before any command to one of them, check its supply label, pass the emergency-stop check, and sign up, as Chapter 16 describes.

**Step 5: Explain.** In your notebook, write what the assistant got wrong ("treated the elbow angle as an angle from horizontal"), which check caught it (the hand position from Chapter 7), the corrected torque (0.0616 N·m at the shoulder, 0.0 N·m at the elbow), and the worst-pose result (factor of safety 1.18 at 0.1275 N·m, before the servo's own mass).

!!! mascot-celebration "You Can Check a Mechanics Setup Before You Compute"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You just resolved vectors into components, built a free-body diagram, applied Newton's second law with friction, found a holding torque from moments, and judged a model's validity range, then used all of it to catch an assistant's wrong link angle in a two-joint arm. That turns an assistant's setup into something you can test instead of something you hope about.

## Key Takeaways

- A mathematical model has inputs, parameters, outputs, and assumptions. It is a tool for one question, not a copy of the object.
- A scalar needs a number and a unit. A vector also needs a direction. Add vectors by adding components, then take the magnitude. Never add magnitudes unless the vectors point the same way.
- Components are \( A\cos\theta \) and \( A\sin\theta \) from the +\( x \) axis. State your axes and signs, and tell the assistant to use them.
- Displacement is a vector and distance traveled is a scalar. Velocity and acceleration carry signs, and slowing down along +\( x \) gives a negative acceleration.
- Mass in kilograms stays the same everywhere. Weight, \( m g \), is a force in newtons and changes with \( g \). A kitchen scale measures force and shows grams.
- A force needs an agent. A free-body diagram shows only forces *on* the chosen body, with axes and signs, and never a "force of motion".
- Newton's second law, \( \sum F = m a \), is solved by components. The normal force is not always \( m g \), and static friction equals the pushing force, not \( \mu N \), until sliding starts.
- A moment is \( x F_z - z F_x \). In equilibrium the forces and the moments both sum to zero, and a moment taken about a different point is an independent check.
- Stress is \( F/A \) and strain is \( \Delta L / L \). The factor of safety is capacity divided by demand for the same way of failing. Material values here are typical values to confirm.
- Work is force along the motion times distance. The work of friction becomes heat. Efficiency is output over input and can never exceed 100%.
- Temperature and heat differ. Newton's law of cooling needs a measured \( k \), and holds only in a limited range.
- A held-still model underestimates the demand on a moving arm, which is the unsafe direction. Test every model at its edges and state its validity range with its tolerance.
- Ask an assistant for a setup you can inspect, then check the angles, forces, and signs against your own prediction before any arithmetic.
