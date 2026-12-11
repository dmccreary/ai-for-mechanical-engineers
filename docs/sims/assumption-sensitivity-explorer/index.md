---
title: "Assumption Sensitivity Explorer"
description: "Predict whether a 25 g link flips the shoulder-torque verdict and find the break-even link mass, then move the link mass and arm angle to see which assumptions matter."
image: /sims/assumption-sensitivity-explorer/assumption-sensitivity-explorer.png
og:image: /sims/assumption-sensitivity-explorer/assumption-sensitivity-explorer.png
status: built
library: p5.js
bloom_level: Analyze
---

# Assumption Sensitivity Explorer

<iframe src="main.html" width="100%" height="652px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/assumption-sensitivity-explorer/main.html" width="100%" height="652px" scrolling="no"></iframe>
```

## Description

A shoulder servo holds a 50 g sensor pod at the end of a 150 mm link. The problem card assumed that the link has no mass and that the arm is horizontal. This MicroSim tests both assumptions against the team's torque limit of 0.09 N·m, which is half of an illustrative 0.18 N·m stall torque.

The required torque is

\[ \tau = g\cos\theta\,(0.050 \times 0.150 + m_L \times 0.075) \]

where \( m_L \) is the link mass in kilograms and \( \theta \) is the arm angle above horizontal. The link's weight acts at its midpoint, 0.075 m from the axis. A stacked bar shows the pod's torque in blue, the link's torque in orange, and the limit as a red line. The verdict is shown in words as well as color.

You make two predictions before the sliders unlock. Then you can set the link mass from 0 to 60 g and the angle from 0° to 90°, and watch the torque, the verdict, and the break-even link mass change. All values are illustrative and come from the chapter's worked example.

## How to Use

1. Read the question. Choose **Pass** or **Fail** for a 25 g link with the arm horizontal, then press **Commit**.
2. Type the largest link mass, in whole grams, that still passes with the arm horizontal, then press **Commit**. Both predictions are scored together. You get one try at each.
3. When the sliders unlock, set the link mass to 25 g and see how far the total is from the limit.
4. Raise the arm angle in 15° steps and watch the torque fall. Press **Start over** to clear the predictions for another learner.

## Lesson Plan

**Learning objective** (Analyze): The learner will examine how the assumptions "the link has no mass" and "the arm is horizontal" change the required shoulder torque, by predicting the pass or fail verdict at a link mass of 25 g and then finding the largest link mass that still passes, within 3 g.

**Time:** about 10 minutes.

**Activity:** Students commit both predictions on their own and write down their reasoning. In pairs, they then use the sliders to find the break-even link mass at 30° and at 60°, and explain why the horizontal pose is the one to write the requirement for.

**Check for understanding:**

- The massless-link assumption made the calculation easier. In which direction did it move the answer, and why is that the dangerous direction?
- A printed link weighs 20 g. Does the design pass with the arm horizontal? By how much?
- Why does a design that passes at 0° also pass at every raised angle?

## References

- [Chapter 3: Engineering Assumption](../../chapters/03-framing-problems-prompts/index.md#engineering-assumption)
- [Chapter 3: Requirement](../../chapters/03-framing-problems-prompts/index.md#requirement)
- [Chapter 3: Engineering Sketch](../../chapters/03-framing-problems-prompts/index.md#engineering-sketch)
