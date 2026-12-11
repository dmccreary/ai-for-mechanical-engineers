---
title: "Voltage Divider Pin Safety"
description: "Calculate loaded and unloaded voltage divider outputs, then choose the resistor pair whose worst-case output with 5% resistors stays inside the 2.5 V to 3.3 V window for a Pico pin."
image: /sims/voltage-divider-pin-safety/voltage-divider-pin-safety.png
og:image: /sims/voltage-divider-pin-safety/voltage-divider-pin-safety.png
status: built
library: p5.js
bloom_level: Apply
---

# Voltage Divider Pin Safety

<iframe src="main.html" width="100%" height="612px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/voltage-divider-pin-safety/main.html" width="100%" height="612px" scrolling="no"></iframe>
```

## Description

A voltage divider is two resistors in series: R1 from the input to the midpoint, and R2 from the midpoint to ground. The midpoint feeds a Pico pin, and its voltage is \( V_\text{out} = V_\text{in} \times R_2 / (R_1 + R_2) \). This sim gives seven challenges in fixed order.

- Challenges 1 to 5: type the output voltage for 1 kΩ over 2 kΩ, 2.2 kΩ over 3.3 kΩ, and 10 kΩ over 10 kΩ at 5 V, for 10 kΩ over 3.3 kΩ at 12 V, and for 1 kΩ over 2 kΩ with a 10 kΩ load across R2. An answer within ±0.05 V counts as correct.
- Challenges 6 and 7: pick the one pair out of four that is safe by the chapter's window rule, first for a 5 V HC-SR04 echo line and then for a 12 V supply read by an ADC pin.

The window rule asks for margin, not just a good nominal value. With each resistor 5% off in the direction that raises or lowers the output, the lowest output must be at least 2.5 V and the highest at most 3.3 V. The 2.5 V floor is this chapter's conservative rule for a reliable HIGH, not a data-sheet value. After you check a pick, a chart shows every pair's worst-case range and nominal value against the shaded window.

Each challenge allows two attempts. After challenge 7 the controls unlock: input voltage from 0 V to 12 V, R1, R2, and a load of none, 10 kΩ, or 100 kΩ across R2. The output, its worst-case range, the divider current, and the window verdict update as you change them.

## How to Use

1. Read the challenge and the schematic. For challenges 1 to 5, type the output voltage and press **Check** or Enter.
2. For challenges 6 and 7, click one of the four pair buttons, then press **Check**.
3. If the first attempt is wrong, use the hint and try once more. Then read the model answer and the chart, and press **Next challenge**.
4. After challenge 7 the summary shows your count out of 7 and each missed challenge. Mastery is 6 of 7.
5. Move the input slider or change R1, R2, or the load, or press **Explore**. Press **Try again** to restart at challenge 1.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate the output voltage of a loaded or unloaded voltage divider and choose a resistor pair that keeps a signal within the safe window for a Pico pin, to within the stated tolerances, in 6 of 7 challenges.

**Time:** about 12 minutes.

**Activity:** Students complete the seven challenges alone, writing each calculation on paper first. In pairs, they then use exploration to compare 1 kΩ over 2 kΩ with 2.2 kΩ over 3.3 kΩ at 5 V, add the 10 kΩ and 100 kΩ loads to each, and write one sentence on why the chapter prefers the second pair.

**Check for understanding:**

- The 1 kΩ over 2 kΩ divider gives 3.33 V nominal. Why does the window rule reject it, when 3.33 V is only 0.03 V over the limit?
- Swap R1 and R2 in the 2.2 kΩ and 3.3 kΩ divider at 5 V. What is the output now, and is it safe?
- Why does a 10 kΩ load across R2 lower the output, and why does a 100 kΩ load barely change it?

## References

- [Chapter 11: Voltage Divider](../../chapters/11-electricity-circuit-safety/index.md#voltage-divider)
- [Chapter 11: Pico Voltage Limits](../../chapters/11-electricity-circuit-safety/index.md#pico-voltage-limits)
- [Chapter 11: Resistance](../../chapters/11-electricity-circuit-safety/index.md#resistance)
