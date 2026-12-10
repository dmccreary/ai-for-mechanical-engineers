---
title: "Calibration Line Explorer"
description: "The learner will calculate corrected values for 3 raw kitchen-scale readings from a calibration line, each within 0.3 g, after naming the kind of error in the calibration data, and then decide whether a fourth reading lies inside the calibrated range."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Calibration Line Explorer



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 13: Measurement, Uncertainty, and Calibration](../../chapters/13-measurement-uncertainty/index.md).

```text
Type: microsim
**sim-id:** calibration-line-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate corrected values for 3 raw kitchen-scale readings from a calibration line, each within 0.3 g, after naming the kind of error in the calibration data, and then decide whether a fourth reading lies inside the calibrated range.

**Prerequisites:** reference standard, systematic error, calibration, offset, gain, least-squares line, calibrated range (all defined in the chapter sections above this block).

**Evidence of Mastery:** The learner commits 5 answers: (1) the kind of error in the calibration data, (2 to 4) the corrected values for three raw readings, and (5) whether a fourth reading is inside the calibrated range. A corrected value is correct when it is within 0.3 g of the model value in Content. Mastery is 4 of 5 correct on the first attempt. Moving the offset and gain controls is exploration and is not evidence.

**Misconceptions:** (1) Averaging more readings fixes an offset. (2) A calibration line works at any reading, even far outside the points used to make it. (3) Calibration reduces scatter.

**Instructional Rationale:** Calculating a correction (an Apply verb) needs the learner to use the line in the inverse direction, so the learner types corrected values before the sim shows them. Adjusting the line by eye first lets the learner see that the offset and gain together make the sum of squared gaps small, which is what the fit does.

**Content:**

Calibration data (illustrative values from the chapter's kitchen-scale example):

| Reference mass (g) | 100 | 200 | 300 | 400 | 500 |
|---|---|---|---|---|---|
| Scale reading (g) | 101 | 202 | 302 | 403 | 503 |

Model: predicted reading = gain × reference + offset. The learner can change two quantities:

| Quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Offset | −2.0 | 2.0 | 0.1 | 0.0 | g |
| Gain | 0.980 | 1.020 | 0.001 | 1.000 | none |

The sim shows the sum of squared gaps between the readings and the predicted readings, in g². At the defaults it is 27 g². At offset 0.7 g and gain 1.005, the least-squares values, it is 0.30 g².

Questions, in this fixed order:

| # | Question | Correct answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | The errors are +1, +2, +2, +3, +3 g. Is the error mainly an offset, mainly a gain error, or both? | Both | The error is nonzero at 100 g, so there is an offset, and it grows with the load, so there is a gain error. |
| 2 | The scale reads 250 g. What is the corrected value? | 248.1 g | (250 − 0.7) / 1.005 = 248.06 g. |
| 3 | The scale reads 350 g. What is the corrected value? | 347.6 g | (350 − 0.7) / 1.005 = 347.56 g. |
| 4 | The scale reads 450 g. What is the corrected value? | 447.1 g | (450 − 0.7) / 1.005 = 447.06 g. |
| 5 | The scale reads 1200 g. Is the calibration valid here? | No, outside the range | The calibration points run from 100 g to 500 g, so a correction at 1200 g is an extrapolation that the data does not support. Calibrate with larger masses first. |

**Provenance:** The data are the chapter's illustrative kitchen-scale values. The least-squares offset and gain were computed with Python 3.11 and checked with `numpy.polyfit`. The sim labels the data "illustrative".

**Rules:** Corrected value = (reading − offset) / gain, using the least-squares values 0.7 g and 1.005 after the learner presses Show Least-Squares Line. The calibrated range is 100 g to 500 g inclusive. A reading inside the range is valid, and a reading outside it is not. A typed corrected value is correct when it is within 0.3 g of the model value.

**Learner Activity:**

1. The learner studies the five points and answers question 1 before touching the controls.
2. The learner changes the offset and gain and watches the line and the sum of squared gaps. The learner should notice that no offset alone, with the gain at 1.000, brings the sum below 2.8 g².
3. The learner presses Show Least-Squares Line. The controls move to 0.7 g and 1.005 and the sum shows 0.30 g².
4. The learner answers questions 2, 3, and 4 by typing a corrected value and pressing Check.
5. The learner answers question 5 by choosing Valid or Not valid.

**Feedback:** Five questions, fixed order, one attempt each, and the first attempt is the score. Correct: "Correct: <value>. <Why>". Incorrect: "Not quite: <Why>". A running count "Correct: n of 5" is shown. The summary says "Mastery reached" when the count is 4 or more, and otherwise says "Redo the correction steps and try again"; trying again restarts at question 1.

**Starting State:** The five calibration points on a plot of reading against reference, a line with offset 0.0 g and gain 1.000, the sum of squared gaps reading 27 g², and the question "Is the error mainly an offset, mainly a gain error, or both?"

**Chapter Anchors:** The five reference masses and readings (100/101, 200/202, 300/302, 400/403, 500/503 g), the fitted line (gain 1.005, offset 0.7 g), the corrections 503 → 499.8 g and 250 → 248.1 g, and the calibrated range of 100 to 500 g all appear in the chapter text.
```

## Related Resources

- [Chapter 13: Measurement, Uncertainty, and Calibration](../../chapters/13-measurement-uncertainty/index.md)
