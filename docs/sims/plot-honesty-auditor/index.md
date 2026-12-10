---
title: "Plot Honesty Auditor"
description: "The learner will judge each of 8 described plots as honest or misleading and name the flaw in each misleading one, with at least 7 of 8 correct on the first attempt."
status: scaffold
library: Chart.js
bloom_level: Evaluate
---

# Plot Honesty Auditor



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 14: Logging, Plotting, and Comparing Predictions](../../chapters/14-logging-plotting-models/index.md).

```text
Type: chart
**sim-id:** plot-honesty-auditor<br/>
**Library:** Chart.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge each of 8 described plots as honest or misleading and name the flaw in each misleading one, with at least 7 of 8 correct on the first attempt.

**Prerequisites:** data plot, axis labels and units, error bars, outlier, fitted line, extrapolation, misleading plot (all defined in the chapter sections above this block).

**Evidence of Mastery:** For each of the 8 plots the learner commits one label from the eight choices in Content before the reason is shown. A label is correct when it matches the Correct label column. Mastery is 7 of 8 correct on the first attempt. Hovering over points to read values is exploration and is not evidence.

**Misconceptions:** (1) A plot with more decoration is more trustworthy. (2) A y-axis that does not start at zero is always wrong, which is false for scatter plots of measured values. (3) Joining the points with a line is harmless. (4) Removing a bad point is fine if the plot looks cleaner.

**Instructional Rationale:** Judging (an Evaluate verb) means applying criteria to a finished product, so the learner commits a verdict on each plot against the seven flaws in the chapter table. One of the eight plots is honest, which stops the learner from simply hunting for a flaw in every item.

**Content:**

The learner chooses one label for each plot from these eight choices: Truncated axis, Missing units, Line implies data between points, Error bars not explained, Two y-axes imply a link, Outlier hidden, Fit extended beyond the data, No problem.

| # | The plot the learner sees (all values illustrative) | Correct label | Why (shown as feedback) |
|---|---|---|---|
| 1 | Bar chart titled "Mean wall temperature (°C)". Sensor A is 24.1 and Sensor B is 24.3. The value axis runs from 24.0 to 24.4. | Truncated axis | The bars start at 24.0, so B's bar (0.3 tall) looks three times A's (0.1 tall). The real difference is 0.2 °C, under 1%. |
| 2 | Scatter of six points at times 0, 60, 120, 180, 240, and 300 with temperatures 80.2, 70.1, 62.0, 55.3, 50.2, and 45.9. The axes are labeled "Time" and "Temp". | Missing units | A reader cannot tell seconds from minutes or °C from °F. |
| 3 | Five samples at 0, 600, 1200, 1800, and 2400 s with temperatures 80.2, 55.5, 41.6, 33.0, and 28.5 °C, joined by a smooth curve that dips below 28.5 °C between 1800 s and 2400 s. | Line implies data between points | The curve claims values between the samples, and the dip was never measured. |
| 4 | Scatter of eight points with a vertical bar of ±0.5 °C on each. The caption says only "Mug cooling". | Error bars not explained | The caption does not say whether the bars are accuracy, standard deviation, or standard error. |
| 5 | Two lines on one plot over 0 to 1200 s: temperature on a left axis from 20 to 80 °C and motor current on a right axis from 0.10 to 0.30 A. The lines cross at 600 s. | Two y-axes imply a link | The crossing depends only on how each axis was scaled and means nothing. |
| 6 | A cooling plot of 12 points from a file that has 13 data rows. The caption says nothing about the missing row. | Outlier hidden | The 13th reading was left out silently, so the plot looks cleaner than the data. |
| 7 | Six points from 0 to 60 s with a straight fitted line that continues to 600 s. | Fit extended beyond the data | No data support the line past 60 s, and a cooling mug flattens toward room temperature. |
| 8 | Scatter of the chapter's 12 good mug readings with ±0.5 °C bars, a caption saying the bars are instrument accuracy, the 13th reading shown as an open marker labeled "excluded: reading above the previous one", axes labeled with units, and the predicted curve as a line. | No problem | Units are labeled, the bars are explained, the excluded point is shown with its reason, and the model is a line while the data are markers. |

**Provenance:** All values are illustrative and the sim labels them "illustrative". Item 8 uses the chapter's mug data. Items 1 to 7 are written for this sim from the flaws in the chapter's table.

**Rules:** Each plot has exactly one correct label. The plot is drawn from the values in Content with no extra flaw added. The label choices are shown in the order listed and the same eight choices are shown for every plot. The reason is hidden until the learner commits.

**Learner Activity:**

1. The learner sees plot 1 with the eight choices.
2. The learner chooses one label and commits it.
3. The sim shows whether the label was correct and the "Why" text for that plot.
4. The learner moves to the next plot. After plot 8, the sim shows the count and the list of missed plots.
5. After the summary, the learner can reopen any plot and read its values, which is exploration and does not change the score.

**Feedback:** Eight plots, fixed order, one attempt each. Correct: "Correct: <label>. <Why>". Incorrect: "Not quite: this plot is labeled <correct label>. <Why>". A running count "Correct: n of 8" is shown. The summary says "Mastery reached" when the count is 7 or more, and otherwise says "Re-read the flaw table and try again"; trying again restarts at plot 1.

**Starting State:** Plot 1 with its title, values, and the eight choices, and the question "Is this plot honest, and if not, what is wrong with it?"

**Chapter Anchors:** The chapter's table lists seven flaws: a bar axis that does not start at zero, missing units, a line through sparse samples, unexplained error bars, two y-axes, a silently removed outlier, and an extrapolated fit. The honest plot uses the chapter's 12 good readings, the ±0.5 °C bars, and the excluded 85.0 °C reading at 1800 s.
```

## Related Resources

- [Chapter 14: Logging, Plotting, and Comparing Predictions](../../chapters/14-logging-plotting-models/index.md)
