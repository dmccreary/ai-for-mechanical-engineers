---
title: "Arm Sketch Distance Reader"
description: "Read the horizontal distance from the shoulder axis to the pod's weight line on a sketch of the arm at 0°, 30°, and 60°, and calculate the pod's torque at each angle."
image: /sims/arm-sketch-distance-reader/arm-sketch-distance-reader.png
og:image: /sims/arm-sketch-distance-reader/arm-sketch-distance-reader.png
status: built
library: p5.js
bloom_level: Apply
---

# Arm Sketch Distance Reader

<iframe src="main.html" width="100%" height="572px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/arm-sketch-distance-reader/main.html" width="100%" height="572px" scrolling="no"></iframe>
```

## Description

Each of three engineering sketches shows the shoulder axis O, a 0.150 m link at an angle above horizontal, a 0.050 kg pod at the tip, and the pod's weight as an arrow pointing straight down. A horizontal dimension line runs from O to the weight's line of action, labeled only "d = ?".

You read the sketch, type the horizontal distance \( d \) in meters and the pod's torque in N·m, and press **Check**. The distance is \( d = 0.150\cos\theta \) and the torque is \( \tau = m\,g\,d \) with \( g = 9.81 \) m/s². The link's own weight is ignored. If you type the link length, 0.150 m, at 30° or 60°, the feedback names that mistake.

The torque is marked correct when it matches the sketch, or when it is the right torque for the distance you typed, so one wrong distance does not cost you a second answer. The summary draws the three arms from one axis and puts the distances and torques side by side. All values are illustrative and come from the chapter's worked example.

## How to Use

1. Read the sketch. Type \( d \) in meters and the torque in N·m, then press **Check** (or Enter). You get one try per sketch.
2. Read which answers were right and the worked line, then press **Next sketch**.
3. After sketch C, press **Show summary**. Five of six answers correct shows mastery. Press **Try again** to start over.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate the horizontal distance and the pod torque from an engineering sketch of the arm at three angles, with at least 5 of the 6 answers within tolerance.

**Time:** about 10 minutes.

**Activity:** Before opening the MicroSim, students draw their own sketch of the arm at 45° on paper, with the weight arrow and the horizontal dimension. They then work the three sketches, and finish by calculating the torque at 45° by hand (\( d = 0.106 \) m, \( \tau = 0.052 \) N·m).

**Check for understanding:**

- Why is the link length the right distance only when the arm is horizontal?
- The arm rises from 0° to 60°. By what factor does the torque fall, and why?
- A teammate uses 0.150 m at every angle. Is their torque answer too high or too low at 30°, and is that the safe direction for a requirement check?

## References

- [Chapter 3: Engineering Sketch](../../chapters/03-framing-problems-prompts/index.md#engineering-sketch)
- [Chapter 3: Engineering Assumption](../../chapters/03-framing-problems-prompts/index.md#engineering-assumption)
