---
title: "Model Validity Range Explorer"
description: "Judge whether the small-angle pendulum model and the constant-g weight model are valid at a 2% tolerance for twelve cases, find the cases whose verdict changes at 5%, and see both error curves against the two tolerance lines."
image: /sims/model-validity-range-explorer/model-validity-range-explorer.png
og:image: /sims/model-validity-range-explorer/model-validity-range-explorer.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Model Validity Range Explorer

<iframe src="main.html" width="100%" height="567px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/model-validity-range-explorer/main.html" width="100%" height="567px" scrolling="no"></iframe>
```

## Description

A model is not simply true or false. It is good enough for a purpose, inside a range, at a tolerance you choose. This MicroSim applies a tolerance to two models from the chapter.

Model 1 is the small-angle pendulum period, T = 2π√(L/g) with L = 1.00 m and g = 9.81 m/s², which gives 2.006 s at every amplitude. Its reference is the exact period of an ideal pendulum, computed with the arithmetic-geometric mean as in the chapter's program. Model 2 is the constant-g weight model, g = 9.81 m/s² at any height. Its reference is the inverse-square value g(h) = 9.81 × (6371 / (6371 + h))², with h in km.

In Part 1 you see twelve cases one at a time: seven pendulum amplitudes from 5° to 90° and five altitudes from 0 km to 400 km. Each case shows the model value and the reference value. You work out the percent error, mark the model Valid or Not valid at 2%, and commit. The percent error then appears on a 0 to 16% gauge with the 2% and 5% marks, with the reason. Each case has one attempt.

In Part 2 the tolerance is relaxed to 5%. You tick the cases whose verdict changes and commit once. The MicroSim then draws both error curves on one chart, with amplitude on the bottom axis and altitude on the top axis, and the 2% and 5% tolerance lines across them. The pendulum model stays within 2% up to about 32° and within 5% up to about 51°. The constant-g model stays within 2% up to about 63 km and within 5% up to about 157 km.

All reference values are computed for an ideal pendulum and a spherical Earth with R = 6371 km. They are not measurements.

## How to Use

1. Read the model's description and the tolerance.
2. Compare the model value with the reference value and work out the percent error. Choose **Valid** or **Not valid**, then press **Commit**.
3. Read the percent error and the reason, then press **Next case**. After case 12, press **Go to Part 2**.
4. In Part 2, tick the box for each case whose verdict changes at 5%, then press **Commit**.
5. Study the error curves, then press **Show summary**. Mastery is at least 10 of 12 in Part 1 and Part 2 right. Press **Try again** to restart at case 1, or **Show curves** to see the chart again.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge, for twelve cases drawn from two models, whether each model is valid at a 2% tolerance, getting at least 10 of the 12 right, and will identify which cases change their verdict when the tolerance is relaxed to 5%.

**Time:** about 15 minutes.

**Activity:** Before Part 2, students predict from the Part 1 percent errors which cases will change, and write the rule they used. After the curves appear, pairs read off the 2% limits for both models and state each model's validity range as one sentence with its tolerance, for example "The small-angle formula is valid to 2% for amplitudes up to about 32°."

**Check for understanding:**

- Case 4 has an error of 1.71%. Is the model valid at 2%? Would it still be valid at 1%?
- Why can no case change from Valid to Not valid when the tolerance is relaxed?
- An assistant says "the pendulum period does not depend on the amplitude." For what range of amplitudes is that a fair statement at 2%?
- Gravity at 400 km is about 89% of its surface value. Why do astronauts on a space station still float?

## References

- [Chapter 9: Model Validity Range](../../chapters/09-mechanics-models-ai/index.md#model-validity-range)
- [Chapter 9: Pendulum Period](../../chapters/09-mechanics-models-ai/index.md#pendulum-period)
- [Chapter 9: Model Assumptions](../../chapters/09-mechanics-models-ai/index.md#model-assumptions)
