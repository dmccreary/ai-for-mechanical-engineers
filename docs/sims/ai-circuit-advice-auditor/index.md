---
title: "AI Circuit Advice Auditor"
description: "The learner will judge ten statements from an assistant's wiring and circuit advice as accept or reject, and name the fault in each rejected statement, using Ohm's law, power, and the Pico voltage limits, in 8 of 10 statements."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# AI Circuit Advice Auditor



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 11: Electricity and Circuit Safety](../../chapters/11-electricity-circuit-safety/index.md).

```text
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
```

## Related Resources

- [Chapter 11: Electricity and Circuit Safety](../../chapters/11-electricity-circuit-safety/index.md)
