---
title: "Measurement Result Builder"
description: "The learner will calculate the mean, sample standard deviation, standard error of the mean, and combined uncertainty for each of 3 sets of readings, and write each result as value ± uncertainty with its unit, with at least 13 of 16 answers correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Measurement Result Builder



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 13: Measurement, Uncertainty, and Calibration](../../chapters/13-measurement-uncertainty/index.md).

```text
Type: microsim
**sim-id:** measurement-result-builder<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the mean, sample standard deviation, standard error of the mean, and combined uncertainty for each of 3 sets of readings, and write each result as value ± uncertainty with its unit, with at least 13 of 16 answers correct on the first attempt.

**Prerequisites:** measurement, resolution, mean, sample standard deviation, standard error of the mean, combined uncertainty, reference standard, the rounding convention (all defined in the chapter sections above this block).

**Evidence of Mastery:** For each set the learner types five answers in order: mean, sample standard deviation, standard error of the mean, combined uncertainty, and the reported result. For set 3 the learner also chooses whether the mean is consistent with the reference. An answer is correct when it matches the Content table under the rules in Rules. Mastery is 13 of 16 answers correct on the first attempt (3 sets × 5 answers, plus the one consistency choice). Reading the worked solution afterward is not evidence.

**Misconceptions:** (1) The population standard deviation (divide by n) is the right one for readings. (2) More readings always shrink the total uncertainty. (3) A standard deviation of zero means zero uncertainty. (4) The value can carry more decimal places than its uncertainty.

**Instructional Rationale:** Calculating (an Apply verb) needs practice on the full chain from readings to a reported result, so the learner commits each number before the solution is shown. The three sets differ in what dominates the uncertainty (the instrument, the scatter, the resolution), so the learner has to carry out the chain and not copy one pattern.

**Content:**

Each set gives the readings, the resolution half-step, and the instrument accuracy. A value of "none given" is treated as 0 in the formula.

| Set | Instrument and quantity | Readings | Resolution half-step | Instrument accuracy |
|---|---|---|---|---|
| 1 | Digital caliper, width of a block (mm) | 41.27, 41.31, 41.25, 41.29, 41.28 | 0.005 mm | 0.02 mm |
| 2 | Pico ADC on a potentiometer, held still (counts) | 32752, 32768, 32784, 32768, 32752, 32800, 32768, 32784 | 8 counts | none given |
| 3 | Kitchen scale, certified 500 g reference mass (g) | 503, 503, 503, 503, 503 | 0.5 g | none given |

Model answers, all computed with the formulas in Rules:

| Set | Mean | Sample SD \( s \) | SEM | Combined \( u_c \) | Reported result |
|---|---|---|---|---|---|
| 1 | 41.28 mm | 0.02236 mm | 0.0100 mm | 0.02291 mm | 41.28 ± 0.02 mm |
| 2 | 32772.0 counts | 16.56 counts | 5.855 counts | 9.914 counts | 32770 ± 10 counts |
| 3 | 503.0 g | 0 g | 0 g | 0.5 g | 503.0 ± 0.5 g |

For set 3 the reference is 500.0 g with an uncertainty of 0.1 g. The consistency check is: difference = |503.0 − 500.0| = 3.0 g, limit = 2 × √(0.5² + 0.1²) = 1.02 g. The correct choice is "Not consistent", because 3.0 g is greater than 1.02 g. The Why shown is "The gap is about three times the limit, so a systematic error is likely, and the scale needs a calibration."

**Provenance:** The readings in sets 1, 2, and 3 are the chapter's worked-example readings. All values in the model answers were computed with Python 3.11 and rounded as stated. The sim labels all readings "illustrative". The caliper accuracy of 0.02 mm is the typical figure quoted in the companion book's metrology section, and the sim labels it "typical".

**Rules:** Mean = sum divided by n. Sample SD \( s = \sqrt{\sum (x_i - \bar{x})^2 / (n - 1)} \). SEM = \( s / \sqrt{n} \). Combined \( u_c = \sqrt{\text{SEM}^2 + \text{res}^2 + \text{inst}^2} \). A typed mean, SD, SEM, or \( u_c \) is correct when it is within 2% of the model value, or when the model value is 0 and the typed value is at most 0.001. The reported result is correct when both its value and its uncertainty equal the model entries exactly: round the uncertainty to one significant figure, or two if the first digit of the unrounded uncertainty is 1, then round the value to the same decimal place. Consistency: two results agree when the difference is at most 2 × √(\( u_a^2 + u_b^2 \)).

**Learner Activity:**

1. The learner sees set 1 with its readings, half-step, and instrument accuracy.
2. The learner types the mean and presses Check. The sim marks it correct or incorrect.
3. The learner repeats for the standard deviation, SEM, combined uncertainty, and the reported result. After the first incorrect answer to any question, the sim reveals the column of deviations for that set as a hint.
4. The learner moves to sets 2 and 3. For set 3 the learner then chooses Consistent or Not consistent with the reference, which is 500.0 ± 0.1 g.
5. A summary shows the count correct out of 16 and each missed answer with its model value.

**Feedback:** Sixteen answers, fixed order, two attempts each, and the first-attempt count is the score. Correct: "Correct: <model value> <unit>". Incorrect on the first attempt: "Not yet. Check that you divided by n − 1" for the standard deviation, "Not yet. Divide s by the square root of n" for the SEM, and "Not yet. Combine by squares, not by adding" for \( u_c \). After the second miss, the model value and its calculation are shown and the answer counts as missed. A running count "Correct first try: n of 16" is shown, and the summary says "Mastery reached" when the count is 13 or more.

**Starting State:** Set 1 with its five readings, the half-step, and the accuracy, an empty answer box for the mean, and the question "What is the mean of these five readings?"

**Chapter Anchors:** The five caliper readings give a mean of 41.28 mm, \( s = 0.022 \) mm, SEM 0.0100 mm, \( u_c = 0.0229 \) mm, and the result 41.28 ± 0.02 mm. The eight potentiometer readings give a mean of 32772.0 counts, \( s = 16.6 \) counts, and SEM 5.9 counts. The kitchen scale reads 503 g on a 500 g mass. The chapter states the rounding rule and the agreement rule.
```

## Related Resources

- [Chapter 13: Measurement, Uncertainty, and Calibration](../../chapters/13-measurement-uncertainty/index.md)
