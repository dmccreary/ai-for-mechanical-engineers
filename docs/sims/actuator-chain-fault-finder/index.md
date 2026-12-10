---
title: "Actuator Chain Fault Finder"
description: "The learner will attribute each of nine servo and motor symptoms to the failing link in the command-to-motion chain and to a hardware, software, or assumption fault, using the supplied meter readings, in 7 of 9 scenarios."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# Actuator Chain Fault Finder



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 12: Sensors, Actuators, and Fault Isolation](../../chapters/12-sensors-actuators/index.md).

```text
Type: microsim
**sim-id:** actuator-chain-fault-finder<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** attribute<br/>
**Learning Objective:** The learner will attribute each of nine servo and motor symptoms to the failing link in the command-to-motion chain and to a hardware, software, or assumption fault, using the supplied meter readings, in 7 of 9 scenarios.

**Prerequisites:** actuator, signal path, power path, shared ground, servo motor and its 1.0 to 2.0 ms pulse range, DC motor, motor driver, stall, hardware fault isolation and its three suspects (hardware, software, assumption), the predicted 0.25 V average at 90° (all defined in the chapter above this block).

**Evidence of Mastery:** For each of the 9 scenarios the learner commits two choices: the failing link from six, and the fault category from three. A scenario is correct when both choices match the answer columns in the Content table. Mastery is 7 of 9 correct on the first attempt. Reading the meter readings and the chain labels is exploration, not evidence.

**Misconceptions:** (1) A silent servo means the code is wrong. (2) A pin can power a small actuator. (3) A supply that reads correctly with no load will read correctly under load. (4) If the code runs without an error message, the code is correct. (5) A servo can be commanded to any angle from 0° to 180° without harm.

**Instructional Rationale:** An Analyze objective asks the learner to separate a symptom into its parts, so each scenario gives the evidence and requires two distinctions: where in the chain, and what kind of fault. Committing both before the answer appears makes the learner use the readings, and the next scenario changes the setup so the answer cannot be guessed from the last one.

**Content:**

The chain has six links, named as the learner sees them:

| Link | Meaning |
|---|---|
| L1 Program | The code, including pin numbers, pulse widths, and branches |
| L2 Signal pin and wire | The Pico pin and the wire to the actuator or driver input |
| L3 Driver | The motor driver (present only in the motor scenarios) |
| L4 Supply | The separate supply and its wiring to the actuator or driver |
| L5 Ground join | The connection between the supply ground and a Pico GND pin |
| L6 Actuator and load | The servo or motor and what it moves |

The three categories are Hardware (wiring, power, ground, a part), Software (code logic or values), and Assumption (a belief about a part, board, or physics that is not true).

Servo scenarios use a hobby servo on GP16 (pin 21), a separate supply labeled 5 V, and a ground join to Pico pin 38. Motor scenarios use a DC motor through a driver with IN1 on GP18 (pin 24) and IN2 on GP19 (pin 25), a separate 6 V motor supply, and a ground join to Pico pin 23. A meter on a PWM signal reads about its duty fraction times 3.3 V.

The 9 scenarios, in fixed order:

| # | Setup and symptom | Readings given | Failing link | Category | Why (shown as feedback) |
|---|---|---|---|---|---|
| 1 | Servo at 90°. Nothing moves and there is no sound. | Supply at the servo connector: 0.0 V (the supply switch is on). Ground continuity: beeps. GP16 to ground: 0.25 V. | L4 Supply | Hardware | The signal is present and the grounds are joined, but the servo has no power, so the supply path is broken. |
| 2 | Servo at 90°. It twitches and jitters. | Supply at the servo: 5.0 V. Ground continuity: silent. GP16 to ground: 0.25 V. | L5 Ground join | Hardware | Power and signal are fine, but without a shared ground the servo has no common zero for the pulse. |
| 3 | Servo at 90°. Nothing moves and the program prints no error. | Supply: 5.0 V. Ground continuity: beeps. GP16 to ground: 0.00 V. The code contains `PWM(Pin(15))`. | L1 Program | Software | The pulses are on GP15, not GP16, so the code drives the wrong pin. |
| 4 | Servo commanded to 0° and 180°. It reaches 90° properly, but it hums and gets warm at the ends. | Supply: 5.0 V. Ground continuity: beeps. GP16 averages 0.41 V at 180°, from a 2.5 ms pulse. The data sheet says travel is 1.0 to 2.0 ms. | L1 Program | Assumption | The code assumed a 0.5 to 2.5 ms range, so it commands past the servo's travel and the servo pushes on its end stop. |
| 5 | DC motor at 50% duty. The motor does not turn. | Motor supply at the driver: 6.0 V. IN1 averages 1.65 V and IN2 reads 0.00 V. The driver outputs read 0.0 V. | L3 Driver | Hardware | The inputs and supply are right, but the driver produces no output, so the driver is not enabled or has failed (check its data sheet). |
| 6 | DC motor. Forward works, but the reverse command makes the motor run forward again. | During the forward command: IN1 averages 1.65 V and IN2 reads 0.00 V. During the reverse command: IN1 averages 1.65 V and IN2 reads 0.00 V. | L1 Program | Software | The driver received the same inputs both times, so the reverse branch never changes the pins. |
| 7 | DC motor at 50% duty. It starts and then slows nearly to a stop when the load is added. | Motor supply: 6.0 V with the motor free, 3.1 V with the load on. IN1 and IN2 are as commanded. | L4 Supply | Assumption | The supply was assumed to deliver the stall current, but it sags under load, so a supply with a higher current rating is needed. |
| 8 | Servo at 90°. Nothing moves. | Supply: 5.0 V. Ground continuity: beeps. GP16 to ground: 0.25 V. The signal at the servo's connector: 0.00 V. | L2 Signal pin and wire | Hardware | The pin outputs the pulse, but it never reaches the servo, so the jumper or its breadboard row is open. |
| 9 | Servo at 90° with the arm link attached. It buzzes and sags without reaching the angle. | Supply under load: 5.0 V. Ground continuity: beeps. GP16 to ground: 0.25 V. The servo reaches 90° with the link removed. | L6 Actuator and load | Assumption | Power and signal are correct, so the servo's torque was assumed to be enough for the load, and it is not. |

**Provenance:** Every reading is computed or invented for this sim and is labeled "illustrative" on screen. The 0.25 V, 0.41 V, and 1.65 V averages come from the duty fraction times 3.3 V (7.5%, 12.5%, and 50%). The pin numbers come from the chapter's wiring text and Chapter 10's pin table. The three categories and the power and signal path come from the chapter sections Actuator and Hardware Fault Isolation.

**Rules:** Each scenario has exactly one failing link and one category. The readings are consistent with the failing link only. A meter reading on a PWM signal is the duty fraction times 3.3 V, so a 1.5 ms pulse on a 20 ms period reads 0.25 V (rounded from 0.2475 V). A supply reading of 0.0 V at the actuator means the supply path is open. A ground continuity that is silent means the grounds are not joined. A scenario is correct only when the link and the category are both correct.

**Learner Activity:**

1. The learner reads scenario 1: the setup, the symptom, and the three readings, with the chain of six links shown.
2. The learner chooses one failing link and one category and presses Check.
3. The sim shows whether each choice is right, the answer, and the Why sentence, and the failing link is marked on the chain.
4. The learner presses Next and repeats for scenarios 2 to 9.
5. After scenario 9, the sim lists the scenarios the learner missed with their Why sentences. The learner should notice that the readings, not the symptom alone, point to the link.

**Feedback:** Nine scenarios, fixed order, two attempts each. Correct: "Correct: <link>, <category>. <Why>". Incorrect on the first attempt: "Not quite. Hint: compare each reading with the prediction in the chapter, and ask which link first disagrees." The hint says which of the two choices is wrong without naming the answer. After the second wrong attempt the answer and the Why sentence are shown, and the scenario counts as missed. The score counts first-attempt correct scenarios only, shown as "Correct: n of 9". The summary says "Mastery reached" when the score is 7 or more, and otherwise says "Re-read the Actuator and Hardware Fault Isolation sections and try again".

**Starting State:** Scenario 1 with the six-link chain unmarked, the three readings visible, and the question "Which link is failing, and what kind of fault is it?"

**Chapter Anchors:** The chapter states the signal path and power path, the shared ground rule, the servo's 1.0 to 2.0 ms pulse range and 20 ms period, the 0.25 V average at 90° (duty 4915), GP16 (pin 21) for the servo with ground at pin 38, GP18 and GP19 for the driver inputs, the 3.5 W and 16.5 mW power comparison, and the three suspects (hardware, software, assumption).
```

## Related Resources

- [Chapter 12: Sensors, Actuators, and Fault Isolation](../../chapters/12-sensors-actuators/index.md)
