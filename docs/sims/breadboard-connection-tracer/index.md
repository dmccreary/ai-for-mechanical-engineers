---
title: "Breadboard Connection Tracer"
description: "Trace seven breadboard builds of a Pico LED circuit through their strips, rails, and jumpers, and decide whether each lights with a current limit, stays dark, shorts, or lights with no current limit."
image: /sims/breadboard-connection-tracer/breadboard-connection-tracer.png
og:image: /sims/breadboard-connection-tracer/breadboard-connection-tracer.png
status: built
library: p5.js
bloom_level: Analyze
---

# Breadboard Connection Tracer

<iframe src="main.html" width="100%" height="652px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/breadboard-connection-tracer/main.html" width="100%" height="652px" scrolling="no"></iframe>
```

## Description

The board shows rows 1 to 14. Each row has holes a to e on one side of the center gap and f to j on the other, and a − and + rail run down the left edge. The five holes a to e of a row form one strip, the five holes f to j form another, and each rail is joined along its whole length. The − rail is wired to Pico GND (pin 18), and a jumper from GP15 (pin 20), set HIGH at 3.3 V, goes to row 5, hole a.

Build 1 is the Chapter 10 LED circuit: a 330 Ω resistor from row 5, hole c to row 9, hole c, a red LED with its anode (A, the long leg) in row 9, hole e and its cathode (K, the short leg) in row 12, hole e, and a ground jumper from row 12, hole a to the − rail. Builds 2 to 7 each change one thing: the LED anode across the gap, both resistor legs in one strip, an extra jumper from row 5 to row 12, a reversed LED, no resistor, and the ground jumper one row off.

For each build you choose one of four outcomes: **Lights with a current limit**, **Dark, open circuit**, **Short circuit**, or **Lights with no current limit**. Only your first choice counts toward the score, and you get a second try for practice. After your first choice you can click any hole to highlight its strip in blue. Once the build is resolved, every strip GP15 can reach through wires and parts is shaded orange, so you can see whether the chain gets to ground. The arrow on the LED shows the only direction it conducts.

After build 7, **Explore** lets you start from any build and move any resistor leg, LED leg, or jumper end to another hole. The sim recomputes the outcome each time, including a fifth case the builds do not use: a resistor alone joining GP15 to ground with the LED bypassed.

## How to Use

1. Find which strip each leg and jumper end is in, and follow the chain from GP15 toward ground.
2. Click an outcome button, then press **Check**.
3. Click holes to see their strips. If the first choice was wrong, try once more, then read the reason and press **Next build**.
4. After build 7 the summary shows your first-attempt count out of 7 and each build you missed. Mastery is 6 of 7.
5. Press **Explore**, pick a starting build, and click a leg or jumper end, then an empty hole, to move it. Press **Try again** to restart.

## Lesson Plan

**Learning objective** (Analyze): The learner will distinguish seven breadboard builds as lighting with a current limit, staying dark from an open circuit, forming a short circuit, or lighting without a current limit, by tracing which holes share a strip, in 6 of 7 builds.

**Time:** about 12 minutes.

**Activity:** Students trace each build on paper first, writing the chain of strips from GP15 to ground, then choose an outcome. In pairs, they use Explore to make the smallest change that turns build 6 into a safe build, and the smallest change that turns build 1 into a short circuit, and they explain each change in one sentence.

**Check for understanding:**

- Rows 9c and 9g share a row number. Why are they not connected?
- Build 6 lights. Why is it still marked unsafe, and what one part fixes it?
- A classmate says the reversed LED in build 5 was destroyed by 3.3 V. What really happens, and what should they check?

## References

- [Chapter 11: Breadboard](../../chapters/11-electricity-circuit-safety/index.md#breadboard)
- [Chapter 11: Short Circuit](../../chapters/11-electricity-circuit-safety/index.md#short-circuit)
- [Chapter 11: LED Current Limiting Resistor](../../chapters/11-electricity-circuit-safety/index.md#led-current-limiting-resistor)
