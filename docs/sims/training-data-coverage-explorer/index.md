---
title: "Training Data Coverage Explorer"
description: "Choose how much of a servo's range a straight-line model trains on, then find the current where its prediction error passes 10%."
image: /sims/training-data-coverage-explorer/training-data-coverage-explorer.png
og:image: /sims/training-data-coverage-explorer/training-data-coverage-explorer.png
status: built
library: p5.js
bloom_level: Analyze
---

# Training Data Coverage Explorer

<iframe src="main.html" width="100%" height="642px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/training-data-coverage-explorer/main.html" width="100%" height="642px" scrolling="no"></iframe>
```

## Description

A gray curve shows an illustrative servo whose torque rises at 0.10 N·m/A and flattens at a stall torque of 0.18 N·m. A model \( \tau = kI \) learns \( k = \sum I\tau / \sum I^2 \) from the training points you allow it to see. It opens trained on the chapter's five measurements up to 1.0 A, where it learns \( k = 0.101 \) N·m/A.

You ask the model for predictions inside and outside its training range and compare each with the true torque. Then you name the current above which the error passes 10% and check it. The sim shades the band within 10% of the true torque and marks the computed crossover current.

## How to Use

1. Type a current in **Ask at** and press **Predict**. The table shows the model's torque, the true torque, whether the current is inside or outside the training range, and the error. The last three predictions stay on the chart.
2. Type the current where you think the error first passes 10% and press **Check**. An answer within 0.1 A of the computed value is correct.
3. Move the **Largest training current** slider to show or hide training points, press **Fit the model**, and repeat. Compare a range that stops at 1.0 A with one that includes the flat part of the curve.

## Lesson Plan

**Learning objective** (Analyze): The learner will differentiate between a prediction made inside the range of the training data and one made outside it, by choosing a training range and identifying the current above which the model's prediction departs from the servo's true torque by more than 10%.

**Time:** about 15 minutes.

**Activity:** Students start with the default range and predict at three currents: one inside the range, one between 1.0 A and 1.8 A, and one above 1.8 A. They write down which predictions were good and why, then check the crossover current. Next they train on every point up to 2.4 A and explain why the error grew at low currents.

**Check for understanding:**

- The prediction at 1.5 A is accurate even though it is outside the training range. Why does that not make the model trustworthy at 2.2 A?
- Adding the points on the flat part of the curve made the low-current predictions worse. What does this say about the claim that more data always fixes extrapolation?
- An assistant gives you a precise number for a part released after its training data was collected. How is that like asking this model about 2.2 A?

## References

- [Chapter 2: Training Data](../../chapters/02-how-ai-assistants-work/index.md#training-data)
- [Chapter 2: Machine Learning](../../chapters/02-how-ai-assistants-work/index.md#machine-learning)
