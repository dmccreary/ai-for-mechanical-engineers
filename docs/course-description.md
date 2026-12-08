---
title: Course Description for AI for Mechanical Engineers
description: A detailed course description for AI for Mechanical Engineers including overview, topics covered and learning objectives in the format of the 2001 Bloom Taxonomy
quality_score: 98
---

# Course Description

## Title

AI for Mechanical Engineers

## Course Overview

This course teaches first-year mechanical engineering students to use artificial
intelligence to become better engineers, not just faster ones. Students learn to
use AI assistants to understand concepts, set up and check calculations, write
code, plan experiments, explore designs, and communicate results, while keeping
responsibility for every answer they submit.

The central habit of the course is a loop: **predict, ask, check, measure,
explain.** A student makes an estimate, asks an AI assistant for help, checks the
response with units, physics, and independent sources, measures the real system
with a Raspberry Pi Pico where possible, and explains any difference. An AI
answer is treated as a claim to be tested, never as a result.

## Audience

First-year (freshman) college undergraduate students in mechanical engineering.
The book also serves students in related engineering majors and instructors who
want to add responsible AI use to an introductory engineering course.

## Prerequisites

- High school algebra and trigonometry
- High school physics is helpful but not required
- Concurrent enrollment in Calculus I is typical
- **No prior programming experience**
- **No prior electronics experience**
- **No prior experience with AI tools**

## Course Format

- One semester, 15 weeks, 3 credits
- Weekly reading with interactive simulations (MicroSims)
- Weekly lab using Raspberry Pi Pico microcontroller boards
- A four-week team design project at the end of the semester

## Companion Textbooks

Four companion textbooks supply the subject matter that this course does not
repeat:

- [Learning Python](https://dmccreary.github.io/learning-python/) for Python fundamentals
- [Learning MicroPython](https://dmccreary.github.io/learning-micropython/) for the Pico, electronics, sensors, and motors
- [Controlling a Robot Arm](https://dmccreary.github.io/robot-arm/) for arm anatomy, kinematics, safety, and AI agents on hardware
- [3D Printing Course](https://dmccreary.github.io/3d-printing-course/) for printing, CAD, materials, and metrology

## The Robot Arm Thread

A robot arm is the course's running example of a complete mechanical system,
because it combines statics, geometry, motors, power, sensing, code, and safety.
Students first work with one or two servo joints on a Pico. They then predict
where a two-joint arm's hand will be, check the AI-assisted calculation against a
ruler, and explain the difference. Later they study what must be true before an
AI system is allowed to command a machine that moves.

The lab owns two full desktop robot arms, one each of two models, both variants of the open
SO-ARM101 design described in the robot arm book's
[Hiwonder appendix](https://dmccreary.github.io/robot-arm/appendices/hiwonder/):
the book's own kit (Feetech STS3215 servos) and the Hiwonder SO-ARM101 kit (HX-10HM
and HX-30HM servos). The core work still uses only a Pico and hobby servos, so
every student or team can build and measure a two-joint arm at the same time. The
full arms are the shared platform for class demonstrations, for comparing the
students' two-joint predictions with a larger machine, and for team projects that
need more joints. Students use the full arms; they do not build them. Because only two
arms serve the whole class, their use follows a sign-up and safety procedure,
and students must pass the emergency-stop check before they command one.

The two kits run at different supply voltages, so their power supplies must never
be mixed. The book's leader arm uses 7.4 V servos on a 5 V supply, and both
Hiwonder arms use 12 V adapters. A 12 V adapter on the book's leader can destroy
its servos, and a 5 V supply on the Hiwonder servos is below their minimum. The
plugs differ by only 0.4 mm, so a wrong adapter can still fit. Each supply stays
labeled and stored with its own arm, and students read the supply, board, and
servo labels before every first power-up. This also gives students a real example
of why the course says to name the exact device in every AI prompt.

## Lab Equipment and Software

The teaching lab has two boards: the original Raspberry Pi Pico (RP2040) and the
Raspberry Pi Pico 2 W (RP2350, with Wi-Fi and Bluetooth). Students program them
in MicroPython with the Thonny editor and write data analysis scripts in Python.

Every core lab runs on either board. Wireless activities are optional extensions
that need a Pico 2 W. Because the two boards differ in processor, memory,
firmware file, and some pin behavior, naming the exact board is a required part
of every prompt and lab report. This also gives students a concrete example of AI
advice that is right for one version of a device and wrong for another.

The labs assume these low-cost parts, which should be confirmed against the lab
inventory:

- Raspberry Pi Pico or Pico 2 W, USB cable, solderless breadboard, jumper wires
- LEDs, resistors, push buttons, potentiometers
- Digital multimeter, ruler, digital calipers, kitchen or postal scale
- Temperature sensor (the Pico's built-in sensor or an external one)
- Ultrasonic distance sensor with a voltage divider for its echo signal
- Two or more hobby servos with a separate servo power supply, and brackets or printed links for a two-joint arm
- Small DC motor with a driver board
- The lab's two full desktop robot arms, one Feetech-servo SO-ARM101 kit and one Hiwonder SO-ARM101 kit, each with its own labeled power supplies, controller boards, and emergency stop (shared equipment)
- Optional: accelerometer module, load cell with amplifier, access to a 3D printer

AI instruction is **vendor-neutral**. Every skill is written to work in any
general-purpose AI chat assistant, so the course does not depend on one company,
product, or model version.

## Main Topics Covered

1. How AI assistants work: models, training data, tokens, context, and why they make confident mistakes
2. The engineering mindset: problem definition, assumptions, requirements, and professional responsibility
3. Prompting and context engineering for technical work
4. Verifying AI output: units, dimensional analysis, order-of-magnitude estimates, limiting cases, and independent sources
5. AI as a tutor for math, physics, and engineering fundamentals without losing the ability to think unaided
6. AI-assisted problem solving in statics, motion, energy, and heat at an introductory level
7. AI-assisted programming in Python: reading, running, testing, and debugging generated code
8. Physical computing with the Raspberry Pi Pico, Pico 2 W, and MicroPython
9. Sensors, actuators, and electrical safety
10. Measurement, uncertainty, calibration, and data logging
11. Data analysis and visualization with AI assistance
12. Modeling and simulation: comparing predictions with measurements
13. Engineering design with AI: ideation, trade studies, materials selection, and manufacturability
14. CAD, 3D printing, and AI: what AI can and cannot do with geometry
15. Technical communication: lab notebooks, reports, drawings descriptions, and presentations
16. Ethics, academic integrity, attribution, privacy, intellectual property, safety, and bias
17. Robot arms: joints, degrees of freedom, kinematics, torque, repeatability, and safe AI command of moving machines
18. A team design project that combines AI assistance, physical measurement, and documented verification

## Topics Not Covered

- Detailed 3D printing processes, slicing, printer hardware, and CAD operation, which are covered by the companion [3D Printing Course](https://dmccreary.github.io/3d-printing-course/)
- Complete instruction in Python or MicroPython, which the companion textbooks provide
- Instruction in building a full six-axis arm, ROS, or building AI agents, which the robot arm textbook covers
- Training, fine-tuning, or building machine learning models from scratch
- The mathematics of neural networks (backpropagation, gradient descent derivations)
- Software engineering of AI applications and AI agent development
- Advanced CAD certification, finite element analysis, or computational fluid dynamics
- Advanced control theory, signal processing, or circuit design
- C or C++ embedded programming
- Industrial robotics and PLC programming
- Instruction in any single commercial AI product

## Learning Outcomes

After this course, students will be able to:

### Remember

- Define key AI terms: large language model, token, context window, prompt, hallucination, and training data
- List the five steps of the predict, ask, check, measure, explain loop
- Recall the SI base units and common derived units used in mechanics and thermal problems
- Identify the pins, power rails, and voltage limits of the Pico and Pico 2 W, and state how the two boards differ
- Name the common failure modes of AI-generated engineering answers
- State the course rules for disclosing and citing AI assistance

### Understand

- Explain in plain language how an AI assistant produces a response
- Describe why a fluent, confident answer can still be wrong
- Explain the difference between using AI to learn and using AI to avoid learning
- Summarize how sensors turn physical quantities into digital numbers
- Explain accuracy, precision, resolution, and measurement uncertainty
- Interpret a Python or MicroPython program that an AI assistant wrote
- Describe the privacy, intellectual property, and safety risks of AI use in engineering work

### Apply

- Write prompts that state the goal, givens, assumptions, constraints, and desired output format
- Use dimensional analysis and order-of-magnitude estimates to check an AI answer
- Run, modify, and debug MicroPython programs on a Raspberry Pi Pico with AI assistance
- Wire LEDs, buttons, sensors, and servo motors safely on a breadboard
- Compute the hand position of a two-joint arm and confirm it by measurement
- Calibrate a sensor against a trusted reference and log data to a file
- Use Python to plot data and fit a line to measurements
- Record AI interactions and verification steps in an engineering notebook

### Analyze

- Break an open-ended problem into givens, unknowns, assumptions, and subproblems
- Locate the first wrong step in an AI-generated solution
- Compare a model's prediction with measured data and separate sources of error
- Distinguish hardware faults, software faults, and wrong assumptions when a lab fails
- Examine an AI response for missing constraints, hidden assumptions, and invented references
- Compare the responses that different prompts or assistants give to the same task

### Evaluate

- Judge whether an AI answer is trustworthy enough for the decision it supports
- Decide when AI use helps learning and when to work without it
- Assess design alternatives with a weighted decision matrix and defend the weights
- Critique AI-generated code for correctness, safety, and readability
- Appraise ethical dilemmas involving AI using an engineering code of ethics
- Justify a materials or component choice with sources that were checked by hand
- Judge whether the limits, stops, and human checks around an AI-commanded machine are adequate

### Create

- Design a personal verification checklist for AI-assisted engineering work
- Develop a reusable prompt template for a recurring engineering task
- Design and build a Pico-based measurement or mechanism that meets written requirements
- Produce a lab report that documents predictions, AI assistance, checks, measurements, and error analysis
- Plan an experiment that can show an AI prediction to be wrong
- **Capstone project:** a team designs, builds, tests, and presents a small mechatronic
  device, with an AI use log and a verification report. Example projects:
    - A kitchen scale built from a load cell and calibrated against known masses
    - A pendulum rig that measures gravitational acceleration and explains its error
    - A cooling-curve logger that tests Newton's law of cooling on a mug of water
    - A two-joint arm that places a marker on targets, with predicted and measured error
    - A ball-sorting or gate mechanism driven by a servo and a distance sensor
    - A vibration monitor that detects an unbalanced fan

## Why This Course Matters

AI assistants are now part of engineering practice. A new engineer who accepts
their output without checking it is a risk to the public, and one who refuses to
use them gives up a powerful aid. First-year students are forming their study and
work habits right now, so this is the best time to build the habit of using AI
to strengthen judgment rather than replace it. Engineering is a profession where
mistakes can injure people, and responsibility for a design cannot be handed to a
tool. The course gives students a repeatable method for staying responsible:
estimate first, verify everything that matters, test against the physical world,
and be honest about how the work was done.
