---
title: "Measurement Result Builder"
description: "Carry three sets of readings from the mean through the sample standard deviation, the standard error of the mean, and the combined uncertainty to a reported result written as value ± uncertainty with its unit."
image: /sims/measurement-result-builder/measurement-result-builder.png
og:image: /sims/measurement-result-builder/measurement-result-builder.png
status: built
library: p5.js
bloom_level: Apply
---

# Measurement Result Builder

<iframe src="main.html" width="100%" height="567px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/measurement-result-builder/main.html" width="100%" height="567px" scrolling="no"></iframe>
```

## Description

Three sets of readings from the chapter's worked examples are turned into reported results, one number at a time:

| Set | Instrument | Readings | Half-step | Instrument accuracy |
|---|---|---|---|---|
| 1 | Digital caliper, block width (mm) | 41.27, 41.31, 41.25, 41.29, 41.28 | 0.005 mm | 0.02 mm (typical) |
| 2 | Pico ADC on a potentiometer (counts) | 32752, 32768, 32784, 32768, 32752, 32800, 32768, 32784 | 8 counts | none given (0) |
| 3 | Kitchen scale on a 500 g mass (g) | 503, 503, 503, 503, 503 | 0.5 g | none given (0) |

For each set you type the mean, the sample standard deviation \( s \) (dividing by \( n - 1 \)), the standard error of the mean \( s / \sqrt{n} \), the combined uncertainty \( u_c = \sqrt{u_{\text{SEM}}^2 + u_{\text{res}}^2 + u_{\text{inst}}^2} \), and the reported result. For set 3 you also decide whether the mean agrees with the 500.0 ± 0.1 g reference. That makes 16 answers.

The model results are 41.28 ± 0.02 mm, 32770 ± 10 counts, and 503.0 ± 0.5 g. The sets differ in what dominates \( u_c \): the instrument accuracy for the caliper, the scatter and the half-step for the ADC, and the half-step alone for the scale, whose \( s = 0 \) still leaves ± 0.5 g. For set 3 the difference from the reference is 3.0 g, and the agreement limit is \( 2\sqrt{0.5^2 + 0.1^2} = 1.02 \) g, so the scale is not consistent with the reference and needs a calibration.

A standard deviation, SEM, or \( u_c \) counts as correct within 2% of the model value, so keep at least three significant figures. A mean must match to within a fifth of the half-step (0.001 mm, 1.6 counts, or 0.1 g), because a 2% band around 32772 counts would accept any single reading. A reported result must match exactly, including its decimal places: round the uncertainty to one significant figure, or two if its first digit is 1, then round the value to the same decimal place.

## How to Use

1. Read the set's readings, half-step, and instrument accuracy. The step list shows where you are in the chain.
2. Type your answer in the **Answer** box and press **Check** or Enter. For the result, type the value and the uncertainty in the two **Result** boxes. For the reference question, click **Consistent** or **Not consistent**, then **Check**.
3. A first miss gives a hint and reveals the deviation columns for that set. You get one more try, but only a right first try counts. After the answer is resolved, the model value and its calculation appear. Press **Next**.
4. After the 16th answer the summary shows your first-try count, the three reported results, and each answer you missed with its calculation. Mastery is 13 of 16. Press **Try again** to restart.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate the mean, sample standard deviation, standard error of the mean, and combined uncertainty for each of 3 sets of readings, and write each result as value ± uncertainty with its unit, with at least 13 of 16 answers correct on the first attempt.

**Time:** about 15 minutes.

**Activity:** Students work set 1 by hand on paper, with the deviation table from the Standard Deviation section, before typing any answer. For sets 2 and 3 they may use Python's `statistics.stdev`, which divides by \( n - 1 \). In pairs, they then explain why set 3 has \( s = 0 \) but a nonzero uncertainty, and what they would do next with the scale.

**Check for understanding:**

- `numpy.std` gives 0.0200 mm for set 1 and `statistics.stdev` gives 0.0224 mm. Which one belongs in the SEM, and why?
- With 100 caliper readings, which term of \( u_c \) shrinks and which does not? Is 41.28 ± 0.02 mm likely to change?
- Why is 41.280 ± 0.02 mm not an acceptable way to report set 1?

## References

- [Chapter 13: Standard Deviation](../../chapters/13-measurement-uncertainty/index.md#standard-deviation)
- [Chapter 13: Standard Error of the Mean](../../chapters/13-measurement-uncertainty/index.md#standard-error-of-the-mean)
- [Chapter 13: Measurement Uncertainty](../../chapters/13-measurement-uncertainty/index.md#measurement-uncertainty)
- [Chapter 13: Combined Uncertainty](../../chapters/13-measurement-uncertainty/index.md#combined-uncertainty)
- [Chapter 13: Reference Standard](../../chapters/13-measurement-uncertainty/index.md#reference-standard)
