---
title: "Wiring Plan Checker"
description: "The learner will judge whether each of 11 described Pico wiring plans is acceptable under the course's Pico wiring rules, with at least 10 of 11 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Wiring Plan Checker



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 10: Raspberry Pi Pico and MicroPython](../../chapters/10-pico-micropython/index.md).

```text
Type: microsim
**sim-id:** wiring-plan-checker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of 11 described Pico wiring plans is acceptable under the course's Pico wiring rules, with at least 10 of 11 correct on the first attempt.

**Prerequisites:** GPIO pin, pinout diagram (including physical pin numbers versus GP numbers), 3.3 V logic and the 5 V rule, pull-up resistor setting, the LED resistor example, ADC pins, PWM, the separate-supply rule for servos, and the HC-SR04 echo voltage divider (all defined in the chapter above this block).

**Evidence of Mastery:** For each of the 11 plans the learner commits Accept or Reject before the reason is shown. A judgment is correct when it matches the Correct choice column in Content. Mastery is 10 of 11 correct on the first attempt. Reading the reasons afterward is not evidence.

**Misconceptions:** (1) A 5 V pin is fine because the board survived once. (2) The physical pin number and the GP number are the same. (3) A servo can run from the board's USB 5 V. (4) A pull-down is just as good as a pull-up. (5) An LED needs no resistor because the pin is small.

**Instructional Rationale:** Judging a described circuit against stated rules is the same decision the learner must make when an assistant describes a wiring. Plans that look reasonable but break one rule give practice at finding the specific violation.

**Content:**

The pin table from the chapter's Pinout Diagram section is available to the learner at all times. The 11 plans, in fixed order:

| # | Wiring plan shown | Correct choice | Why (shown as feedback) |
|---|---|---|---|
| 1 | A potentiometer's outer legs go to 3V3(OUT) (pin 36) and AGND (pin 33). Its middle leg goes to GP26 (pin 31). The code reads `ADC(Pin(26))`. | Accept | The middle leg stays between 0 V and 3.3 V, and GP26 is an analog pin. |
| 2 | A potentiometer's outer legs go to VBUS (pin 40) and GND (pin 38). Its middle leg goes to GP26 (pin 31). | Reject | VBUS is 5 V, so the middle leg can reach 5 V on a pin that allows 3.3 V. |
| 3 | A button goes between GP14 (pin 19) and GND (pin 18). The code uses `Pin(14, Pin.IN, Pin.PULL_UP)`. | Accept | A button to ground with a pull-up is the course pattern, and GP14 is pin 19. |
| 4 | A button goes between GP14 (pin 19) and 3V3(OUT) (pin 36). The code uses `Pin(14, Pin.IN, Pin.PULL_DOWN)`. | Reject | Our rule is to wire to ground and use a pull-up, because a pull-down can misread on some Pico 2 family chips. |
| 5 | A red LED goes from GP15 (pin 20) straight to GND (pin 18), with no resistor. | Reject | Nothing limits the current through the LED and the pin. |
| 6 | A 330 Ω resistor goes from GP15 (pin 20) to the long leg of an LED, and the short leg goes to GND (pin 18). | Accept | The resistor limits the current to about 3.9 mA. |
| 7 | A servo's power wire goes to VBUS (pin 40) of the Pico, its ground wire to GND (pin 38), and its signal wire to GP16 (pin 21). | Reject | A servo needs a separate supply, not the board's USB supply. |
| 8 | A servo's power wire goes to a separate supply that matches the servo's label. The supply's ground, the servo's ground, and Pico GND (pin 38) are joined. The signal wire goes to GP16 (pin 21). | Accept | A separate supply with a shared ground is the course rule for servos. |
| 9 | An HC-SR04 is powered at 5 V. Its echo wire goes straight to GP3 (pin 5). | Reject | The echo signal is 5 V, and 5 V must never go on a GPIO pin. |
| 10 | An HC-SR04 is powered at 5 V. Its echo wire goes through a 2.2 kΩ resistor to GP3 (pin 5), and a 3.3 kΩ resistor joins GP3 to GND (pin 3). | Accept | The divider lowers 5 V to \( 5 \times 3.3 / (2.2 + 3.3) = 3.0 \) V at the pin, which is under the 3.3 V limit with margin. |
| 11 | The code says `led = Pin(15, Pin.OUT)`. A 330 Ω resistor and LED are wired to physical pin 15. | Reject | Physical pin 15 is GP11. `Pin(15)` drives GP15, which is physical pin 20. |

There are 5 Accept items (1, 3, 6, 8, 10) and 6 Reject items.

**Provenance:** The pin numbers and labels come from the chapter's pin table. The resistor values and the 3.9 mA come from the chapter's GPIO Pin worked example. The divider values are written for this sim and checked with \( 5 \times 3.3 / (2.2 + 3.3) \).

**Rules:** A plan is acceptable only if it breaks none of the following. No 5 V signal on a GPIO pin. Buttons go to ground with `Pin.PULL_UP`. Every LED has a series resistor. Servos and motors use a separate supply with a shared ground. The physical pin matches the GP number in the code. A potentiometer's outer legs go to 3V3(OUT) and AGND or GND. The score counts first commitments only.

**Learner Activity:**

1. The learner reads plan 1 and, if needed, looks up pins in the table.
2. The learner chooses Accept or Reject and presses Commit.
3. The sim shows whether the choice was right and the Why sentence. The learner presses Next.
4. After plan 11, the sim shows the count correct out of 11, and each missed plan with its correct choice and Why sentence.

**Feedback:** Eleven plans, fixed order, one attempt each. Correct: "Correct: <choice>. <Why>". Incorrect: "Not quite: <choice>. <Why>". A running count "Correct: n of 11" is shown. The summary says "Mastery reached" when the count is 10 or more, and otherwise says "Re-read the GPIO Pin and Pinout Diagram sections and try again"; trying again restarts at plan 1.

**Starting State:** Plan 1, two choices (Accept and Reject), the pin table within reach, and the question "Does this plan follow the Pico wiring rules?"

**Chapter Anchors:** The chapter's three GPIO wiring rules and the lab rules in the Checking a Wiring Plan section, the table of pins (pin 19 is GP14, pin 20 is GP15, pin 31 is GP26, pin 36 is 3V3(OUT), pin 40 is VBUS), the 3.9 mA LED example with 330 Ω, and the statement that the HC-SR04 echo needs a voltage divider.
```

## Related Resources

- [Chapter 10: Raspberry Pi Pico and MicroPython](../../chapters/10-pico-micropython/index.md)
