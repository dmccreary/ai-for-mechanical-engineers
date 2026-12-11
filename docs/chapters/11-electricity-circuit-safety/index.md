---
title: "Electricity and Circuit Safety"
description: "Voltage, current, resistance, Ohm's law, resistors for LEDs, voltage dividers, the Pico's voltage limits, breadboards, and multimeters, plus a safety check you run before powering any circuit, including circuits an AI assistant suggests."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 17:43:20"
version: 1.11
---

# Electricity and Circuit Safety

## Summary

This chapter covers the electricity needed for safe lab work: voltage, current, resistance, Ohm's law, and the multimeter. Students wire a breadboard, add a current-limiting resistor, respect the Pico's voltage limits, run an electrical safety check, and judge AI wiring advice. It also puts the energy cost of AI in context.

## Concepts Covered

This chapter covers the following 15 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Voltage | 33 |
| Electric Current | 14 |
| Sensor | 12 |
| Resistance | 13 |
| Transducer Equation | 3 |
| Ohms Law | 7 |
| Digital Multimeter | 2 |
| Voltage Divider | 3 |
| Environmental Cost of AI | 1 |
| Breadboard | 8 |
| Pico Voltage Limits | 6 |
| LED Current Limiting Resistor | 1 |
| Short Circuit | 5 |
| Electrical Safety Check | 4 |
| AI Wiring Advice Check | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Engineering, Units, and Estimation](../01-engineering-units-estimation/index.md)
- [Chapter 2: How AI Assistants Work and Where They Fail](../02-how-ai-assistants-work/index.md)
- [Chapter 5: Verifying AI Output](../05-verifying-ai-output/index.md)
- [Chapter 9: Mechanics Models Checked with AI](../09-mechanics-models-ai/index.md)
- [Chapter 10: Raspberry Pi Pico and MicroPython](../10-pico-micropython/index.md)

---

!!! mascot-welcome "Predict the Circuit Before You Power It"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    A wrong wire costs more than a wrong answer, because it can cook an LED, a Pico pin, or a servo in a blink. By the end of this chapter you can predict what a circuit will do with a few multiplications, size a resistor, build a voltage divider, and audit wiring advice from an assistant before any power goes on. Trust, then measure!

Chapter 10 left three promises open: why a 330 Ω resistor goes with every LED, how a voltage divider protects a pin, and how a meter settles an argument about a wire. This chapter keeps all three. You cannot see current, and a mistake does not print an error message. It can burn a part. So you will predict every circuit with arithmetic, check the prediction against safety limits, and only then power it and measure.

The same loop applies to AI. An assistant will write a wiring plan in a confident paragraph, and the plan can be wrong in ways that destroy hardware. The last sections turn the circuit rules into an audit you can run on any plan.

Two companion books cover the same ground from other angles. *Learning MicroPython* teaches the basics in its [Electronics fundamentals](https://dmccreary.github.io/learning-micropython/chapters/05-electronics-fundamentals/) chapter, and *Controlling a Robot Arm* covers power, fuses, and safety in its [Electricity, power, and safety](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/) chapter. We link to specific sections as we go and spend our words on predicting, checking, and measuring.

## Electricity Basics

### Voltage

**Voltage** is the electrical push between two points: the energy that a source gives to each unit of electric charge that moves from one point to the other. Its unit is the volt (V), and one volt is one joule of energy per coulomb of charge. Notice the words "between two points." A voltage is never a property of a single point. When someone says "the pin is at 3.3 V," they mean "between that pin and the point we agreed to call zero."

That agreed zero point is called **ground** (GND). Choosing ground is like choosing sea level when you quote a height. The top of a hill is "300 m" only because we measure from sea level, and the same hill is "200 m" above a valley floor. In a circuit, every "voltage at a point" is really a voltage between that point and ground. On the Pico, the GND pins are the zero point.

A useful picture is water in pipes. A pump creates pressure, and pressure pushes water through a pipe. In the circuit, the supply creates voltage, and voltage pushes charge through a wire. The picture breaks down in places, but it gets one thing right: pressure is measured as a difference between two ends of something.

The table gives typical voltages you will meet in this course. Values marked nominal are the label value, and real values differ a little.

| Source | Typical voltage | Where you meet it |
|---|---|---|
| One AA alkaline cell | 1.5 V nominal | Battery packs |
| Pico GPIO pin, HIGH | 3.3 V nominal | Signals, LEDs |
| Pico `3V3(OUT)` pin (pin 36) | 3.3 V nominal | Powering small sensors |
| USB, and the Pico `VBUS` pin (pin 40) | about 5 V | Powering the board, HC-SR04 |
| Feetech SO-ARM101 kit supply | 5 V, per the robot arm book | The arm built from the book's parts list |
| Hiwonder SO-ARM101 kit adapters | 12 V, per the robot arm book | The Hiwonder arm |
| US wall outlet | about 120 V alternating | Never part of any circuit you build |

Two facts about voltage carry most of the work in this chapter. First, voltages of sources in a series chain add, as in a flashlight with two cells stacked end to end. Second, around any closed loop, the voltage the source supplies equals the sum of the voltage drops across the parts. A *drop* is the voltage used up across one part. These two facts let you find any voltage in a simple circuit by adding and subtracting.

**Worked example.** Take two AA cells stacked end to end, with a wire from the joint between them to a test lead. Call the negative end A, the joint B, and the positive end C. Predict the readings of a meter that reads "red lead minus black lead."

**Step 1: Predict.** Each cell is about 1.5 V nominal. From A to B is one cell, from B to C is one cell, and from A to C is both, so you expect 1.5 V, 1.5 V, and 3.0 V.

**Step 2: Swap leads.** With the red lead on A and the black lead on B, the meter reports the opposite sign, about −1.5 V. The size is the same, and the sign tells you which point is higher.

**Step 3: Move ground.** If you call B the ground, then C is at +1.5 V and A is at −1.5 V. The cells did not change. Only the zero point did, and so did the "voltage at a point." Fresh cells often read a little above 1.5 V, so a reading of 1.55 V is normal, and the gap is your first measurement lesson.

!!! mascot-thinking "A Voltage Is a Height Difference"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Whenever a number like "2.2 V" confuses you, ask "2.2 V above what?" and name the zero. Once you always name the zero point, most wiring puzzles turn into subtraction.

The robot arm book covers voltage in its [Voltage](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#voltage) and [Voltage rating](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#voltage-rating) sections, from the arm's point of view. A practice activity for voltage appears after Ohm's law, once you can compute the drops yourself.

### Electric Current

**Electric current** is the rate at which electric charge flows past a point. Its unit is the ampere (A), and one ampere is one coulomb of charge per second. Most of the currents in this course are small, so you will write them in milliamps: 1 mA is 0.001 A. A voltage pushes, and a current is what flows because of the push. No complete loop, called an **open circuit**, means no current. A battery on a table has voltage between its ends and no current until something connects them.

Two rules cover most of what you need. By convention, current is drawn flowing from the positive terminal, through the circuit, back to the negative one. The physical charge carriers in a wire are electrons that move the other way, but all the formulas work with the convention. And in a single loop with one path, the same current flows through every part. A loop with two paths splits the current between them.

Current is what heats wires and damages parts, and a pin that supplies a few milliamps can fail when asked for much more. So this chapter keeps asking "how much current will this draw?" first.

**Worked example.** Chapter 10 calculated that the LED circuit on GP15 carries about 3.9 mA. How much charge moves in one minute, and how many electrons per second is that?

**Step 1: Convert.** \( 3.9\ \text{mA} = 0.0039\ \text{A} = 0.0039\ \text{C/s} \).

**Step 2: Charge in 60 s.** \( 0.0039\ \text{C/s} \times 60\ \text{s} = 0.234\ \text{C} \).

**Step 3: Count electrons.** One electron carries about \( 1.602 \times 10^{-19} \) C, so the rate is \( 0.0039 / (1.602 \times 10^{-19}) \approx 2.4 \times 10^{16} \) electrons per second.

That is an enormous count for a small current, which is why engineers treat charge as a smooth flow. By Chapter 1's order-of-magnitude habit, 3.9 mA is roughly 250 times smaller than 1 A, a current that can heat a thin wire.

A meter measures current by being *part of the loop*, which the Digital Multimeter section covers. You will usually avoid that and calculate the current instead, then check it by measuring a voltage across a resistor of known value.

### Resistance

**Resistance** is how strongly a part opposes the flow of current. Its unit is the ohm (Ω), with kilohm (kΩ, 1000 Ω) and megohm (MΩ, 1,000,000 Ω) for larger values. A part with high resistance lets little current through for a given voltage.

A **resistor** is a part made to have a specific resistance. Resistors are marked with colored bands that encode the value and the tolerance, the allowed percentage error. The companion book teaches the band code in its [resistor color code](https://dmccreary.github.io/learning-micropython/chapters/05-electronics-fundamentals/#resistor-color-code) section, and its MicroSim lets you practice. Rather than memorize, read the code from a chart or measure the resistor with a meter.

Resistors combine in two ways. Parts in **series** are connected end to end so the same current passes through each, and their resistances add: \( R_\text{total} = R_1 + R_2 \). Parts in **parallel** are connected across the same two points so the current splits, and the total is smaller than the smallest part:

\[ \frac{1}{R_\text{total}} = \frac{1}{R_1} + \frac{1}{R_2} \]

**Worked example.** A resistor has bands orange, orange, brown, gold. Find its value range, then combine it with others.

**Step 1: Read the bands.** Orange is 3, orange is 3, and brown means multiply by 10, so the value is \( 33 \times 10 = 330\ \Omega \). Gold means a tolerance of 5%.

**Step 2: Find the range.** 5% of 330 Ω is 16.5 Ω, so the part may measure anywhere from 313.5 Ω to 346.5 Ω and still be within its rating.

**Step 3: Combine.** In series, a 1 kΩ resistor and a 2 kΩ resistor give \( 1000 + 2000 = 3000\ \Omega \). In parallel, two 330 Ω resistors give \( 1 / (1/330 + 1/330) = 165\ \Omega \), half of one resistor, which fits the rule that the total is smaller than the smallest part.

When your meter reads 327 Ω on a "330 Ω" part, nothing is wrong. That reading is inside the band and is a small, honest example of measurement uncertainty, which Chapter 13 develops. Chapter 12 uses the idea that some sensors are simply resistors whose value changes with temperature or light.

### Ohm's Law

**Ohm's law** states that the voltage across a resistor equals the current through it times its resistance. It connects the three quantities you just met, so knowing any two gives you the third.

#### Ohm's Law and Electrical Power

\[ V = I\,R \qquad\qquad P = V\,I = I^{2}R = \frac{V^{2}}{R} \]

where:

- \( V \) is the voltage across the resistor, in volts (V)
- \( I \) is the current through the resistor, in amperes (A)
- \( R \) is the resistance, in ohms (Ω)
- \( P \) is the electrical power, the rate at which the resistor turns electrical energy into heat, in watts (W)

The units check out as Chapter 1 taught: one volt is one ampere times one ohm. A shortcut for the common case helps. When the resistance is in kilohms, the current comes out in milliamps: 3.3 V divided by 1 kΩ is 3.3 mA.

!!! mascot-tip "Volts Over Kilohms Gives Milliamps"
    ![Gage tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Keep resistance in kΩ and current in mA and you never need to move a decimal point. Most prefix mistakes, including the ones assistants make, are off by a factor of 1000, so run the arithmetic in these units before you trust any answer.

Ohm's law describes resistors. It does not describe an LED, whose voltage stays near a fixed value while the current changes widely, or a motor, whose current depends on its load. Applying V = IR to those parts is a common mistake, and this chapter uses it only on resistors.

Power matters because a resistor must survive the heat it produces. Common small through-hole resistors are rated for about 1/4 W (0.25 W), but check the package or the data sheet for your part.

**Worked example.** A student puts a 100 Ω resistor across a 5 V supply to "test" it. Predict the current and power, and decide whether the part is safe.

**Step 1: Current.** \( I = V / R = 5\ \text{V} / 100\ \Omega = 0.050\ \text{A} = 50\ \text{mA} \).

**Step 2: Power.** \( P = V\,I = 5\ \text{V} \times 0.050\ \text{A} = 0.25\ \text{W} \).

**Step 3: Compare with the rating.** A 1/4 W resistor is rated for 0.25 W, so this circuit runs the part at its limit. It will get hot enough to burn a finger, and it leaves no margin. The fix is a larger resistance, a higher-rated part, or a lower voltage. Always leave margin, such as running a part at half its rating.

The robot arm book walks through the same relationships in its [Ohm's law](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#ohms-law) and [Electrical power](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#electrical-power) sections. Two MicroSims let you change the numbers and watch: the [Ohm's Law Calculator](https://dmccreary.github.io/learning-micropython/sims/ohms-law-calculator/) and the [Ohm's Law Explorer](https://dmccreary.github.io/robot-arm/sims/ohms-law-explorer/). The next MicroSim checks that you can calculate without them.

#### Diagram: Node Voltage Predictor

<iframe src="../../sims/node-voltage-predictor/main.html" width="100%" height="597px" scrolling="no"></iframe>

[Run Node Voltage Predictor Fullscreen](../../sims/node-voltage-predictor/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Node Voltage Predictor</summary>
Type: microsim
**sim-id:** node-voltage-predictor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the voltage at a marked point, across a resistor, or the current in a series resistor circuit from a 3.3 V supply, to within the stated tolerances, in 6 of 8 challenges.

**Prerequisites:** voltage, ground, voltage at a point (a voltage between that point and ground), voltage drop, electric current, resistance, series circuit, Ohm's law (all defined in the chapter above this block).

**Evidence of Mastery:** For each of the 8 challenges the learner types a calculated number before the sim shows the model value. An answer is correct when it is within the tolerance in the Content table. Mastery is 6 of 8 correct. Hovering over parts, moving the ground marker, and reading labels are exploration, not evidence.

**Misconceptions:** (1) A voltage belongs to one point without a reference. (2) Each resistor in series gets the full supply voltage. (3) Current is used up as it passes each resistor. (4) Moving the ground marker changes the circuit's current.

**Instructional Rationale:** Apply-level calculation needs a commit-then-check pattern, so the learner types a number before the model value appears. The last challenge moves the ground marker without changing any part, which separates "voltage at a point" from "voltage across a part."

**Content:**

Every circuit has a 3.3 V supply, whose positive end feeds the top of the resistors and whose negative end is ground (0 V), unless challenge 8 says otherwise. Resistors are in series, listed from the top. Formulas shown in the sim: \( I = V_\text{supply} / R_\text{total} \) and \( V = I\,R \).

The 8 challenges, in fixed order:

| # | Circuit (series, top to bottom) | Question | Model answer | Tolerance | Why (shown as feedback) |
|---|---|---|---|---|---|
| 1 | One 330 Ω resistor | What is the voltage across the resistor? | 3.30 V | plus or minus 0.05 V | One resistor takes the whole supply voltage. |
| 2 | One 330 Ω resistor | What is the current, in mA? | 10.0 mA | plus or minus 0.2 mA | 3.3 V / 330 Ω = 0.0100 A. |
| 3 | 1 kΩ, then 2 kΩ | What is the voltage at the point between the resistors? | 2.20 V | plus or minus 0.05 V | The current is 3.3 V / 3 kΩ = 1.1 mA, and the lower resistor drops 1.1 mA × 2 kΩ = 2.2 V. |
| 4 | 1 kΩ, then 2 kΩ | What is the voltage across the 1 kΩ resistor? | 1.10 V | plus or minus 0.05 V | 1.1 mA × 1 kΩ = 1.1 V, and 1.1 V + 2.2 V = 3.3 V. |
| 5 | 1 kΩ, then 1 kΩ | What is the voltage at the point between the resistors? | 1.65 V | plus or minus 0.05 V | Equal resistors share the voltage equally: 3.3 V / 2. |
| 6 | 1 kΩ, 1 kΩ, then 2 kΩ | What is the voltage at the point between the first and second resistors? | 2.48 V | plus or minus 0.05 V | The current is 3.3 V / 4 kΩ = 0.825 mA, so the first resistor drops 0.825 V and 3.3 − 0.825 = 2.475 V. |
| 7 | 2.2 kΩ, then 3.3 kΩ | What is the voltage at the point between the resistors? | 1.98 V | plus or minus 0.05 V | The current is 3.3 V / 5.5 kΩ = 0.6 mA, and the lower resistor drops 0.6 mA × 3.3 kΩ = 1.98 V. |
| 8 | 1 kΩ, then 2 kΩ, with the ground marker moved to the point between them (the supply is unchanged) | What is the voltage at the top of the 1 kΩ resistor, compared with the new ground? | 1.10 V | plus or minus 0.05 V | The drop across the 1 kΩ resistor is still 1.1 V, so the top is 1.1 V above the new ground. The bottom end is then at −2.2 V. |

**Provenance:** Every value is computed from the formulas in the Rules and rounded to the digits shown. The circuits are written for this sim. Resistor values of 330 Ω, 1 kΩ, 2 kΩ, 2.2 kΩ, and 3.3 kΩ are the values used in this chapter.

**Rules:** Supply voltage is 3.3 V. Resistors are ideal with no tolerance. The current is the supply voltage divided by the sum of the resistances, and the same current flows through every resistor in series. The drop across a resistor is the current times its resistance, and the drops add up to the supply voltage. The voltage at a point is the sum of the drops between that point and ground, with a point above the ground marker positive and a point below it negative. Moving the ground marker changes the voltages at points and leaves every current and drop unchanged.

**Learner Activity:**

1. The learner sees the circuit for challenge 1 with the question and an empty answer box, and types a number.
2. The learner presses Check. The sim shows whether the answer is within tolerance, the model value, and the "Why" sentence, and highlights the current path.
3. The learner presses Next and repeats for challenges 2 to 8. In challenge 8 the ground marker visibly moves, and every labeled voltage on the circuit updates.
4. After challenge 8, the learner can drag the ground marker to any node and see the voltage at each point and across each part update. The learner should notice that the voltages across parts never change.

**Feedback:** Eight challenges, fixed order, two attempts each. Correct: "Correct: <model answer>. <Why>". Incorrect on the first attempt: "Not quite. Try again. Hint: find the current first, then multiply by the resistance you care about." After the second wrong attempt the model answer and the Why sentence are shown, and the challenge counts as missed. A challenge counts as correct if either attempt is within tolerance. A running count "Correct: n of 8" is shown. The summary says "Mastery reached" when the count is 6 or more, and otherwise says "Re-read the Voltage and Ohm's Law sections and try again".

**Starting State:** Challenge 1 with the single 330 Ω resistor between the 3.3 V supply and ground, and the question "How much voltage does the resistor take?"

**Chapter Anchors:** The chapter states that 1 kΩ plus 2 kΩ in series is 3 kΩ, that 3.3 V divided by 1 kΩ is 3.3 mA, that a 330 Ω resistor with the whole 3.3 V across it passes 10 mA, that a voltage is always between two points, and that moving ground changes the voltage at a point but not the voltage across a part.
</details>

## Shorts and LEDs

### Short Circuit

A **short circuit** is a path of very low resistance connected directly between two points that should have a voltage between them, usually the two ends of a supply. By Ohm's law, a tiny resistance lets a huge current flow. The supply, the wires, or the parts must then carry that current, and the energy turns into heat. Heat is power times time, and power grows with the square of the current, so a short can cook a wire in seconds.

On a breadboard, shorts come from a stray jumper between the power and ground rails, a leg bent into the wrong row, or a bare lead touching a neighbor. A GPIO pin set HIGH and wired straight to ground is a short for that pin, because only the pin's small output stage limits the current.

**Worked example.** Compare a safe path with a short on a 12 V supply, such as the kind used with the Hiwonder arm.

**Step 1: The normal path.** A 12 V supply across a 330 Ω resistor gives \( I = 12 / 330 = 0.036\ \text{A} = 36\ \text{mA} \).

**Step 2: The short.** Replace the resistor with a jumper wire whose resistance is about 0.1 Ω (an illustrative value). Ohm's law *demands* \( I = 12 / 0.1 = 120\ \text{A} \).

**Step 3: Compare.** The short demands \( 330\ \Omega / 0.1\ \Omega = 3300 \) times the normal current. No ordinary supply can deliver 120 A, so a real one will hit its current limit, shut off, blow a fuse, or overheat, depending on how it is built. Every one of those outcomes is a failure you want to avoid.

The defence has three parts. Before power, use the meter's continuity test between the positive and negative rails, and treat any beep as a short to find and fix. Use a fuse sized for the wire and load, as the robot arm book explains in its [Fuse](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#fuse) section. And if power is on and something smells hot or resets without reason, remove the power first and investigate afterward.

### LED Current Limiting Resistor

An **LED current limiting resistor** is a resistor placed in series with an LED so that the resistor, not the LED, sets the current. An LED's voltage stays close to a fixed forward drop \( V_F \) (about 2.0 V for a typical red LED; check your LED's data sheet), so the LED alone cannot limit its own current. The resistor must take up the remaining voltage:

#### LED Resistor Value

\[ R = \frac{V_\text{supply} - V_F}{I_\text{target}} \]

where:

- \( R \) is the series resistance, in ohms (Ω)
- \( V_\text{supply} \) is the voltage driving the circuit, 3.3 V from a HIGH Pico pin
- \( V_F \) is the LED's forward voltage drop, in volts (V)
- \( I_\text{target} \) is the current you choose, in amperes (A)

Resistors come in standard values, so round up to the next one, which lowers the current slightly. This course uses a conservative rule: size the resistor for 5 mA or less from a Pico pin. LEDs can take more, and the companion book allows more, but a few milliamps keeps both boards well inside what a pin should supply (check the data sheet). For a red LED, the formula gives \( R = 1.3 / 0.005 = 260\ \Omega \), and the next standard value up is 270 Ω.

The program below does that calculation. It picks the smallest standard value that is at least the calculated minimum, then prints the current and the resistor's power. It runs on a computer or on either Pico, because it only does arithmetic.

```python
SUPPLY_V = 3.3          # pin voltage when HIGH, in volts
LED_DROP_V = 2.0        # typical red LED, in volts; check the data sheet
TARGET_A = 0.005        # course rule: 5 mA or less from a Pico pin
E12 = [100, 120, 150, 180, 220, 270, 330, 390, 470, 560, 680, 820, 1000]  # ohms

r_min = (SUPPLY_V - LED_DROP_V) / TARGET_A
r_use = min(r for r in E12 if r >= r_min)
current_a = (SUPPLY_V - LED_DROP_V) / r_use
power_w = current_a ** 2 * r_use
print(f"minimum {r_min:.0f} ohm, use {r_use} ohm")
print(f"current {current_a * 1000:.1f} mA, resistor power {power_w * 1000:.1f} mW")
```

Predict the output first: `minimum 260 ohm, use 270 ohm`, then `current 4.8 mA, resistor power 6.3 mW`, far under a 250 mW rating.

Chapter 10's 330 Ω has a second reason beyond 3.9 mA. If the LED failed as a short, the whole 3.3 V would fall on the resistor, and the current would be \( 3.3 / 330 = 10\ \text{mA} \), still modest. The price is brightness: a blue or white LED drops about 3.0 V (typical), leaving 0.3 V and only \( 0.3 / 330 \approx 0.9\ \text{mA} \), so it may look very dim. The companion book's [LEDs section](https://dmccreary.github.io/learning-micropython/chapters/05-electronics-fundamentals/#leds-light-emitting-diodes) covers the LED itself.

## Voltage Limits and Dividers

### Pico Voltage Limits

**Pico voltage limits** are the ranges of voltage that a Pico's pins and power inputs can accept without damage or wrong readings. The first and most important limit is that the GPIO pins work at 3.3 V. A signal wired to a GPIO pin must stay between 0 V and 3.3 V. The ADC pins (GP26 to GP28) have the same limit, and they read 3.3 V as full scale. The companion book gives its own account in [3.3 V vs 5 V logic levels](https://dmccreary.github.io/learning-micropython/chapters/04-microcontrollers-hardware/#33-v-vs-5-v-logic-levels).

The data sheets for the original Pico's chip (RP2040) and the Pico 2 W's chip (RP2350) list absolute maximum ratings, the values beyond which damage can occur. They may differ between the chips, and they are not margins to aim for. Our rule is one conservative limit that is safe on both boards: nothing above 3.3 V and nothing below 0 V on any signal pin. Check the data sheet before using any other number.

A few other limits matter for wiring:

- **Current from a pin.** A pin supplies only a small current, a few milliamps by default (check the data sheet), enough for an LED through a resistor and no more.
- **The `3V3(OUT)` pin** powers small 3.3 V parts, but only a limited current. Never use it to power a servo or motor.
- **The `VBUS` and `VSYS` pins** carry the board's power. Do not connect a second supply to them without reading the data sheet, because two supplies can fight each other.
- **Shared ground.** Every part that talks to a pin must have its ground joined to a Pico GND pin.

**Worked example.** Judge six voltages that someone proposes to put on a pin, and for one of them, find a safe version.

| Proposed wire to a signal pin | Verdict | Reason |
|---|---|---|
| A button to ground, with `Pin.PULL_UP` | Safe | The pin sees 0 V or 3.3 V |
| The middle leg of a potentiometer whose outer legs go to `3V3(OUT)` and AGND | Safe | The leg stays between 0 V and 3.3 V |
| An HC-SR04 echo line at 5 V, direct | Not safe | 5 V is above the 3.3 V limit |
| The `VBUS` pin wired to a GPIO pin | Not safe | `VBUS` carries 5 V |
| A 12 V battery sensing line, direct | Not safe | 12 V is far above the limit |
| A 0 V to 5 V sensor output to GP26, direct | Not safe | Any value above 3.3 V is over the limit |

Take the last row, and compute a fix with a 10 kΩ resistor from the sensor to the pin and another 10 kΩ from the pin to ground. The pin sees half the sensor voltage, so a full-scale 5 V becomes 2.5 V and the ADC reading is \( 2.5 / 3.3 \times 65535 \approx 49648 \). That is safe for an ADC pin, and it shows the price: the sensor now uses only about three quarters of the ADC's range. For a digital HIGH, 2.5 V is a little low, as the next section shows when it works out how to choose a pair.

### Voltage Divider

A **voltage divider** is two resistors in series whose midpoint gives a fraction of the input voltage. It is how you turn a 5 V signal into a safe 3.3 V-class signal, and how many sensors turn a changing resistance into a changing voltage. In series, the same current flows through both resistors. That current is \( I = V_\text{in} / (R_1 + R_2) \), and the output taken across the lower resistor is \( V_\text{out} = I\,R_2 \). Putting the two steps together gives the divider formula.

#### Voltage Divider Output

\[ V_\text{out} = V_\text{in} \times \frac{R_2}{R_1 + R_2} \]

where:

- \( V_\text{out} \) is the voltage at the midpoint, measured to ground, in volts (V)
- \( V_\text{in} \) is the voltage applied across both resistors, in volts (V)
- \( R_1 \) is the upper resistor, between the input and the midpoint, in ohms (Ω)
- \( R_2 \) is the lower resistor, between the midpoint and ground, in ohms (Ω)

!!! mascot-tip "Two Free Checks on a Divider"
    ![Gage tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    The answer must land between 0 V and the input voltage, and the bigger resistor must take the bigger share. If your result fails either test, you probably swapped R1 and R2.

**Worked example.** The HC-SR04's echo line is about 5 V when HIGH. Chapter 10 used a 1 kΩ resistor from echo to the pin and a 2 kΩ resistor from the pin to ground. Is that pair good enough, and is there a better one?

**Step 1: Compute the nominal output.** \( V_\text{out} = 5 \times 2000 / (1000 + 2000) = 3.33\ \text{V} \).

**Step 2: Allow for tolerance.** The nominal result is 0.03 V above 3.3 V, and whether that matters is a data-sheet question. Resistors with 5% tolerance make it less certain, because the worst cases are \( R_1 \) low with \( R_2 \) high, and the reverse. The 1 kΩ and 2 kΩ pair ranges from about 3.22 V to 3.44 V. The pair 2.2 kΩ and 3.3 kΩ gives \( 5 \times 3300 / 5500 = 3.00\ \text{V} \), with a worst-case range of about 2.88 V to 3.12 V, which stays under 3.3 V and well above the roughly two volts a HIGH needs (check the data sheet).

**Step 3: Check the loading.** A pin input draws almost no current, so the divider is barely disturbed. If a 10 kΩ load were connected in parallel with the lower 2 kΩ resistor, the lower leg would become \( 1/(1/2000 + 1/10000) = 1667\ \Omega \), and the output of the 1 kΩ and 2 kΩ pair would fall to \( 5 \times 1667/2667 = 3.12\ \text{V} \). The 2.2 kΩ and 3.3 kΩ divider draws only \( 5 / 5500 = 0.91\ \text{mA} \).

The pair from Chapter 10 is common, and a meter on your own build tells you what it really delivers. We prefer 2.2 kΩ and 3.3 kΩ, because its worst case stays under 3.3 V. A potentiometer is a divider whose R1 and R2 change as you turn the knob, and so is the sensor in the next section.

The MicroSim below lets you practice divider calculations and choose safe pairs with the worst-case check.

#### Diagram: Voltage Divider Pin Safety

<iframe src="../../sims/voltage-divider-pin-safety/main.html" width="100%" height="612px" scrolling="no"></iframe>

[Run Voltage Divider Pin Safety Fullscreen](../../sims/voltage-divider-pin-safety/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Voltage Divider Pin Safety</summary>
Type: microsim
**sim-id:** voltage-divider-pin-safety<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the output voltage of a loaded or unloaded voltage divider and choose a resistor pair that keeps a signal within the safe window for a Pico pin, to within the stated tolerances, in 6 of 7 challenges.

**Prerequisites:** voltage divider, the divider output formula, resistor tolerance, series and parallel resistance, Pico voltage limits (3.3 V on a signal pin), the HC-SR04 echo line, worst-case range (all defined in the chapter above this block).

**Evidence of Mastery:** For challenges 1 to 5 the learner types a calculated voltage before the model value appears. For challenges 6 and 7 the learner picks one resistor pair from a list of four. A typed answer is correct when it is within the tolerance in the Content table. A pick is correct when it matches the model pair. Mastery is 6 of 7 correct. Changing resistor values in exploration mode is not evidence.

**Misconceptions:** (1) The output depends only on one of the two resistors. (2) A divider with a nominal output of 3.3 V is as safe as one with margin, because tolerance does not matter. (3) A load across the lower resistor has no effect on the output. (4) A bigger resistor on the top always gives a bigger output.

**Instructional Rationale:** Apply-level calculation needs a commit-then-check pattern, so the learner types a value before the model answer appears. The two selection challenges require the learner to apply the worst-case rule to find a safe pair, which turns the formula into a design decision.

**Content:**

The formula shown in the sim is \( V_\text{out} = V_\text{in} \times R_2 / (R_1 + R_2) \). The safe window rule for a pair is: the worst-case output, computed with each resistor 5% off in the direction that raises and lowers the output, must be at least 2.5 V and at most 3.3 V. The 2.5 V floor is this chapter's conservative margin: it keeps a digital HIGH reliable and keeps an ADC reading in the upper part of its range.

The 7 challenges, in fixed order:

| # | Question | Model answer | Tolerance | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | Input 5 V, R1 = 1 kΩ, R2 = 2 kΩ. What is the output voltage? | 3.33 V | plus or minus 0.05 V | 5 V × 2000/3000 = 3.33 V. |
| 2 | Input 5 V, R1 = 2.2 kΩ, R2 = 3.3 kΩ. What is the output voltage? | 3.00 V | plus or minus 0.05 V | 5 V × 3300/5500 = 3.00 V. |
| 3 | Input 5 V, R1 = 10 kΩ, R2 = 10 kΩ. What is the output voltage? | 2.50 V | plus or minus 0.05 V | Equal resistors split the input in half. |
| 4 | Input 12 V, R1 = 10 kΩ, R2 = 3.3 kΩ. What is the output voltage? | 2.98 V | plus or minus 0.05 V | 12 V × 3300/13300 = 2.977 V. |
| 5 | Input 5 V, R1 = 1 kΩ, R2 = 2 kΩ, with a 10 kΩ load in parallel with R2. What is the output voltage? | 3.12 V | plus or minus 0.05 V | R2 in parallel with 10 kΩ is 1667 Ω, so 5 V × 1667/2667 = 3.125 V. |
| 6 | An HC-SR04 echo line at 5 V must go to a Pico pin. Which pair is safe by the window rule? | 2.2 kΩ over 3.3 kΩ | exact pick | Its worst-case range is 2.88 V to 3.12 V, inside the 2.5 V to 3.3 V window. |
| 7 | A 12 V supply must be read by an ADC pin. Which pair is safe by the window rule? | 10 kΩ over 3.3 kΩ | exact pick | Its worst-case range is 2.76 V to 3.21 V, inside the 2.5 V to 3.3 V window. |

The four pairs for challenge 6 are shown as R1 over R2: 1 kΩ over 2 kΩ, 2.2 kΩ over 3.3 kΩ, 10 kΩ over 10 kΩ, and 1 kΩ over 3.3 kΩ. Their nominal and worst-case outputs at 5 V:

| Pair (R1 over R2) | Nominal output | Worst-case range | Verdict | Why |
|---|---|---|---|---|
| 1 kΩ over 2 kΩ | 3.33 V | 3.22 V to 3.44 V | Not safe | The high end is above 3.3 V. |
| 2.2 kΩ over 3.3 kΩ | 3.00 V | 2.88 V to 3.12 V | Safe | The whole range is inside the window. |
| 10 kΩ over 10 kΩ | 2.50 V | 2.38 V to 2.63 V | Not safe | The low end is below 2.5 V. |
| 1 kΩ over 3.3 kΩ | 3.84 V | 3.75 V to 3.92 V | Not safe | The whole range is above 3.3 V. |

The four pairs for challenge 7 are shown as R1 over R2: 10 kΩ over 3.3 kΩ, 10 kΩ over 10 kΩ, 2.2 kΩ over 3.3 kΩ, and 3.3 kΩ over 10 kΩ. Their nominal and worst-case outputs at 12 V:

| Pair (R1 over R2) | Nominal output | Worst-case range | Verdict | Why |
|---|---|---|---|---|
| 10 kΩ over 3.3 kΩ | 2.98 V | 2.76 V to 3.21 V | Safe | The whole range is inside the window. |
| 10 kΩ over 10 kΩ | 6.00 V | 5.70 V to 6.30 V | Not safe | Far above 3.3 V. |
| 2.2 kΩ over 3.3 kΩ | 7.20 V | 6.91 V to 7.49 V | Not safe | Far above 3.3 V. |
| 3.3 kΩ over 10 kΩ | 9.02 V | 8.79 V to 9.24 V | Not safe | Far above 3.3 V. |

Exploration controls, unlocked after challenge 7:

| Control | Allowed values | Default | Unit |
|---|---|---|---|
| Input voltage | 0 to 12 in steps of 1 | 5 | V |
| R1 | 1000, 2200, 3300, 4700, 10000 | 1000 | Ω |
| R2 | 1000, 2000, 2200, 3300, 4700, 10000 | 2000 | Ω |
| Load across R2 | none, 10000, 100000 | none | Ω |

**Provenance:** The formula and the 1 kΩ and 2 kΩ pair come from the chapter section Voltage Divider and from Chapter 10. The window rule is this chapter's conservative rule, not a data-sheet value. All outputs are computed from the Rules with 5% tolerance on each resistor.

**Rules:** \( V_\text{out} = V_\text{in} R_2 / (R_1 + R_2) \). With a load \( R_L \) across R2, replace R2 with \( R_2 R_L / (R_2 + R_L) \). The worst-case low output uses R1 5% high and R2 5% low. The worst-case high output uses R1 5% low and R2 5% high. A pair is safe when the worst-case low output is >= 2.5 V and the worst-case high output is <= 3.3 V. With no load, the divider current is \( V_\text{in} / (R_1 + R_2) \) and is shown in mA.

**Learner Activity:**

1. The learner reads challenge 1 and types a voltage.
2. The learner presses Check. The sim shows whether the answer is within tolerance, the model value, and the Why sentence.
3. The learner presses Next and repeats for challenges 2 to 5. In challenges 6 and 7 the learner chooses a pair from the four listed and presses Check, and the sim shows the nominal and worst-case range for every pair.
4. After challenge 7, the exploration controls unlock. The learner changes the input, the resistors, and the load, and the output, its worst-case range, and the divider current update. The sim marks the output as inside or outside the window.

**Feedback:** Seven challenges, fixed order, two attempts each. Correct: "Correct: <model answer>. <Why>". Incorrect on the first attempt: "Not quite. Try again. Hint: current first, then multiply by the lower resistor, or use the divider formula." After the second wrong attempt the model answer and the Why sentence are shown, and the challenge counts as missed. A challenge counts as correct if either attempt is correct. A running count "Correct: n of 7" is shown. The summary says "Mastery reached" when the count is 6 or more, and otherwise says "Re-read the Voltage Divider section and try again".

**Starting State:** Challenge 1 with the circuit drawn (5 V input, 1 kΩ over 2 kΩ) and the question "What voltage appears at the midpoint?"

**Chapter Anchors:** The chapter's worked example: 1 kΩ over 2 kΩ gives 3.33 V with a worst case of 3.22 V to 3.44 V; 2.2 kΩ over 3.3 kΩ gives 3.00 V with a worst case of 2.88 V to 3.12 V; a 10 kΩ load across the 2 kΩ gives 3.12 V; 10 kΩ over 10 kΩ gives 2.5 V. The chapter's conservative limit of 3.3 V.
</details>

### Sensor

A **sensor** is a device that converts a physical quantity, such as temperature, light, distance, force, or angle, into an electrical signal that a circuit can read. The signal usually appears in one of three forms. It can be a *voltage* that changes with the quantity. It can be a *resistance* that changes, which a divider turns into a voltage. Or it can be a stream of *digital data*, as with the I2C parts in Chapter 10. Chapter 12 uses specific sensors. Here we need the common pattern: a quantity becomes an electrical signal, and the ADC turns that signal into counts your program can read.

A chain of conversions links the physical world to your program. For a light-dependent resistor (LDR), light changes the resistance, the divider turns the resistance into a voltage, the ADC turns the voltage into counts, and your program turns the counts back into a light level. A mistake in any link changes the final number, which is why you check each link separately.

**Worked example.** Wire an LDR from `3V3(OUT)` to GP26 and a 10 kΩ resistor from GP26 to ground. The LDR is the upper resistor of a divider. Assume illustrative LDR values (a real part's data sheet will differ) of 1 kΩ in bright light and 100 kΩ in the dark. Predict the pin voltage and the reading in each case.

**Step 1: Bright light.** \( V = 3.3 \times 10000 / (1000 + 10000) = 3.00\ \text{V} \), which is a reading of about \( 3.00 / 3.3 \times 65535 \approx 59577 \).

**Step 2: Darkness.** \( V = 3.3 \times 10000 / (100000 + 10000) = 0.30\ \text{V} \), which is a reading of about \( 0.30 / 3.3 \times 65535 \approx 5958 \).

**Step 3: Check the direction.** More light gives a lower resistance, a higher pin voltage, and a bigger number. If your program shows the opposite, either the LDR and fixed resistor are swapped or the code reverses the scale. Both pin voltages stay between 0 V and 3.3 V, so the divider also respects the Pico limits.

Notice that the output is not a straight line in resistance. Doubling the resistance does not halve the voltage, so turning counts into light needs more than a single multiplication. For a sensor whose output *is* a straight line, the relationship has a name.

### Transducer Equation

A **transducer equation** is the formula that relates a sensor's electrical output to the physical quantity it measures. The simplest and most common form is a straight line.

#### Linear Transducer Equation

\[ V = k\,x + b \qquad\Longrightarrow\qquad x = \frac{V - b}{k} \]

where:

- \( V \) is the sensor's output voltage, in volts (V)
- \( x \) is the physical quantity, such as temperature in °C
- \( k \) is the slope, in volts per unit of the quantity, such as V/°C
- \( b \) is the offset, the output voltage when the quantity is zero, in volts (V)

The first form predicts what the sensor outputs. The second is the one your program uses, because the program starts with a voltage and wants the quantity. The constants \( k \) and \( b \) come from the data sheet at first, and later from calibration against a trusted reference, which Chapter 13 teaches. The equation is valid only inside the range the data sheet gives. Outside it, the sensor saturates or leaves the straight-line region, and Chapter 9's lesson applies: a model has a range of validity.

**Worked example.** An illustrative analog temperature sensor outputs 0.500 V at 0 °C and rises 10.0 mV per °C. Those numbers are made up for this example, and a real part has its own data-sheet values. The ADC reads 15000 counts. What is the temperature?

**Step 1: Counts to volts.** \( V = 15000/65535 \times 3.3 = 0.755\ \text{V} \), using the ADC conversion from Chapter 10.

**Step 2: Apply the inverted equation.** With \( b = 0.500\ \text{V} \) and \( k = 0.010\ \text{V/°C} \), \( x = (0.755 - 0.500) / 0.010 = 25.5\ \text{°C} \).

**Step 3: Check the units and the sense.** The volts cancel, which leaves °C. A reading near 25 °C at a desk is believable, and room temperature is the quickest sanity test.

The function below does the same calculation. It converts counts to volts, then volts to degrees Celsius, and is tested on three readings. It runs in Thonny on a computer or on a Pico, because it uses only arithmetic.

```python
def counts_to_celsius(raw_counts):
    voltage_v = raw_counts / 65535 * 3.3
    return (voltage_v - 0.5) / 0.010

for raw_counts in (12000, 15000, 20000):
    print(raw_counts, round(counts_to_celsius(raw_counts), 1), "C")
```

Predict the three lines before you run them: `12000 10.4 C`, `15000 25.5 C`, and `20000 50.7 C`. If an assistant writes this function for a real sensor, check three things: the constants against the data sheet, the 3.3 V and 65535 against your board, and two known temperatures such as ice water and room air against a trusted thermometer.

!!! mascot-thinking "A Transducer Equation Is a Dictionary"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The sensor speaks in volts and your program wants degrees, so the equation translates one into the other. A dictionary with one wrong entry gives fluent, confident, wrong sentences, and a wrong constant does the same to your data. Checking two known points tests the dictionary.

## Building and Measuring

### Breadboard

A **breadboard** is a reusable plastic board with a grid of holes and spring-metal clips underneath, so you can build a circuit by pushing component legs and jumper wires into holes, with no soldering. What makes it work is which holes are connected inside. Two patterns cover the whole board.

- **Terminal strips.** In the numbered rows, the five holes labeled a to e in one row are joined, and the five holes f to j in the same row are joined. The gap between e and f keeps the two halves apart.
- **Power rails.** The long lines of holes along the edges, marked + and −, are joined along their whole length. On some full-size boards a rail is split in the middle, so check the markings or test it with a meter.

**Jumper wires** are short insulated wires with stiff ends that link one strip to another or to a Pico pin. The rule to remember is that parts connect by sharing a strip, not by sitting next to each other. Two legs in the same strip are the same wire. Two legs in neighboring strips are not connected at all. A typical half-size board has 30 rows, so \( 30 \times 2 \times 5 = 300 \) terminal holes, plus four rails of 25 holes, which makes 400 tie points in total. Boards vary, so count yours.

A Pico with header pins pushed in across the center gap puts its two pin rows on opposite sides of the gap, so each pin gets its own strip with about four free holes beside it. Breadboard contacts are made for signals and small currents, and they loosen with use, so give servo and motor supplies their own wiring.

The companion book describes the board in [The Breadboard](https://dmccreary.github.io/learning-micropython/chapters/05-electronics-fundamentals/#the-breadboard-your-prototyping-platform) and has a [Breadboard MicroSim](https://dmccreary.github.io/learning-micropython/sims/breadboard/) to try.

**Worked example.** Trace the Chapter 10 LED circuit, wired with the board unplugged. GP15 (pin 20) goes by a jumper to row 5, hole a. A 330 Ω resistor has one leg in row 5, hole c, and the other leg in row 9, hole c. The LED's anode (long leg) is in row 9, hole e, and its cathode (short leg) is in row 12, hole e. A jumper from row 12, hole a goes to the − rail, which is wired to GND (pin 18).

**Step 1: Follow the strips.** Row 5, holes a and c, share a strip, so GP15 reaches the resistor. Its far leg in row 9, hole c, shares a strip with the LED anode in row 9, hole e. The cathode in row 12, hole e, shares a strip with row 12, hole a, which leads to ground.

**Step 2: Predict.** The loop is complete, so the LED lights when GP15 is HIGH, with about \( 1.3\ \text{V} / 330\ \Omega \approx 3.9\ \text{mA} \).

**Step 3: Predict a one-hole mistake.** If the LED anode were in row 9, hole g, it would sit across the gap from the resistor's leg. The loop is open, so the LED stays dark. No part is harmed, and a continuity test between the two legs stays silent.

The next MicroSim gives you seven variations to trace, including one that is a short circuit and one that is unsafe even though it lights.

#### Diagram: Breadboard Connection Tracer

<iframe src="../../sims/breadboard-connection-tracer/main.html" width="100%" height="652px" scrolling="no"></iframe>

[Run Breadboard Connection Tracer Fullscreen](../../sims/breadboard-connection-tracer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Breadboard Connection Tracer</summary>
Type: microsim
**sim-id:** breadboard-connection-tracer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish seven breadboard builds as lighting with a current limit, staying dark from an open circuit, forming a short circuit, or lighting without a current limit, by tracing which holes share a strip, in 6 of 7 builds.

**Prerequisites:** breadboard, terminal strip, power rail, gap, jumper wire, resistor, LED anode and cathode, current limiting resistor, short circuit, open circuit (a loop with a break, so no current flows), all defined in the chapter above this block.

**Evidence of Mastery:** For each of the 7 builds the learner chooses one of four outcomes before any connection highlight is available. A choice is correct when it matches the answer column in the Content table. Mastery is 6 of 7 correct on the first attempt. Highlighting the holes that share a strip is available only after the first answer, and it counts as exploration.

**Misconceptions:** (1) Holes in the same numbered row on both sides of the gap are connected. (2) Two legs in neighboring rows touch each other. (3) A lit LED means the build is safe. (4) A reversed LED is damaged by 3.3 V. (5) A resistor works wherever it sits in the loop, even with both legs in one strip.

**Instructional Rationale:** An Analyze objective asks the learner to separate a structure into its working parts, so the learner must trace the path through strips, jumpers, and parts and reach a distinction. Delaying the highlight until after the first answer forces the tracing to happen in the learner's head, and the highlight then confirms or corrects it.

**Content:**

The board has numbered rows. Each row has holes a to e on one side and f to j on the other side of a gap, and two power rails marked + and −. The − rail is wired to a Pico GND pin (pin 18), and the + rail is not used in these builds. In every build, GP15 (pin 20) is set HIGH (3.3 V) and is connected by a jumper to row 5, hole a. The LED is a red LED, and the resistor is 330 Ω.

The base build is build 1. Builds 2 to 7 change one thing in build 1. Build 1 has the following placements:

| Part | Placement in build 1 |
|---|---|
| Jumper from GP15 | Row 5, hole a |
| 330 Ω resistor | One leg in row 5, hole c, and the other leg in row 9, hole c |
| LED | Anode in row 9, hole e, and cathode in row 12, hole e |
| Ground jumper | Row 12, hole a to the − rail |

The four outcomes the learner can choose are: Lights with a current limit; Dark, open circuit; Short circuit; Lights with no current limit.

The 7 builds, in fixed order:

| # | What is different from build 1 | Correct outcome | Why (shown as feedback) |
|---|---|---|---|
| 1 | Nothing | Lights with a current limit | The loop GP15, row 5, resistor, row 9, LED, row 12, ground is complete, and the resistor limits the current to about 3.9 mA. |
| 2 | The LED anode is in row 9, hole g | Dark, open circuit | Hole g is on the f to j side of the gap, which is not connected to the resistor leg in hole c. |
| 3 | Both resistor legs are in row 5, holes c and d | Dark, open circuit | Both legs share one strip, so nothing connects GP15 to the LED in row 9. |
| 4 | An extra jumper joins row 5, hole b to row 12, hole b | Short circuit | The jumper connects GP15 directly to the ground path and bypasses the resistor and the LED. |
| 5 | The LED is turned around, with its cathode in row 9 and its anode in row 12 | Dark, open circuit | An LED conducts in one direction, so a reversed LED blocks the current, and 3.3 V is normally harmless to it (check the LED data sheet). |
| 6 | The resistor is removed and the LED anode moves to row 5, hole e | Lights with no current limit | Nothing but the pin limits the current, so the LED may light but the pin and the LED are at risk. |
| 7 | The ground jumper is in row 13, hole a, not row 12 | Dark, open circuit | Row 13 is a different strip from the LED cathode in row 12, so the loop is open. |

**Provenance:** The builds are written for this sim from the Chapter 10 LED circuit and the chapter's Breadboard section. The 3.9 mA value is computed in the chapter as 1.3 V / 330 Ω with a typical 2.0 V red LED drop.

**Rules:** Holes a to e of one row are one connection, and holes f to j of the same row are another. Rails are connected along their whole length. A jumper or a component leg connects the two strips it touches. A loop conducts only if a chain of strips and parts joins GP15 to ground. An outcome is "Short circuit" when a chain of strips and wires, with no resistor and no LED, joins GP15 to ground. An outcome is "Lights with no current limit" when the LED is in the loop and no resistor is. A reversed LED blocks current. A build is "Dark, open circuit" when no complete chain exists.

**Learner Activity:**

1. The learner sees build 1 with the placements drawn and the question "What happens when GP15 goes HIGH?", and chooses one of the four outcomes.
2. The learner presses Check. The sim shows whether the choice is correct and the Why sentence. The learner can then click any hole to highlight every hole in its strip, and the connected path is traced.
3. The learner presses Next to move through builds 2 to 7.
4. After build 7, the learner can place parts and jumpers freely on the board and see which strips are joined and which outcome the sim computes.

**Feedback:** Seven builds, fixed order, two attempts each. Correct: "Correct: <outcome>. <Why>". Incorrect on the first attempt: "Not quite. Try again. Hint: find which strips each leg is in, and ask whether a chain joins GP15 to ground." After the second wrong attempt the correct outcome and the Why sentence are shown, and the build counts as missed. A running count "Correct: n of 7" is shown, counting first-attempt correct choices only. The summary says "Mastery reached" when the count is 6 or more, and otherwise says "Re-read the Breadboard section and try again".

**Starting State:** Build 1 drawn on the board with no strips highlighted and the four outcomes available.

**Chapter Anchors:** The chapter's worked example: the placements of build 1, the 3.9 mA current, and the one-hole mistake of the LED anode in row 9, hole g, which gives a dark LED. The chapter states that holes a to e of a row are joined, that holes f to j are joined, that the gap separates them, and that rails are joined along their length.
</details>

### Digital Multimeter

A **digital multimeter** is a handheld instrument that measures voltage, resistance, continuity, and current and shows the result as digits. It is the tool that turns your predictions into data. The companion book's [multimeter section](https://dmccreary.github.io/learning-micropython/chapters/05-electronics-fundamentals/#the-multimeter-your-best-debugging-tool) gives the basic steps, and these four are the ones this chapter uses.

- **DC voltage.** Set the dial to DC volts, and touch the two probes to the two points whose difference you want, with the circuit powered. The meter sits *across* the part, in parallel.
- **Resistance.** Set the dial to ohms and measure with the circuit *unpowered*, ideally with the part out of the circuit, because other parts can change the reading.
- **Continuity.** The meter beeps when two points are joined by a path of very low resistance. Use it with the power off to find shorts and to check that a jumper connects what you think it does.
- **Current.** The meter becomes part of the loop, so you open the circuit and put the meter in series, using the meter's separate current jack.

!!! mascot-warning "Current Mode Is a Wire"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    In current mode the meter is almost a wire, so touching it across a supply is a short circuit that can blow the meter's fuse. After any current measurement, put the red lead back in the voltage jack and the dial back on volts before you measure anything else.

Meters differ in jacks and ranges, so read your meter's manual before the first measurement.

## Safety Checks

### Electrical Safety Check

An **electrical safety check** is a fixed list of checks you run, in the same order every time, before you power a circuit for the first time in a session. A list helps because dangerous mistakes are easy to make when you are excited. Paper checks and power-off checks come first because they cannot hurt anything, and the first power-up comes last.

| # | Check | How | A pass looks like |
|---|---|---|---|
| 1 | Name the board and the arm | Write the board (original Pico or Pico 2 W) and, for a full arm, which kit | The name is in your notes |
| 2 | Labels and ratings | Read the supply, board, and part labels | Every voltage matches the part's rating |
| 3 | Signal voltages | List every wire going to a pin | Nothing above 3.3 V |
| 4 | Currents | Calculate with Ohm's law for every LED and load | Every LED path has a resistor and 5 mA or less from a pin |
| 5 | Power ratings | Calculate \( P = I^2 R \) for every resistor | Every part is well below its rating |
| 6 | Wiring on the board | Trace the strips, as in the Breadboard section | Every part is where the plan says |
| 7 | Power off, meter on | Continuity between supply and ground | No beep, so no short |
| 8 | Separate supplies | Check servo and motor wiring | A separate supply with a shared ground |
| 9 | First power-up | Hand near the switch or the USB plug, watch and smell, then measure | Voltages match your predictions |

**Worked example.** Run the checklist on a bench build with two circuits on one Pico 2 W breadboard: the LED on GP15 from the Breadboard section, and an HC-SR04 echo wired through a 2.2 kΩ and 3.3 kΩ divider to GP3 (pin 5).

**Checks 1 to 3.** The board is a Pico 2 W, powered from USB at about 5 V. The only signal wire above 3.3 V is the echo line, which the divider brings to \( 5 \times 3.3/5.5 = 3.00\ \text{V} \).

**Checks 4 and 5.** The LED current is \( 1.3 / 330 = 3.9\ \text{mA} \), under the 5 mA rule, and the LED resistor dissipates \( 1.3\ \text{V} \times 0.00394\ \text{A} = 5.1\ \text{mW} \). The divider current is \( 5 / 5500 = 0.91\ \text{mA} \), so its resistors dissipate about 1.8 mW and 2.7 mW. All of these are far below a 250 mW rating.

**Checks 6 to 8.** Trace each strip against the plan. With the USB cable unplugged, test continuity between the + and − rails, and expect silence. No servo is on this build, so check 8 is written down as "not applicable" and not skipped.

**Check 9.** Plug in and measure. You predicted 1.3 V across the resistor and 2.0 V across the LED when GP15 is HIGH, and 3.00 V at the echo pin when the sensor's echo is HIGH. A reading far from a prediction is a defect to find, and a reading near it is a result you can trust.

**Full arms.** The lab's two shared full desktop arms, one of each kit, are for demonstrations, comparison with your predictions, and team projects, and you never rewire them. Five steps come before any command that moves either one.

1. **Name the arm.** Write and say which one you are using: the Feetech SO-ARM101 kit (the robot arm book's kit) or the Hiwonder SO-ARM101 kit. Every step that follows applies to that arm only.
2. **Check the supply label before every first power-up.** Read the voltage on the supply, the controller board, and the servos, and confirm all three agree. The robot arm book gives a 5 V supply for the Feetech kit's leader arm and 12 V adapters for the Hiwonder kit, whose servos are rated 9 V to 12.6 V. The labels on the actual equipment are the authority, not this chapter.
3. **Never mix the supplies.** A 12 V adapter on the Feetech kit can destroy its servos, and a 5 V supply on the Hiwonder servos is below their minimum. Keep each kit's supply with that kit.
4. **Check the emergency stop.** Test it and keep your hand within reach of it, as the robot arm book's [Emergency stop](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#emergency-stop) section describes, and Chapter 16 develops.
5. **Complete the sign-up procedure** for that arm. Only after steps 1 to 5 do you power the arm and run the first small, slow move.

The robot arm book's [Safe power-up sequence](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#safe-power-up-sequence) puts these steps in a longer list with a practice MicroSim, and its Hiwonder appendix explains [why the supply difference can destroy a servo](https://dmccreary.github.io/robot-arm/appendices/hiwonder/#power-the-difference-that-can-destroy-a-servo). Read both before your first arm session. On the two-joint Pico arm, the Chapter 10 rule applies: servos get a separate supply that matches their label, with its ground joined to a Pico GND pin.

!!! mascot-warning "A Plug That Fits Is Not a Supply That Matches"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Adapters for the two kits can slide onto each other's sockets and even make contact, so a connector that fits proves nothing about voltage. Read the label every time, and if two labels disagree, stop and ask the instructor before anything is plugged in.

### AI Wiring Advice Check

An **AI wiring advice check** is the electrical safety check applied to a wiring plan written by an assistant. Treat the plan as a claim, and run the same nine checks on it. Two habits make it possible. Name the board in your prompt, because pin numbers and rules differ between boards. And ask the assistant to list every resistor value and every voltage, so each wire becomes a number you can test.

**Worked example.** You ask: "I am using a Raspberry Pi Pico 2 W running MicroPython. Show me how to wire a red LED to GP15 and an HC-SR04 echo wire. List every resistor value and every voltage." The reply below is an example written for this book in the style assistants use. It is not a recording of any product.

> Connect the LED's long leg to GP15 and its short leg to GND, since 3.3 V is too low to hurt an LED. Power the HC-SR04 from VBUS (pin 40) and connect its Echo pin directly to GP3 (pin 5). Join the sensor's GND to Pico GND (pin 3).

Run the checks. The ground join is correct. The LED path has no resistor, and the claim that 3.3 V cannot hurt an LED is false, because nothing limits the current; the fix is 330 Ω in series (3.9 mA). The sensor runs from 5 V, so its Echo wire is a 5 V signal on a pin that allows 3.3 V; the fix is 2.2 kΩ from Echo to GP3 and 3.3 kΩ from GP3 to GND (3.00 V). Send the two faults back, ask for a corrected plan with every value listed, and check that plan the same way.

#### Diagram: AI Circuit Advice Auditor

<iframe src="../../sims/ai-circuit-advice-auditor/main.html" width="100%" height="592px" scrolling="no"></iframe>

[Run AI Circuit Advice Auditor Fullscreen](../../sims/ai-circuit-advice-auditor/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>AI Circuit Advice Auditor</summary>
Type: microsim
**sim-id:** ai-circuit-advice-auditor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge ten statements from an assistant's wiring and circuit advice as accept or reject, and name the fault in each rejected statement, using Ohm's law, power, and the Pico voltage limits, in 8 of 10 statements.

**Prerequisites:** Ohm's law, electrical power, LED current limiting resistor and the 5 mA course rule, voltage divider, Pico voltage limits, short circuit, electrical safety check, the separate-supply rule for servos with a shared ground, and the rule against mixing the two kits' supplies (all defined in the chapter above this block).

**Evidence of Mastery:** For each of the 10 statements the learner commits an Accept or Reject choice, and for a Reject the learner also picks the fault from five labeled faults. A statement is correct when both parts match the Content table, and an Accept is correct without a fault choice. Mastery is 8 of 10 correct on the first attempt. Opening a calculator panel is allowed and is exploration, not evidence.

**Misconceptions:** (1) An assistant's statement is right because it is stated with numbers. (2) 3.3 V is too low to harm an LED, so no resistor is needed. (3) A connector that fits is a supply that matches. (4) A power rating can be ignored if the circuit works for a while. (5) A wrong power of ten in an Ohm's law answer is a rounding issue.

**Instructional Rationale:** An Evaluate objective needs a judgment against criteria, so each statement is judged against stated rules and then justified by naming the fault. Mixing correct and incorrect statements prevents "reject everything" from earning a high score.

**Content:**

The five faults the learner can name for a rejected statement are: A, Current too high; B, Voltage too high for a pin; C, Wrong, mixed, or missing supply; D, Power rating exceeded; E, Arithmetic error. The course rules used for judging are: a Pico pin supplies 5 mA or less, no signal above 3.3 V on a pin, a separate supply with a shared ground for servos and motors, no mixing of the supplies of the two arm kits, and every part below its power rating. A typical resistor rating is 1/4 W (0.25 W).

The 10 statements, in fixed order:

| # | Statement shown as written by an assistant | Correct answer | Fault | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | "On a Raspberry Pi Pico 2 W, put a 100 Ω resistor in series with a red LED (about 2.0 V drop) on GP15. The current is about 13 mA, which any pin can supply." | Reject | A | 1.3 V / 100 Ω = 13 mA, above the 5 mA course rule, and not every pin should supply it. Use 270 Ω or 330 Ω. |
| 2 | "Put a 1 kΩ resistor in series with a red LED (about 2.0 V drop) on GP15. The current is about 1.3 mA, so the LED is safe but dimmer than with 330 Ω." | Accept | none | 1.3 V / 1 kΩ = 1.3 mA, under 5 mA, and a smaller current means a dimmer LED. |
| 3 | "Power the HC-SR04 from VBUS and connect its Echo wire straight to GP3." | Reject | B | The echo signal is about 5 V, above the 3.3 V limit for a pin. |
| 4 | "Put a 2.2 kΩ resistor from Echo to GP3 and a 3.3 kΩ resistor from GP3 to GND. The pin sees about 3.0 V." | Accept | none | 5 V × 3.3/5.5 = 3.00 V, inside the limit. |
| 5 | "Power the servo from the 3V3(OUT) pin so you do not need a second supply." | Reject | C | A servo needs its own supply that matches its label, with a shared ground. The pin supplies only a small current. |
| 6 | "A 330 Ω resistor across a 12 V supply dissipates 0.44 W, so a 1/4 W resistor is fine." | Reject | D | 12² / 330 = 0.44 W, which is above 0.25 W, so the resistor is overloaded. The statement's own number contradicts its conclusion. |
| 7 | "A 5 V supply across a 220 Ω resistor draws 2.27 mA." | Reject | E | 5 V / 220 Ω = 22.7 mA. The statement is off by a factor of 10. |
| 8 | "The Hiwonder kit's 12 V adapter fits the Feetech kit's controller socket, so use it if the other supply is missing." | Reject | C | Never mix the two kits' supplies. A plug that fits does not mean the voltage matches. |
| 9 | "Run the servo from its own supply that matches its label. Join that supply's ground to Pico GND (pin 38), and send the signal on GP16 (pin 21)." | Accept | none | A separate matching supply with a shared ground is the course rule. |
| 10 | "Before power-up, set the meter to continuity and touch the + and − rails. A steady beep means a short, so fix it first." | Accept | none | A continuity test with the power off is the course check for a short. |

**Provenance:** The statements are written for this sim and are examples of assistant-style advice, not recordings of any product. The numbers are computed from Ohm's law and \( P = V^2/R \). The rules come from the chapter sections LED Current Limiting Resistor, Pico Voltage Limits, Voltage Divider, Short Circuit, and Electrical Safety Check, and from the CONTENT-GENERATION-GUIDE.md course rules for supplies.

**Rules:** A statement is Accept when it breaks none of the course rules and its arithmetic is correct. A statement is Reject when it breaks a rule or contains arithmetic that does not match the given numbers. Each Reject has exactly one correct fault label from the Content table. The score counts first commitments only.

**Learner Activity:**

1. The learner reads statement 1 and chooses Accept or Reject. For a Reject, the learner also chooses a fault from the five labels.
2. The learner presses Check. The sim shows whether the choice is correct and the Why sentence, along with the calculation where one applies.
3. The learner presses Next and repeats for statements 2 to 10.
4. After statement 10, the sim lists the statements the learner got wrong with their Why sentences, and the learner can replay them.

**Feedback:** Ten statements, fixed order, one attempt each for the score and a second look allowed in the replay. Correct: "Correct: <answer>. <Why>". Incorrect: "Not quite. <Why>", which names the misconception behind the likely wrong choice. The score "Correct: n of 10" is shown at the end. The summary says "Mastery reached" when the count is 8 or more, and otherwise says "Re-read the sections on the electrical safety check and try again".

**Starting State:** Statement 1 with the Accept and Reject choices and the five fault labels visible, and the question "Would you power this?"

**Chapter Anchors:** The chapter's worked examples: 13 mA for 100 Ω and 3.9 mA for 330 Ω with a typical 2.0 V red LED; the 5 mA course rule; the divider 2.2 kΩ over 3.3 kΩ giving 3.00 V; the rule against mixing the Feetech and Hiwonder supplies; the 1/4 W rating; and the continuity check for shorts.
</details>

### Environmental Cost of AI

The **environmental cost of AI** is the electricity, cooling water, and manufacturing resources used to train and run AI models, mostly in data centers. Published estimates vary a great deal with the model, the hardware, and how the author counted, so treat any figure as a claim and ask: does it measure one response or training a model, over what boundary (chips only, or cooling and buildings too), and who published it?

Power gives you a way to put a figure in perspective. Energy is power times time, so 10 W for 9 hours is \( 10 \times 9 = 90\ \text{Wh} \). Suppose, *hypothetically*, that a source says one response uses 0.3 Wh. Then 300 responses use \( 0.3 \times 300 = 90\ \text{Wh} \), which is the same energy as a 10 W lamp running for nine hours. That figure is invented to show the arithmetic and is not a measured value.

The practical lesson fits this book's habits. Frame your problem well (Chapters 3 and 4), so one good prompt replaces five poor ones. And do the arithmetic by hand when it is a one-line calculation. Ohm's law takes ten seconds and uses no data center.

!!! mascot-celebration "You Can Predict a Circuit and Audit Wiring Advice"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now predict the voltages, currents, and powers in a simple circuit with Ohm's law, size an LED resistor, build a divider that keeps a signal under 3.3 V, and trace a breadboard by its strips. Better still, you can run the safety check on any wiring plan, including an assistant's, before a single wire gets power.

## Key Takeaways

- A voltage is always between two points, so name the zero point (ground) before you quote a voltage at a point.
- Current is charge per second, measured in amperes, and it flows only around a complete loop. In a single loop, every part carries the same current.
- Resistance is measured in ohms. Series resistances add, parallel resistances combine to less than the smallest, and real resistors vary by their tolerance.
- Ohm's law is \( V = IR \), and power is \( P = VI = I^2R = V^2/R \). Volts over kilohms gives milliamps. Check the power rating of every resistor.
- A short circuit is a very low resistance path across a supply. Test for one with the meter's continuity setting before power, and fuse high-current supplies.
- Size an LED resistor with \( R = (V_\text{supply} - V_F)/I_\text{target} \) and round up. This course keeps a Pico pin to 5 mA or less, and 330 Ω is a safe default for a red LED.
- Only 0 V to 3.3 V signals go on a Pico pin. Check each board's data sheet for its exact limits.
- A voltage divider gives \( V_\text{out} = V_\text{in} R_2/(R_1+R_2) \). Check the worst case with resistor tolerances, and a pair such as 2.2 kΩ over 3.3 kΩ brings 5 V to 3.00 V.
- A sensor turns a physical quantity into an electrical signal, and a transducer equation turns the signal back into the quantity. Check its constants against the data sheet and two known points.
- On a breadboard, holes a to e of a row are joined, holes f to j are joined, and the gap separates them. Trace the strips before you power anything.
- A multimeter measures voltage across a part, resistance with the power off, continuity for shorts, and current in series. Never leave it in current mode.
- Run the electrical safety check before every first power-up. On a full arm, name which arm, read the supply label, never mix the Feetech 5 V and Hiwonder 12 V supplies, and check the emergency stop and sign up before any motion.
- An assistant's wiring plan is a claim. Name the board, ask for every resistor value and voltage, and run the same checks.
- AI has an energy cost that varies with how it is measured. Ask what a figure measures, and avoid a prompt when a one-line calculation will do.
