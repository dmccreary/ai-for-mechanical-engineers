---
title: "Residual Pattern Reader"
description: "The learner will differentiate six residual patterns by assigning each plot to its most likely cause, with at least 5 of 6 correct on the first attempt."
status: scaffold
library: Chart.js
bloom_level: Analyze
---

# Residual Pattern Reader



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 14: Logging, Plotting, and Comparing Predictions](../../chapters/14-logging-plotting-models/index.md).

```text
Type: chart
**sim-id:** residual-pattern-reader<br/>
**Library:** Chart.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>
**Learning Objective:** The learner will differentiate six residual patterns by assigning each plot to its most likely cause, with at least 5 of 6 correct on the first attempt.

**Prerequisites:** fit residual, outlier, and the six patterns noise only, wrong model form, constant offset, steady trend, growing spread, and single outlier (all defined in the chapter sections above this block), and systematic and random error (defined in Chapter 13).

**Evidence of Mastery:** For each of the 6 plots the learner commits one of the six causes in Content before the reason is shown. A cause is correct when it matches the Correct cause column. Mastery is 5 of 6 correct on the first attempt. Hovering over points to read values is exploration and is not evidence.

**Misconceptions:** (1) Any nonzero residual means a bad fit. (2) One far-off point means the model form is wrong. (3) A curved residual pattern can be fixed by taking more readings. (4) A constant offset is the same as random scatter.

**Instructional Rationale:** Differentiating (an Analyze verb) means telling apart things that look alike by the feature that separates them, so the learner commits a cause for each of six patterns before the reason is shown. Two pairs look alike at a glance (curve and trend, offset and noise), and the learner has to look at sign and shape to separate them.

**Content:**

Each plot shows 10 residuals (measured minus fitted, in °C) at sample numbers 1 to 10, with a line at zero. The learner chooses one cause for each plot from these six choices: Noise only, Wrong model form, Constant offset, Steady trend, Growing spread, Single outlier.

| # | Residuals at samples 1 to 10 (°C, illustrative) | Correct cause | Why (shown as feedback) |
|---|---|---|---|
| 1 | 0.2, -0.3, 0.1, 0.3, -0.2, -0.1, 0.3, -0.2, 0.1, -0.2 | Noise only | Small values fall on both sides of zero with no pattern, so the fitted form is adequate. |
| 2 | 1.2, 0.6, 0.2, -0.1, -0.2, -0.2, 0.0, 0.3, 0.7, 1.3 | Wrong model form | The values are positive at both ends and negative in the middle, a curve the fitted line cannot follow. |
| 3 | 0.5, 0.4, 0.6, 0.5, 0.5, 0.6, 0.4, 0.5, 0.6, 0.5 | Constant offset | Every value is positive and near 0.5 °C, a shift that scatter alone does not produce. |
| 4 | -0.9, -0.7, -0.6, -0.3, -0.2, 0.1, 0.3, 0.5, 0.6, 0.9 | Steady trend | The values climb steadily from negative to positive, which points to a wrong rate or slope. |
| 5 | 0.05, -0.1, 0.1, -0.2, 0.2, -0.3, 0.4, -0.5, 0.6, -0.8 | Growing spread | The values alternate in sign but their size grows along x, so the error grows with x. |
| 6 | 0.1, -0.2, 0.2, -0.1, 3.1, 0.1, -0.2, 0.2, -0.1, 0.1 | Single outlier | Nine values are within 0.2 °C of zero and sample 5 is at 3.1 °C, so one reading is bad and its cause should be found. |

**Provenance:** All residual values are illustrative, written for this sim, and the sim labels them "illustrative". The six causes are the six rows of the pattern table in the chapter section "Fit Residuals".

**Rules:** Each plot has exactly one correct cause. The plotted values are exactly those in the table. The six choices are shown in the order listed for every plot. The reason is hidden until the learner commits.

**Learner Activity:**

1. The learner sees plot 1 with a zero line and the six cause choices.
2. The learner chooses one cause and commits it.
3. The sim shows whether the cause was correct and the "Why" text for that plot.
4. The learner moves to the next plot. After plot 6, the sim shows the count and the list of missed plots.
5. After the summary, the learner can reopen any plot and read its values, which is exploration and does not change the score.

**Feedback:** Six plots, fixed order, one attempt each. Correct: "Correct: <cause>. <Why>". Incorrect: "Not quite: this pattern is <correct cause>. <Why>". A running count "Correct: n of 6" is shown. The summary says "Mastery reached" when the count is 5 or more, and otherwise says "Re-read the pattern table and try again"; trying again restarts at plot 1.

**Starting State:** Plot 1 with the zero line and six choices, and the question "What most likely produced this pattern?"

**Chapter Anchors:** The chapter's table names six patterns: noise only, wrong model form, constant offset, steady trend, growing spread, and single outlier. The chapter says a straight-line fit to cooling data leaves a curved residual pattern and the log fit leaves residuals that grow late in the run.
```

## Related Resources

- [Chapter 14: Logging, Plotting, and Comparing Predictions](../../chapters/14-logging-plotting-models/index.md)
