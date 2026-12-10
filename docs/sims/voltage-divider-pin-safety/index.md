---
title: "Voltage Divider Pin Safety"
description: "The learner will calculate the output voltage of a loaded or unloaded voltage divider and choose a resistor pair that keeps a signal within the safe window for a Pico pin, to within the stated tolerances, in 6 of 7 challenges."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Voltage Divider Pin Safety



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 11: Electricity and Circuit Safety](../../chapters/11-electricity-circuit-safety/index.md).

```text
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
```

## Related Resources

- [Chapter 11: Electricity and Circuit Safety](../../chapters/11-electricity-circuit-safety/index.md)
