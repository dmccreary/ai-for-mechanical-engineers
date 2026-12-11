---
title: "Wiring Plan Checker"
description: "Judge eleven described Raspberry Pi Pico wiring plans as acceptable or not under the course's wiring rules, with the Pico pin table beside each plan."
image: /sims/wiring-plan-checker/wiring-plan-checker.png
og:image: /sims/wiring-plan-checker/wiring-plan-checker.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Wiring Plan Checker

<iframe src="main.html" width="100%" height="502px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/wiring-plan-checker/main.html" width="100%" height="502px" scrolling="no"></iframe>
```

## Description

Eleven wiring plans for a Raspberry Pi Pico or Pico 2 W are described in words, one at a time, the way an assistant or a lab partner might describe them. For each one you decide whether it follows the course's Pico wiring rules:

- No 5 V signal on a GPIO pin.
- Buttons go to ground with `Pin.PULL_UP`.
- Every LED has a series resistor.
- Servos and motors use a separate supply with a shared ground.
- The physical pin matches the GP number in the code.
- A potentiometer's outer legs go to 3V3(OUT) and AGND or GND.

The plans cover a potentiometer on the analog pin GP26, a button, an LED with and without its 330 Ω resistor, a servo, an HC-SR04 echo line with and without a voltage divider, and a plan that confuses physical pin 15 with GP15. Several look reasonable and break exactly one rule. The key has 5 Accept plans and 6 Reject plans.

The Pico pin table, laid out as the board is with the USB connector at the top, is always beside the plan on a wide screen, and behind the **Pin table** button on a narrow one. The same 40-pin layout applies to both lab boards. After you commit, the pins named in the plan are highlighted in the table.

## How to Use

1. Read the plan and look up each pin it names in the table.
2. Click **Accept** or **Reject**, then press **Commit**. You get one try per plan.
3. Read whether you were right and why, then press **Next plan**.
4. After plan 11, the summary shows your count out of 11, your score for each choice, and each plan you missed with the reason. Mastery is 10 of 11. Press **Try again** to restart at plan 1.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge whether each of 11 described Pico wiring plans is acceptable under the course's Pico wiring rules, with at least 10 of 11 correct on the first attempt.

**Time:** about 10 minutes.

**Activity:** Students judge all 11 plans alone. In pairs, they then take each Reject plan and write the one change that would make it acceptable, naming the rule it now meets. As a last step, they check the divider in plan 10 with the formula \( V_{out} = V_{in} \times R_2 / (R_1 + R_2) \).

**Check for understanding:**

- Plan 2 and plan 1 use the same potentiometer and the same analog pin. Which single wire makes plan 2 unsafe?
- The code says `Pin(15)`. Which physical pin should the LED's resistor connect to, and which GP pin is on physical pin 15?
- Why is a servo on VBUS rejected even though VBUS is a power pin and not a GPIO pin?

## References

- [Chapter 10: Checking a Wiring Plan](../../chapters/10-pico-micropython/index.md#checking-a-wiring-plan)
- [Chapter 10: GPIO Pin](../../chapters/10-pico-micropython/index.md#gpio-pin)
- [Chapter 10: Pinout Diagram](../../chapters/10-pico-micropython/index.md#pinout-diagram)
- [Chapter 10: Pull-Up Resistor Setting](../../chapters/10-pico-micropython/index.md#pull-up-resistor-setting)
