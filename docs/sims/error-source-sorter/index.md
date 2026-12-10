---
title: "Error Source Sorter"
description: "The learner will distinguish random error from systematic error in each of 10 described measurement situations, with at least 8 of 10 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# Error Source Sorter



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 13: Measurement, Uncertainty, and Calibration](../../chapters/13-measurement-uncertainty/index.md).

```text
Type: microsim
**sim-id:** error-source-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish random error from systematic error in each of 10 described measurement situations, with at least 8 of 10 correct on the first attempt.

**Prerequisites:** measurement, resolution, mean, standard deviation, random error, systematic error, parallax, reference standard (all defined in the chapter sections above this block).

**Evidence of Mastery:** For each situation the learner commits one kind, Random or Systematic, before the reason is shown. An answer is correct when it matches the Correct kind column in Content. Mastery is 8 of 10 correct on the first attempt. Reading the reason afterward is not evidence.

**Misconceptions:** (1) Taking more readings always makes a result more accurate. (2) A result with no scatter has no error. (3) Any error you cannot explain is random.

**Instructional Rationale:** Distinguishing (an Analyze verb) requires the learner to attribute each effect to its pattern across repeated readings, so the learner commits a kind before seeing the reason. The ten situations are a 5-and-5 mix, with three that look the same on the surface (identical readings, scattered readings, a constant shift), which forces the question "does the error change from reading to reading, or does it repeat?"

**Content:**

Each item shows one situation. The learner chooses Random or Systematic. The items are fixed in this order.

| # | Situation shown | Correct kind | Why (shown as feedback) |
|---|---|---|---|
| 1 | A kitchen scale reads 503, 503, 503, 503, 503 g on a certified 500 g mass. | Systematic | Every reading is pushed the same way by the same amount, so averaging leaves the +3 g error in place. |
| 2 | A Pico reads a potentiometer held still and prints 32752, 32768, 32784, 32768, 32752, 32800, 32768, 32784 counts. | Random | The readings scatter around a center with no pattern, so averaging more of them shrinks the error of the mean. |
| 3 | A student always reads a ruler with the eye off to one side of the mark, and every length comes out about 0.3 mm short. | Systematic | Parallax shifts every reading the same way, so more readings give the same shifted answer. |
| 4 | A caliper's jaws are squeezed with a different force each time, and five readings of one block are 41.27, 41.31, 41.25, 41.29, and 41.28 mm. | Random | The size of the squeeze changes unpredictably, so the readings scatter and the mean is better than any one reading. |
| 5 | An ultrasonic distance program assumes 343 m/s for the speed of sound, but the air is at 0 °C, so every distance reads about 3.5% high. | Systematic | The assumption is wrong by the same fraction every time, so only a corrected speed or a tape-measure check removes it. |
| 6 | A caliper shows 0.05 mm with its jaws closed, and every width is read 0.05 mm too large. | Systematic | A zero offset adds the same amount to every reading, so zeroing the caliper removes it and averaging does not. |
| 7 | A student times a swing by hand and records 1.92, 2.05, 1.98, 2.11, and 1.95 s. | Random | Reaction time varies from press to press with no pattern, so averaging reduces its effect. |
| 8 | A cloth tape has stretched, so every length reads 1% short. | Systematic | A gain error scales every reading by the same fraction, so repeating the measurement repeats the error. |
| 9 | A motor running nearby adds spikes of different sizes to the ADC readings at unpredictable moments. | Random | The size and timing of the spikes change from reading to reading, which is noise that averaging can reduce. |
| 10 | A 200 g mass is placed by hand on a different spot of the scale pan each time, and the readings are 199, 201, 200, 199, and 201 g. | Random | The spot changes without a pattern, so the reading scatters around a center. |

Five items are Systematic (1, 3, 5, 6, 8) and five are Random (2, 4, 7, 9, 10).

**Provenance:** Items 1 and 2 use the chapter's kitchen-scale and potentiometer examples. Item 4 uses the chapter's five caliper readings. Item 5 uses the 3.5% over-read stated in Chapter 12. Items 3, 6, 7, 8, 9, and 10 are written for this sim and the sim labels their numbers "illustrative".

**Rules:** An answer is correct when it matches the Correct kind column. Each item has exactly one correct kind. The score counts first commitments only, with no partial credit.

**Learner Activity:**

1. The learner reads the situation for item 1.
2. The learner chooses Random or Systematic and presses Commit.
3. The sim shows whether the answer was right and the Why sentence. The learner presses Next.
4. This repeats through item 10. A summary shows the count correct out of 10 and lists each missed item with its correct kind and Why sentence.

**Feedback:** Ten items, fixed order, one attempt each. Correct: "Correct: <kind>. <Why>". Incorrect: "Not quite: this is mainly a <kind> error. <Why>". A running count "Correct: n of 10" is shown. The summary says "Mastery reached" when the count is 8 or more, and otherwise says "Re-read the items you missed and try again"; trying again restarts at item 1.

**Starting State:** Item 1 with its situation, the two choices Random and Systematic, and the question "Does this error change from reading to reading, or does it repeat?"

**Chapter Anchors:** Random error scatters and averaging reduces it by the square root of the number of readings. Systematic error stays the same in size and direction and averaging cannot remove it. The kitchen-scale readings of 503 g on a 500 g mass, the five caliper readings, the eight potentiometer readings, the 3.5% ultrasonic over-read, the 0.05 mm zero offset, and the 1% stretched tape all appear in the chapter text.
```

## Related Resources

- [Chapter 13: Measurement, Uncertainty, and Calibration](../../chapters/13-measurement-uncertainty/index.md)
