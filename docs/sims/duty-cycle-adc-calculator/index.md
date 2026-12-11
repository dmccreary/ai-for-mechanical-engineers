---
title: "Duty Cycle and ADC Calculator"
description: "Calculate the Pico's PWM duty_u16 value for a duty cycle and the pin voltage for an ADC reading in seven checked challenges, then explore both conversions with sliders."
image: /sims/duty-cycle-adc-calculator/duty-cycle-adc-calculator.png
og:image: /sims/duty-cycle-adc-calculator/duty-cycle-adc-calculator.png
status: built
library: p5.js
bloom_level: Apply
---

# Duty Cycle and ADC Calculator

<iframe src="main.html" width="100%" height="572px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/duty-cycle-adc-calculator/main.html" width="100%" height="572px" scrolling="no"></iframe>
```

## Description

MicroPython on the Raspberry Pi Pico uses the same 0 to 65535 scale in two places. A `PWM` object takes `duty_u16()` from 0 (always LOW) to 65535 (always HIGH), and an `ADC` object's `read_u16()` returns 0 to 65535 for 0 V to the nominal 3.3 V. This sim gives seven challenges in fixed order:

- Three duty cycles to convert to `duty_u16` with \( \text{duty\_u16} = \text{round}(d \times 65535) \): 25, 80, and 10 percent.
- Three ADC readings to convert to volts with \( V = (\text{raw} / 65535) \times 3.3 \) V: 16384, 40000, and 8000 counts.
- One servo signal: a 1.5 ms pulse at 50 Hz (typical values; check the servo's data sheet), which is a duty fraction of 1.5 / 20 = 0.075.

You type a number before the sim shows the model answer. A `duty_u16` answer within ±1 counts as correct, and a voltage within ±0.01 V. You get two attempts per challenge; after a wrong first attempt you get the formula as a hint. After each duty challenge the sim draws the pin's waveform at the stated frequency (1000 Hz, or 50 Hz for the servo). The pin is only ever 0 V or 3.3 V, and a dashed line marks the average \( d \times 3.3 \) V that a slow device responds to. After each ADC challenge it marks the reading on a counts scale with the matching volts scale under it.

After challenge 7 the two sliders unlock: a duty cycle from 0 to 100 percent in steps of 5, and an ADC reading from 0 to 65535 counts. The waveform, the `duty_u16` value, the average voltage, and the converted voltage update as you move them.

## How to Use

1. Read the challenge and the formula under it.
2. Type your answer in the box and press **Check** (or Enter). A voltage may be typed with or without "V".
3. If the first attempt is wrong, use the hint and try once more. After a correct answer or a second miss, read the model answer and the worked calculation, then press **Next challenge**.
4. After challenge 7 the summary shows your count out of 7 and each missed challenge. Mastery is 6 of 7.
5. Move either slider, or press **Explore**, to try any duty cycle or reading. Press **Try again** to restart at challenge 1.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate the `duty_u16` value for a stated duty cycle and the voltage for a stated ADC reading, to within the stated tolerances, in 6 of 7 challenges.

**Time:** about 10 minutes.

**Activity:** Students complete the seven challenges alone, writing each calculation on paper before typing the answer. In pairs, they then use the sliders to find the duty cycle whose average voltage is closest to 1.65 V, and the ADC reading for 2.475 V. If a Pico and a potentiometer are at hand, they read a raw value, convert it, and compare it with a multimeter reading.

**Check for understanding:**

- A classmate sets `duty_u16(50)` for a 50 percent duty cycle. What does the pin do, and what value should it be?
- Why is the pin voltage never 0.825 V during a 25 percent PWM signal, even though the average is 0.825 V?
- A reading of 40000 converts to 2.014 V. Why might a multimeter on the same pin show a slightly different value?

## References

- [Chapter 10: Pulse Width Modulation](../../chapters/10-pico-micropython/index.md#pulse-width-modulation)
- [Chapter 10: ADC Reading Conversion](../../chapters/10-pico-micropython/index.md#adc-reading-conversion)
- [Chapter 10: Analog-to-Digital Converter](../../chapters/10-pico-micropython/index.md#analog-to-digital-converter)
