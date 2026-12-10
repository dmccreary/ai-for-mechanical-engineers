---
title: "Training Data Coverage Explorer"
description: "The learner will differentiate between a prediction made inside the range of the training data and one made outside it, by choosing a training range and identifying the current above which the model's prediction departs from the servo's true torque by more than 10%."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# Training Data Coverage Explorer



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 2: How AI Assistants Work and Where They Fail](../../chapters/02-how-ai-assistants-work/index.md).

```text
Type: microsim
**sim-id:** training-data-coverage-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>
**Learning Objective:** The learner will differentiate between a prediction made inside the range of the training data and one made outside it, by choosing a training range and identifying the current above which the model's prediction departs from the servo's true torque by more than 10%.

**Prerequisites:** training data, coverage, extrapolation, machine learning model (all defined in the sections "Machine Learning" and "Training Data" above).

**Evidence of Mastery:** After training on a range the learner chose, the learner names the current at which the model's error first exceeds 10%, and the sim marks it correct if the named value is within 0.1 A of the computed value. Dragging the slider without committing a number is not evidence.

**Misconceptions:** (1) A model that fits its training data well will be accurate everywhere. (2) A confident, precise-looking prediction has been checked. (3) More data always fixes extrapolation.

**Instructional Rationale:** Learners rarely feel extrapolation failure from a definition. Letting them move the training range and see the same line succeed and fail makes the boundary of reliability visible, which is the habit that carries over to judging an assistant's answers.

**Content:**

The sim draws a chart with motor current (0 to 2.5 A) on the horizontal axis and torque (0 to 0.25 N·m) on the vertical axis. A gray curve shows the servo's "true" torque, which rises along a line of slope 0.10 N·m/A and flattens at a stall torque of 0.18 N·m near 1.8 A. The curve is labeled "illustrative servo, not a measurement." Five to eight training points lie on the curve with small fixed offsets.

**Controls:**

- Slider "Largest training current (A)" from 0.4 to 2.5 A in steps of 0.1. Points beyond the slider value are hidden from training.
- Button "Fit the model", which computes \( k = \sum I\tau / \sum I^2 \) from the visible points and draws the line \( \tau = kI \).
- Input "Ask the model at current (A)" with a button "Predict", which marks the model's prediction and the true torque at that current.

**Learner Activity:**

1. The learner sets the training range with the slider and presses Fit the model.
2. The learner asks for predictions at three currents of their choice and compares each to the true torque.
3. The learner types the current at which they think the error first passes 10% and presses Check.
4. The sim shows the computed crossover current and the error band as a shaded region.

**Feedback:** For each prediction: "Inside training range: error x%" or "Outside training range: error x%". On Check: "Correct: the error passes 10% at about y A" or "Not quite: the error passes 10% at about y A. Try a larger training range and compare."

**Starting State:** Training limit 1.0 A, model fitted, no predictions yet.

**Chapter Anchors:** The model form \( \tau = kI \), the learned constant near 0.101 N·m/A for training data up to 1.0 A, and the illustrative stall torque of 0.18 N·m match the chapter's worked examples.
```

## Related Resources

- [Chapter 2: How AI Assistants Work and Where They Fail](../../chapters/02-how-ai-assistants-work/index.md)
