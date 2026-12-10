---
title: "Gap Source Explorer"
description: "The learner will attribute the gap between the predicted mug-cooling curve and the 12 good logged points to three assumed values, by choosing which correction reduces the RMS gap most at each of 3 decision points and counting the points within ±0.5 °C afterward, with at least 3 of 4 answers correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# Gap Source Explorer



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 14: Logging, Plotting, and Comparing Predictions](../../chapters/14-logging-plotting-models/index.md).

```text
Type: microsim
**sim-id:** gap-source-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** attribute<br/>
**Learning Objective:** The learner will attribute the gap between the predicted mug-cooling curve and the 12 good logged points to three assumed values, by choosing which correction reduces the RMS gap most at each of 3 decision points and counting the points within ±0.5 °C afterward, with at least 3 of 4 answers correct on the first attempt.

**Prerequisites:** model vs measurement gap, mean gap, RMS gap, error bars, error source analysis, the cooling model (all defined in the chapter sections above this block).

**Evidence of Mastery:** The learner commits 4 answers in order: Q1, Q2, Q3, and Q4 in Content. An answer is correct when it matches the Correct answer column. Mastery is 3 of 4 correct on the first attempt. Toggling corrections after the answers are shown is exploration and is not evidence.

**Misconceptions:** (1) Every correction to an assumed value improves the model. (2) The assumption that looks most wrong, the room temperature, must matter most. (3) Fitting the model to the data proves the model is right.

**Instructional Rationale:** Attributing (an Analyze verb) means assigning each part of an effect to its source, so the learner predicts which correction matters most and then sees the RMS gap change. Q3 offers a correction that makes the fit worse, so the learner cannot just apply every correction.

**Content:**

The 12 good logged points (time in s, temperature in °C, illustrative): (0, 80.2), (300, 66.4), (600, 55.5), (900, 47.4), (1200, 41.6), (1500, 37.1), (2100, 30.4), (2400, 28.5), (2700, 27.3), (3000, 25.5), (3300, 25.1), (3600, 24.3). The reading at 1800 s is excluded as an outlier.

The model is T(t) = T_env + (T_start − T_env) e^(−kt), with these three assumed values and their corrections:

| Correction | Value before | Value after | Source of the new value |
|---|---|---|---|
| Room temperature T_env | 20.0 °C | 21.9 °C | The probe reading room air beside the mug |
| Cooling constant k | 1.1552 × 10^−3 1/s (ln 2 / 600) | 8.912 × 10^−4 1/s | The log fit in the chapter |
| Start temperature T_start | 80.0 °C | 80.2 °C | The first logged reading |

The gap summaries for all eight combinations of corrections. "Within" counts points whose gap is at most 0.5 °C in size.

| Room T_env applied | k applied | T_start applied | RMS gap (°C) | Mean gap (°C) | Largest gap (°C) | Points within ±0.5 °C |
|---|---|---|---|---|---|---|
| No | No | No | 4.82 | +4.52 | 6.60 | 1 |
| No | No | Yes | 4.78 | +4.46 | 6.55 | 1 |
| No | Yes | No | 1.28 | +1.13 | 1.93 | 4 |
| No | Yes | Yes | 1.25 | +1.06 | 1.92 | 4 |
| Yes | No | No | 3.48 | +3.13 | 5.18 | 1 |
| Yes | No | Yes | 3.43 | +3.08 | 5.12 | 1 |
| Yes | Yes | No | 0.30 | −0.15 | 0.55 | 11 |
| Yes | Yes | Yes | 0.34 | −0.22 | 0.64 | 10 |

The four questions:

| # | Question | Choices | Correct answer | Why (shown as feedback) |
|---|---|---|---|---|
| Q1 | With no correction applied, which single correction reduces the RMS gap most? | Room temperature, Cooling constant, Start temperature | Cooling constant | It lowers the RMS gap from 4.82 to 1.28 °C, against 3.48 for room temperature and 4.78 for the start temperature. |
| Q2 | With the cooling constant applied, which correction should be applied next? | Room temperature, Start temperature | Room temperature | It lowers the RMS gap from 1.28 to 0.30 °C, against 1.25 for the start temperature. |
| Q3 | With the cooling constant and room temperature applied, should the start temperature correction also be applied? | Apply, Skip | Skip | It raises the RMS gap from 0.30 to 0.34 °C, because the first reading carries its own noise. |
| Q4 | With the cooling constant and room temperature applied, how many of the 12 points lie within ±0.5 °C of the model? | A whole number from 0 to 12 | 11 | Only the point with the largest gap, 0.55 °C, is outside the bars. |

**Provenance:** The 12 points are the chapter's illustrative mug data. All gap summaries were computed with Python 3.11 and NumPy from the Rules below and rounded to 0.01 °C. The sim labels the data "illustrative".

**Rules:** The model value at each logged time is T_env + (T_start − T_env) × exp(−k × t), with t in s, k in 1/s, and temperatures in °C. Gap = measured − model. RMS gap = square root of the mean of the squared gaps over the 12 points. Mean gap = the mean of the gaps. A point is within the bars when the size of its gap is at most 0.5 °C. Each correction is either applied or not, so there are 8 states, and the sim shows the values in the table for the current state.

**Learner Activity:**

1. The learner sees the 12 points, the predicted curve, and its RMS gap of 4.82 °C, then answers Q1 and commits.
2. The sim applies each of the three corrections alone, shows the three resulting RMS gaps, and shows the feedback for Q1. The learner should notice that the correction they expected to matter most may not be the biggest.
3. The learner applies the cooling constant, answers Q2, and commits. The sim shows the next two RMS gaps and the feedback.
4. The learner applies the room temperature, answers Q3, and commits. The sim applies the start temperature to show the RMS gap rising, then removes it.
5. The learner answers Q4 by typing a whole number and commits. After the summary, the learner can toggle any of the three corrections on and off to see all eight states.

**Feedback:** Four questions, fixed order, one attempt each. Correct: "Correct: <answer>. <Why>". Incorrect: "Not quite: the answer is <correct answer>. <Why>". A running count "Correct: n of 4" is shown. The summary says "Mastery reached" when the count is 3 or more, and otherwise says "Rework the three corrections one at a time and try again"; trying again restarts at Q1.

**Starting State:** The 12 points and the predicted curve with no correction applied, the RMS gap reading 4.82 °C, and the question "Which one of the three assumed values is responsible for most of the gap?"

**Chapter Anchors:** The chapter's table gives the RMS gaps 4.82, 3.48, and 0.30 °C, the largest gaps 6.60, 5.18, and 0.55 °C, and 1, 1, and 11 points within ±0.5 °C for the three model versions. The chapter states the room temperature of 21.9 °C, the fitted k of 8.91 × 10^−4 1/s, and that using 80.2 °C as the start moves the RMS gap from 0.30 to 0.34 °C.
```

## Related Resources

- [Chapter 14: Logging, Plotting, and Comparing Predictions](../../chapters/14-logging-plotting-models/index.md)
