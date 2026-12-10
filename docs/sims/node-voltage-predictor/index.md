---
title: "Node Voltage Predictor"
description: "The learner will calculate the voltage at a marked point, across a resistor, or the current in a series resistor circuit from a 3.3 V supply, to within the stated tolerances, in 6 of 8 challenges."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Node Voltage Predictor



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 11: Electricity and Circuit Safety](../../chapters/11-electricity-circuit-safety/index.md).

```text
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
```

## Related Resources

- [Chapter 11: Electricity and Circuit Safety](../../chapters/11-electricity-circuit-safety/index.md)
