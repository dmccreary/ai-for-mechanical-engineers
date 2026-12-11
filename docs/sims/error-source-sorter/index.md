---
title: "Error Source Sorter"
description: "Sort ten measurement situations into random error or systematic error by asking whether the error changes from reading to reading or repeats."
image: /sims/error-source-sorter/error-source-sorter.png
og:image: /sims/error-source-sorter/error-source-sorter.png
status: built
library: p5.js
bloom_level: Analyze
---

# Error Source Sorter

<iframe src="main.html" width="100%" height="452px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/error-source-sorter/main.html" width="100%" height="452px" scrolling="no"></iframe>
```

## Description

Ten measurement situations appear one at a time, in fixed order. For each one you decide which kind of error dominates:

- **Random error** changes unpredictably from one reading to the next and shows up as scatter. Averaging \( n \) readings shrinks it by \( \sqrt{n} \).
- **Systematic error** stays the same in size and direction every time. Averaging cannot remove it, and only a reference standard or a different method reveals it.

The situations include the chapter's kitchen scale reading 503 g on a certified 500 g mass, the eight potentiometer readings, the five caliper readings, and the 3.5% ultrasonic over-read from Chapter 12, plus a parallax habit, a caliper zero offset, hand timing, a stretched tape, motor noise on the ADC, and a mass placed on different spots of a scale pan. Items written for this exercise are labeled as illustrative. The key has five of each kind.

Several items look alike on the surface (identical readings, scattered readings, a constant shift), so the question that decides each one is: does the error change from reading to reading, or does it repeat?

## How to Use

1. Read the situation and the two definitions.
2. Click **Random** or **Systematic**, then press **Commit**. Only one try counts.
3. Read the feedback and the reason, then press **Next item**.
4. After item 10 the summary shows your count out of 10, your count for each kind, and each item you missed with its reason. Mastery is 8 of 10. Press **Try again** to restart at item 1.

## Lesson Plan

**Learning objective** (Analyze): The learner will distinguish random error from systematic error in each of 10 described measurement situations, with at least 8 of 10 correct on the first attempt.

**Time:** about 8 minutes.

**Activity:** Students sort all ten items alone. In pairs, they then pick one systematic item and one random item and write how they would detect each in the lab: what reference, second method, or repeated readings they would use, and what result would confirm the kind.

**Check for understanding:**

- Item 1 shows five identical readings. Why is a standard deviation of zero not evidence that the scale is accurate?
- Would taking 100 readings fix the parallax habit in item 3? What would fix it?
- The stretched tape in item 8 and the caliper zero offset in item 6 are both systematic. How does a gain error differ from an offset error as the measured length grows?

## References

- [Chapter 13: Random Error](../../chapters/13-measurement-uncertainty/index.md#random-error)
- [Chapter 13: Systematic Error](../../chapters/13-measurement-uncertainty/index.md#systematic-error)
- [Chapter 13: Reference Standard](../../chapters/13-measurement-uncertainty/index.md#reference-standard)
- [Chapter 13: Precision](../../chapters/13-measurement-uncertainty/index.md#precision)
