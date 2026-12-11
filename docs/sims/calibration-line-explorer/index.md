---
title: "Calibration Line Explorer"
description: "Fit a calibration line to five kitchen-scale points by eye and by least squares, then use it in reverse to correct raw readings and decide where the calibration is valid."
image: /sims/calibration-line-explorer/calibration-line-explorer.png
og:image: /sims/calibration-line-explorer/calibration-line-explorer.png
status: built
library: p5.js
bloom_level: Apply
---

# Calibration Line Explorer

<iframe src="main.html" width="100%" height="616px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/calibration-line-explorer/main.html" width="100%" height="616px" scrolling="no"></iframe>
```

## Description

A kitchen scale was checked against five reference masses (illustrative values from the chapter):

| Reference mass (g) | 100 | 200 | 300 | 400 | 500 |
|---|---|---|---|---|---|
| Scale reading (g) | 101 | 202 | 302 | 403 | 503 |

The line *reading = gain × reference + offset* models the scale. Two sliders set the **offset** (−2.0 to +2.0 g) and the **gain** (0.980 to 1.020), and the sim shows the sum of squared gaps between the readings and the line. A plot of reading against reference cannot show gaps of 1 to 3 g on a 600 g scale, so a zoomed plot shows each reading minus its reference, with the line and the gaps drawn in orange and the calibrated range of 100 to 500 g shaded. On narrow screens only the zoomed plot appears.

At the defaults (offset 0.0 g, gain 1.000) the sum is 27.00 g². With the gain held at 1.000, no offset on the slider gets below 3.00 g² (the best offset, 2.2 g, would give 2.80 g²). **Show Least-Squares Line** sets the fitted values, gain 1.005 and offset 0.7 g, where the sum is 0.30 g², and draws that line dashed.

Five questions follow, in fixed order: the kind of error in the data, the corrected values for raw readings of 250, 350, and 450 g using \( \text{true} = (\text{reading} - \text{offset}) / \text{gain} \), and whether a 1200 g reading lies inside the calibrated range. The model corrections are 248.06, 347.56, and 447.06 g, and a typed value within 0.3 g counts as correct.

## How to Use

1. Study the five points and answer question 1 before touching the sliders: choose **Mainly offset**, **Mainly gain**, or **Both**, then press **Check**.
2. Move the **Offset** and **Gain** sliders and watch the line and the sum of squared gaps. Try to make the sum as small as you can.
3. Press **Show Least-Squares Line**. Questions 2 to 4 need it, because the corrections use its gain and offset.
4. For questions 2 to 4, type the corrected value in grams and press **Check** or Enter. For question 5, choose **Valid** or **Not valid** and press **Check**. Each question has one try.
5. The summary shows your count out of 5 and each question you missed. Mastery is 4 of 5. Press **Try again** to restart at question 1.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate corrected values for 3 raw kitchen-scale readings from a calibration line, each within 0.3 g, after naming the kind of error in the calibration data, and then decide whether a fourth reading lies inside the calibrated range.

**Time:** about 10 minutes.

**Activity:** Students answer question 1, then spend two minutes with the sliders trying to beat the least-squares sum, writing down their best offset and gain. After pressing Show Least-Squares Line they compute the three corrections by hand before typing them, and finish by running the chapter's least-squares Python program to confirm the gain and offset.

**Check for understanding:**

- With the gain fixed at 1.000, why can no offset bring the sum of squared gaps near 0.30 g²?
- A classmate corrects a 250 g reading as 1.005 × 250 + 0.7. What did they do wrong, and what value do they get?
- Why would averaging 100 readings at each reference mass not change the fitted gain and offset by much?

## References

- [Chapter 13: Calibration](../../chapters/13-measurement-uncertainty/index.md#calibration)
- [Chapter 13: Systematic Error](../../chapters/13-measurement-uncertainty/index.md#systematic-error)
- [Chapter 13: Reference Standard](../../chapters/13-measurement-uncertainty/index.md#reference-standard)
