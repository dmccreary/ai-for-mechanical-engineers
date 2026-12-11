---
title: "Node Voltage Predictor"
description: "Calculate the voltage at a point, the voltage across a resistor, and the current in series resistor circuits from a 3.3 V supply in eight checked challenges, then move the ground marker to see which numbers change."
image: /sims/node-voltage-predictor/node-voltage-predictor.png
og:image: /sims/node-voltage-predictor/node-voltage-predictor.png
status: built
library: p5.js
bloom_level: Apply
---

# Node Voltage Predictor

<iframe src="main.html" width="100%" height="597px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/node-voltage-predictor/main.html" width="100%" height="597px" scrolling="no"></iframe>
```

## Description

Every circuit in this sim is a 3.3 V supply driving one, two, or three resistors in series. The points between the parts are lettered A (the top, at the supply's positive end) down to the bottom point, and a ground marker shows which point is called 0 V. Eight challenges in fixed order ask for one number each:

- The voltage across a single 330 Ω resistor, and the current through it in mA.
- The voltage at the point between 1 kΩ and 2 kΩ, and the voltage across the 1 kΩ.
- The point between two equal 1 kΩ resistors, the first point in a 1 kΩ, 1 kΩ, 2 kΩ chain, and the point between 2.2 kΩ and 3.3 kΩ.
- The 1 kΩ and 2 kΩ circuit again, with the ground marker moved to the point between the resistors.

You type a number before the sim shows the model answer. A voltage within ±0.05 V and a current within ±0.2 mA count as correct, and you get two attempts per challenge. After you check, the current path turns orange and the circuit shows the current, the drop across each resistor, and the voltage at each point measured from the ground marker.

After challenge 8 you can pick any of the five circuits, then drag the ground marker to any point (or pick the point in the **Ground** list). The point voltages change, while the current and the drops across the resistors never do. The supply and resistors are ideal, so a real build with 5% resistors reads a little differently.

## How to Use

1. Read the question and the circuit. The formulas \( I = V_\text{supply} / R_\text{total} \) and \( V = I\,R \) are shown with it.
2. Type your answer in the box (volts, or mA for the current question) and press **Check** or Enter.
3. If the first attempt is wrong, use the hint and try once more. Then read the model answer and the worked calculation, and press **Next challenge**.
4. After challenge 8 the summary shows your count out of 8 and each missed challenge. Mastery is 6 of 8.
5. Press **Explore**, or change the **Circuit** or **Ground** list, and drag the ground marker. Press **Try again** to restart at challenge 1.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate the voltage at a marked point, across a resistor, or the current in a series resistor circuit from a 3.3 V supply, to within the stated tolerances, in 6 of 8 challenges.

**Time:** about 10 minutes.

**Activity:** Students work the eight challenges alone, writing the current first on paper for each one. In pairs, they then open the 1 kΩ, 1 kΩ, 2 kΩ circuit in exploration and move ground to each of the four points in turn, recording the voltage at A and the drop across the 2 kΩ each time. They write one sentence on which number changed and which did not.

**Check for understanding:**

- A classmate says each resistor in a 1 kΩ and 2 kΩ chain gets 3.3 V. What does each one really get, and how do you know the answers add up?
- In challenge 8 the voltage at point A drops from 3.3 V to 1.1 V. Did the current change? Why or why not?
- A meter reads 1.98 V between the middle of a 2.2 kΩ and 3.3 kΩ chain and ground. Which resistor is on top?

## References

- [Chapter 11: Voltage](../../chapters/11-electricity-circuit-safety/index.md#voltage)
- [Chapter 11: Ohm's Law](../../chapters/11-electricity-circuit-safety/index.md#ohms-law)
- [Chapter 11: Resistance](../../chapters/11-electricity-circuit-safety/index.md#resistance)
