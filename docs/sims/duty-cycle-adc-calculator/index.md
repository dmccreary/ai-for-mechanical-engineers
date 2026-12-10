---
title: "Duty Cycle and ADC Calculator"
description: "The learner will calculate the `duty_u16` value for a stated duty cycle and the voltage for a stated ADC reading, to within the stated tolerances, in 6 of 7 challenges."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Duty Cycle and ADC Calculator



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 10: Raspberry Pi Pico and MicroPython](../../chapters/10-pico-micropython/index.md).

```text
Type: microsim
**sim-id:** duty-cycle-adc-calculator<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the `duty_u16` value for a stated duty cycle and the voltage for a stated ADC reading, to within the stated tolerances, in 6 of 7 challenges.

**Prerequisites:** pulse width modulation, frequency, duty cycle, `duty_u16`, analog-to-digital converter, `read_u16`, ADC reading conversion, nominal full-scale voltage of 3.3 V (all defined in the chapter above this block).

**Evidence of Mastery:** For each of the 7 challenges the learner types a calculated number before the sim shows the model value. An answer is correct when it is within the tolerance stated in the Content table. Mastery is 6 of 7 correct. Exploring with the controls afterward is not evidence.

**Misconceptions:** (1) The pin outputs the average voltage rather than switching between 0 V and 3.3 V. (2) The ADC reading is a voltage already. (3) A duty cycle of 50 percent means `duty_u16` of 50. (4) The scale for `duty_u16` and `read_u16` goes to 65536 or 100.

**Instructional Rationale:** Apply-level calculation needs practice with a check, so the learner commits a number before the model value appears. Showing the waveform and the average voltage next to the number ties the formula to what the pin does.

**Content:**

Formulas shown in the sim: \( \text{duty\_u16} = \text{round}(d \times 65535) \), average voltage \( = d \times 3.3 \) V, and \( V = (\text{raw} / 65535) \times 3.3 \) V.

The 7 challenges, in fixed order:

| # | Question | Model answer | Tolerance | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | What `duty_u16` gives a duty cycle of 25 percent? | 16384 | plus or minus 1 | 0.25 × 65535 = 16383.75, which rounds to 16384. |
| 2 | What `duty_u16` gives a duty cycle of 80 percent? | 52428 | plus or minus 1 | 0.80 × 65535 = 52428. |
| 3 | What `duty_u16` gives a duty cycle of 10 percent? | 6554 | plus or minus 1 | 0.10 × 65535 = 6553.5, which rounds to 6554 (6553 is also accepted). |
| 4 | A reading of `read_u16()` is 16384. What is the pin voltage in volts? | 0.825 V | plus or minus 0.01 V | 16384 / 65535 × 3.3 V = 0.825 V. |
| 5 | A reading of `read_u16()` is 40000. What is the pin voltage in volts? | 2.01 V | plus or minus 0.01 V | 40000 / 65535 × 3.3 V = 2.014 V. |
| 6 | A reading of `read_u16()` is 8000. What is the pin voltage in volts? | 0.40 V | plus or minus 0.01 V | 8000 / 65535 × 3.3 V = 0.403 V. |
| 7 | A servo signal at 50 Hz has a 1.5 ms pulse. What `duty_u16` should the PWM object use? | 4915 | plus or minus 1 | The period is 20 ms, so the duty fraction is 1.5 / 20 = 0.075, and 0.075 × 65535 = 4915.1. |

After each of challenges 1 to 3 and 7, the sim shows the waveform for the model duty fraction and the average voltage \( d \times 3.3 \) V: 0.825 V, 2.64 V, 0.33 V, and 0.2475 V.

Exploration controls, unlocked after challenge 7:

| Control | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Duty cycle | 0 | 100 | 5 | 50 | percent |
| ADC raw reading | 0 | 65535 | 1 | 32768 | counts |

**Provenance:** All formulas and the 65535 and 3.3 V values come from the chapter sections Pulse Width Modulation and ADC Reading Conversion. The challenge values are written for this sim and computed from the Rules. The servo values (50 Hz, 1.5 ms) come from the chapter's PWM worked example and are labeled "typical, check the servo's data sheet".

**Rules:** \( \text{duty\_u16} = \text{round}(d \times 65535) \), where d is a fraction from 0 to 1. Average voltage = d × 3.3 V. The voltage from a reading is raw / 65535 × 3.3 V. Round half up in the model answers. At d = 0 the output is always LOW and at d = 1 it is always HIGH. The waveform shown uses a frequency of 1000 Hz for challenges 1 to 3, and 50 Hz for challenge 7.

**Learner Activity:**

1. The learner reads challenge 1 and types a number.
2. The learner presses Check. The sim shows whether the answer is within tolerance, the model value with the worked calculation, and the waveform for challenges 1 to 3 and 7.
3. The learner presses Next and repeats for challenges 2 to 7.
4. After challenge 7, the exploration controls unlock. The learner changes the duty cycle and sees the waveform, the `duty_u16` value, and the average voltage update, and changes the raw reading and sees the voltage update.

**Feedback:** Seven challenges, fixed order, two attempts each. Correct: "Correct: <model answer>. <Why>". Incorrect on the first attempt: "Not quite. Try again. Hint: <the formula for this challenge>". After the second wrong attempt the model answer and the Why sentence are shown, and the challenge counts as missed. A challenge counts as correct if either attempt is within tolerance. A running count "Correct: n of 7" is shown. The summary says "Mastery reached" when the count is 6 or more, and otherwise says "Re-read the ADC Reading Conversion and Pulse Width Modulation sections and try again".

**Starting State:** Challenge 1 with an empty answer box, the formula for `duty_u16` visible, and the question "What number do you give `duty_u16`?"

**Chapter Anchors:** The chapter's worked example: 25 percent gives 16384 and an average of 0.825 V; 10 percent gives 6554; 50 percent gives 32768; the servo example gives 1.5 / 20 = 0.075 and about 4915. The ADC table gives 16384 counts as 0.825 V and 32768 counts as 1.65 V.
```

## Related Resources

- [Chapter 10: Raspberry Pi Pico and MicroPython](../../chapters/10-pico-micropython/index.md)
