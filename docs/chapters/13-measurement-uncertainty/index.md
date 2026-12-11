---
title: "Measurement, Uncertainty, and Calibration"
description: "How to measure well: resolution, accuracy, precision, random and systematic error, uncertainty and its propagation, calibration against a reference, noise and filtering, and a plan for an experiment with a prediction the data could prove wrong."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 17:58:56"
version: 1.11
---

# Measurement, Uncertainty, and Calibration

## Summary

This chapter teaches how to measure well: resolution, accuracy, precision, random and systematic error, uncertainty and its propagation, calibration against a reference, and noise. It ends with planning an experiment and writing a prediction that the data could prove wrong.

## Concepts Covered

This chapter covers the following 19 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Measurement | 96 |
| Measurement Resolution | 14 |
| Accuracy | 13 |
| Precision | 20 |
| Mean | 17 |
| Experimental Variable Control | 15 |
| Random Error | 18 |
| Systematic Error | 8 |
| Reference Standard | 3 |
| Experiment Plan | 14 |
| Standard Deviation | 15 |
| Measurement Uncertainty | 13 |
| Signal Noise | 2 |
| Simulation | 1 |
| Uncertainty Propagation | 1 |
| Calibration | 2 |
| Moving Average Filter | 1 |
| Sampling Rate | 2 |
| Falsifiable Prediction | 7 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Engineering, Units, and Estimation](../01-engineering-units-estimation/index.md)
- [Chapter 3: Framing Engineering Problems and Writing Prompts](../03-framing-problems-prompts/index.md)
- [Chapter 5: Verifying AI Output](../05-verifying-ai-output/index.md)
- [Chapter 7: Python Fundamentals with Thonny](../07-python-fundamentals/index.md)
- [Chapter 9: Mechanics Models Checked with AI](../09-mechanics-models-ai/index.md)
- [Chapter 10: Raspberry Pi Pico and MicroPython](../10-pico-micropython/index.md)
- [Chapter 11: Electricity and Circuit Safety](../11-electricity-circuit-safety/index.md)

!!! mascot-welcome "Put a Number on Your Doubt"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Every sensor in your kit is a little bit wrong, and this chapter teaches you to say how much. By the end you will report a result as a value, a unit, and an uncertainty, calibrate a scale against a trusted reference, and write a prediction that your own data can prove wrong. Trust, then measure!

Chapter 10 said the ADC flickers. Chapter 11 said a meter reading of 327 Ω on a "330 Ω" part is fine. Chapter 12 said the chip's temperature sensor is good to only a few degrees. Each time, the book promised that this chapter would show what to do about it.

Three instruments run through the chapter: a ruler and calipers, a kitchen scale, and the Pico's ADC. The numbers in the worked examples are illustrative values chosen to be easy to follow, not records from a particular device, and every calculation was checked with Python. Your own readings will differ, and yours are the ones that count. The course loop applies as always: predict the reading, ask an assistant for help, check its answer, measure, and explain the gap.

## What a Measurement Is

A **measurement** is the process of comparing a physical quantity with a reference unit to produce a value, a unit, and a statement of how far to trust the value. The last part is the one beginners leave out. A measurement result is never the true value of the quantity. It is an estimate of it, and a complete result says how good the estimate is.

Chapter 1 used significant figures as a rough hint about how well a number is known. This chapter replaces the hint with an explicit number. A complete result has five parts.

| Part | The question it answers | Example |
|---|---|---|
| Quantity | What was measured? | Width of a 3D-printed block |
| Value | How big was it? | 41.28 |
| Unit | Compared with what? | mm |
| Uncertainty | How far can we trust the value? | ± 0.02 mm |
| Method and conditions | How was it measured? | Zeroed digital caliper, same jaw pressure each time |

The method matters because a different method can give a different answer. A calculation such as Chapter 12's predicted echo time is not a measurement, because nothing was compared with a reference. A prediction becomes a test only when a measurement meets it.

**Worked example.** A 3D-printed block was designed to be 41.00 mm wide in CAD. You measure it two ways. The companion book's section on [metrology and calipers](https://dmccreary.github.io/3d-printing-course/chapters/11-dfam-and-metrology/#measuring-what-you-made-introduction-to-metrology) covers [caliper technique](https://dmccreary.github.io/3d-printing-course/chapters/11-dfam-and-metrology/#calipers), including zeroing the jaws before each session, so we use it and move on to the numbers.

**Step 1: Ruler.** A steel ruler is marked every 1 mm. The block's edge falls just past the 41 mm mark and clearly before the 42 mm mark. You write 41 mm, and because you cannot see finer than the marks, you claim only that the width lies between 40.5 and 41.5 mm.

**Step 2: Caliper.** A digital caliper, zeroed with its jaws closed, shows 41.27 mm.

**Step 3: Check agreement.** The caliper value lies inside the ruler's range, so the two tools agree. The caliper says much more.

**Step 4: Compare with the design.** The gap between 41.27 mm and the design value of 41.00 mm is 0.27 mm. That gap is smaller than the ruler's 0.5 mm half-range, so the ruler cannot see it. The caliper can. Choose the tool by the size of the difference you must detect.

### Measurement Resolution

**Measurement resolution** is the smallest change in a quantity that an instrument can show. For a marked scale it is the spacing between marks, and for a digital display it is the last digit's step. The ruler above has a resolution of 1 mm. Many digital calipers show 0.01 mm, and a typical kitchen scale shows 1 g, so check your own tools.

The Pico's ADC has its own resolution. Chapter 10 said the converter measures 12 bits, which is 4096 steps over 3.3 V, so one step is

\[ \frac{3.3\ \text{V}}{4096} = 0.806\ \text{mV} \]

and MicroPython's `read_u16()` reports whole steps as multiples of about 16 counts. The onboard temperature sensor in Chapter 12 falls 1.721 mV per °C, so one converter step is \( 0.806 / 1.721 = 0.47\ \text{°C} \). That is the "half-degree steps" Chapter 12 predicted.

A display rounds. If a scale shows 503 g, the true reading was somewhere within half a step of 503 g. This book's convention is that the uncertainty from resolution is **plus or minus half of one step**: ± 0.5 mm for the ruler, ± 0.005 mm for the 0.01 mm caliper, ± 0.5 g for the kitchen scale, and ± 0.23 °C for the chip sensor. A reading such as 24.3 °C from that sensor claims a tenth of a degree that its steps cannot deliver, which is false precision.

!!! mascot-warning "More Digits Are Not More Accuracy"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A display with more digits is a finer ruler, not a truer one. Resolution is one line on a data sheet and accuracy is another, so read both and drop any digit smaller than the accuracy.

## Describing Repeated Readings

Measure the same thing several times and the readings differ a little. Two numbers summarize them: where they center and how far they spread.

### Mean

The **mean** is the sum of the readings divided by how many there are. It estimates the value that the readings scatter around.

#### Mean of Repeated Readings

\[ \bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n} \]

where:

- \( \bar{x} \) is the mean, in the same unit as the readings
- \( x_i \) is the \( i \)th reading
- \( n \) is the number of readings

**Worked example.** You hold a potentiometer still and take 8 ADC readings: 32752, 32768, 32784, 32768, 32752, 32800, 32768, 32784 counts. They sum to 262176 counts, so \( \bar{x} = 262176 / 8 = 32772.0 \) counts. The mean sits among the readings and none of the readings equals it, which is normal. In Python it is `sum(readings) / len(readings)`, the same average as Chapter 7's list example. The mean tells you where the readings center. It tells you nothing about how scattered they are, so it never travels alone.

### Standard Deviation

The **standard deviation** is a number that describes how far readings typically fall from their mean. A small standard deviation means the readings cluster tightly, and a large one means they scatter widely. This book uses the **sample standard deviation**, which divides by \( n - 1 \), because a set of repeated readings is a small sample of all the readings you could take.

#### Sample Standard Deviation

\[ s = \sqrt{\frac{(x_1 - \bar{x})^2 + (x_2 - \bar{x})^2 + \dots + (x_n - \bar{x})^2}{n - 1}} \]

where:

- \( s \) is the sample standard deviation, in the same unit as the readings
- \( x_i \) is the \( i \)th reading and \( \bar{x} \) is the mean
- \( n \) is the number of readings

The \( n - 1 \) corrects for the fact that you computed the mean from the same readings, which pulls them slightly closer to it than to the unknown true center. The version that divides by \( n \) is the population standard deviation, meant for data that is the whole set and not a sample. For 5 readings it comes out about 11% smaller than \( s \), so the choice matters.

**Worked example.** Five caliper readings of the block width are 41.27, 41.31, 41.25, 41.29, and 41.28 mm.

| Reading \( x_i \) (mm) | Deviation \( x_i - \bar{x} \) (mm) | Squared deviation (mm²) |
|---|---|---|
| 41.27 | −0.01 | 0.0001 |
| 41.31 | +0.03 | 0.0009 |
| 41.25 | −0.03 | 0.0009 |
| 41.29 | +0.01 | 0.0001 |
| 41.28 | 0.00 | 0.0000 |

The mean is 41.28 mm, and the squared deviations sum to 0.0020 mm². Then \( s = \sqrt{0.0020 / 4} = \sqrt{0.0005} = 0.022 \) mm. For the 8 potentiometer readings above, the squared deviations sum to 1920 counts², so \( s = \sqrt{1920 / 7} = 16.6 \) counts, which is about one converter step. Five of the 8 readings fall within one standard deviation of the mean, and roughly two thirds is typical for bell-shaped scatter.

!!! mascot-encourage "The Formula Looks Worse Than It Is"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If the standard deviation formula looks like a wall of symbols, you are in good company, because most people need two passes. You already averaged a list in Chapter 7, and this is the same loop with one extra column. Work the five caliper readings by hand once, then let Python do every later one.

### Precision

**Precision** is how closely repeated measurements of the same quantity agree with one another. The standard deviation measures it: a smaller \( s \) means higher precision. Precision is measured under unchanged conditions, with the same instrument, the same person, the same place, and a short time between readings. In that setting engineers also call it **repeatability**.

**Worked example.** You place a certified 500 g mass on a kitchen scale five times and read 503, 503, 503, 503, and 503 g. The mean is 503 g and \( s = 0 \) g. Is the scale perfectly precise? No. The scale rounds to whole grams, so a scatter smaller than 1 g is hidden by the display. A standard deviation of zero says the scatter is below the resolution, not that no scatter exists. The caliper's \( s = 0.022 \) mm is a more honest picture, because that display is fine enough to show the scatter.

## Comparing a Result with the Truth

Precision needs only the readings. The next three ideas need something outside them.

### Reference Standard

A **reference standard** is an object or instrument whose value is known with a much smaller uncertainty than the instrument you are testing. A common rule of thumb is that the reference should be at least four times better than the instrument it checks, so check how yours is rated.

Examples are a gauge block for lengths, a certified mass for scales, and a reference thermometer with a calibration certificate. A multimeter can serve as the reference for a Pico pin voltage when its stated accuracy is far better than the ADC's.

**Worked example.** A caliper claims ± 0.02 mm, so the reference needs to be within ± 0.005 mm or better. A hypothetical gauge block rated at ± 0.002 mm passes with a ratio of 10. The table checks four other candidates.

| Instrument under test | Candidate reference | Usable? | Reason |
|---|---|---|---|
| Caliper | A 3D-printed cube measured with that same caliper | No | The test is circular, since the caliper checks itself |
| Kitchen scale | A sealed 500 g lab mass from a calibrated set | Yes | Its uncertainty is far below the scale's 0.5 g half-step |
| Pico ADC | A multimeter read at the same pin | Yes, if its accuracy is far better | Compare the meter's accuracy line with the ADC's in the data sheets, not the display digits |
| Any sensor | An assistant's statement of the sensor's accuracy | No | A claim is not a reference. Use the data sheet and a measurement |

A data sheet's *typical* value is also not a reference. It describes a batch of parts, not yours.

### Accuracy

**Accuracy** is how close a measurement is to the reference value of the quantity. For a set of readings, use the mean. The signed difference is the *error*.

#### Error and Percent Error

\[ e = \bar{x} - x_{\text{ref}} \qquad\qquad \%\,e = \frac{e}{x_{\text{ref}}} \times 100\% \]

where:

- \( e \) is the error, in the unit of the quantity
- \( \bar{x} \) is the mean of the readings
- \( x_{\text{ref}} \) is the value of the reference standard

**Worked example.** The scale read 503 g on the 500 g reference, so \( e = 503 - 500 = +3 \) g and the percent error is \( 3 / 500 = 0.6\% \). The scale is precise to the limit of its display but not accurate. The table shows all four combinations with five readings of the same 500 g reference each. Here "accurate" means \( |e| \le 1 \) g and "precise" means \( s \le 1 \) g, thresholds chosen for this table.

| Readings (g) | Mean (g) | \( s \) (g) | Error (g) | Accurate? | Precise? |
|---|---|---|---|---|---|
| 500, 500, 501, 500, 499 | 500.0 | 0.7 | 0.0 | Yes | Yes |
| 503, 503, 503, 503, 503 | 503.0 | 0.0 | +3.0 | No | Yes |
| 494, 506, 499, 503, 498 | 500.0 | 4.6 | 0.0 | Yes | No |
| 509, 497, 512, 506, 511 | 507.0 | 6.0 | +7.0 | No | No |

The robot arm book uses the same four boxes for the landing points of a gripper. Read its definitions of [repeatability](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/#repeatability) and [accuracy](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/#accuracy), and classify its four target sets in the [Accuracy and Repeatability Targets](https://dmccreary.github.io/robot-arm/sims/accuracy-repeatability-targets/) MicroSim. Its two-dimensional targets are the same idea as our one-dimensional readings.

!!! mascot-thinking "Only One of These Is Free"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Notice the asymmetry. Your readings alone reveal how precise you are, but they can never reveal how accurate you are, because that needs something outside them. That is why a reference standard is not optional.

### Random Error

**Random error** is the part of a measurement error that changes unpredictably from one reading to the next. Causes include electrical noise, a slightly different squeeze on the caliper jaws, vibration, and a ruler reading judged between two marks. Random error shows up as scatter, so the standard deviation measures it.

Averaging helps. The mean of \( n \) readings is less scattered than a single reading, by a factor of \( \sqrt{n} \). The scatter of the mean is called the **standard error of the mean**.

#### Standard Error of the Mean

\[ u_{\text{SEM}} = \frac{s}{\sqrt{n}} \]

where:

- \( u_{\text{SEM}} \) is the standard error of the mean, in the unit of the readings
- \( s \) is the sample standard deviation
- \( n \) is the number of readings

**Worked example.** The 8 potentiometer readings have \( s = 16.6 \) counts, so \( u_{\text{SEM}} = 16.6 / \sqrt{8} = 5.9 \) counts. To halve that you need four times as many readings, because \( \sqrt{4} = 2 \). With 32 readings and the same \( s \), \( u_{\text{SEM}} = 16.6 / \sqrt{32} = 2.9 \) counts. Returns shrink fast: going from 8 to 32 readings halves the uncertainty, and halving it again needs 128.

### Systematic Error

**Systematic error** is the part of a measurement error that stays the same in size and direction every time. Typical causes are a zero offset, such as a caliper that reads 0.05 mm with its jaws closed, and a gain error, such as a stretched cloth tape that reads every length 1% short. **Parallax**, reading a scale from the side so the mark appears shifted, is a third. A wrong assumption, such as Chapter 12's fixed 343 m/s speed of sound in cold air, is a fourth.

Averaging cannot remove a systematic error, because every reading carries the same push. The only ways to find one are to compare with a reference standard or to measure the same quantity by a different method.

**Worked example.** The kitchen scale was checked at five reference masses. The errors are the reading minus the reference, in grams.

| Reference mass (g) | 100 | 200 | 300 | 400 | 500 |
|---|---|---|---|---|---|
| Scale reading (g) | 101 | 202 | 302 | 403 | 503 |
| Error (g) | +1 | +2 | +2 | +3 | +3 |

The error is never zero and it grows with the load, so the scale has both an offset and a gain error. Reading each mass 100 times would not change a thing, because the scatter is already below 1 g. The error would still be +3 g at 500 g. Only a correction can remove it, and the Calibration section builds one from these same numbers.

The next simulation gives you ten situations and asks which kind of error dominates each.

#### Diagram: Error Source Sorter

<iframe src="../../sims/error-source-sorter/main.html" width="100%" height="452px" scrolling="no"></iframe>

[Run Error Source Sorter Fullscreen](../../sims/error-source-sorter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Error Source Sorter</summary>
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
</details>

## Quoting a Result with Its Uncertainty

### Measurement Uncertainty

**Measurement uncertainty** is a range around a measured value within which the true value is expected to lie, written as a plus-or-minus number. An uncertainty of ± 0.02 mm does not say "I made a mistake of 0.02 mm". It says how well this method can know the value.

Three sources feed it. The scatter of the readings gives the standard error of the mean. The resolution gives half a step. The instrument's own accuracy, from its data sheet or its calibration, gives a third number. Independent sources combine like the sides of a right triangle, by squares:

#### Combined Uncertainty

\[ u_c = \sqrt{u_{\text{SEM}}^2 + u_{\text{res}}^2 + u_{\text{inst}}^2} \]

where:

- \( u_c \) is the combined uncertainty, in the unit of the quantity
- \( u_{\text{SEM}} \) is the standard error of the mean
- \( u_{\text{res}} \) is half a resolution step
- \( u_{\text{inst}} \) is the instrument's stated accuracy, or 0 if none is given

These are the conventions this book uses everywhere:

- Standard deviation means the **sample** standard deviation, with \( n - 1 \).
- The statistical uncertainty of a mean is \( s / \sqrt{n} \).
- Resolution contributes half a step.
- Sources combine by squares, as above. Formal metrology refines this, but it is a sound first-year method.
- Round the uncertainty to one significant figure, or two if its first digit is 1, then round the value to the same decimal place.
- Two results agree when they differ by less than twice their combined uncertainty. This is a common rule of thumb for bell-shaped scatter.

**Worked example.** For the five caliper readings, \( s = 0.0224 \) mm and \( u_{\text{SEM}} = 0.0224 / \sqrt{5} = 0.0100 \) mm. The resolution gives \( u_{\text{res}} = 0.005 \) mm. The companion book gives a typical digital-caliper accuracy of ± 0.02 mm, and your caliper's manual may differ, so use \( u_{\text{inst}} = 0.02 \) mm.

\[ u_c = \sqrt{0.0100^2 + 0.005^2 + 0.02^2} = 0.0229\ \text{mm} \]

Rounded to one significant figure, the result is **41.28 ± 0.02 mm**. The instrument term dominates. With 100 readings, \( u_{\text{SEM}} \) would shrink to 0.0022 mm but \( u_c \) would stay at 0.021 mm. More readings cannot beat the instrument, and only a better instrument or a calibration can.

A reference standard carries its own uncertainty, which adds into \( u_c \) when you compare against it. The uncertainty also leaves out any systematic error you have not found. That is why it comes after the reference check and not instead of it.

Assistants compute these numbers quickly, and they sometimes use a different convention without saying so. In Python, `numpy.std` divides by \( n \) by default, which is the population version. For the five caliper readings it prints 0.0200 mm while the sample version, `numpy.std(x, ddof=1)` or `statistics.stdev`, prints 0.0224 mm.

!!! mascot-warning "Which Standard Deviation Did It Use?"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A standard deviation from an assistant or a library may divide by \( n \) and not \( n - 1 \), and nothing in the printed number says which. Ask for the sample version by name, and confirm it by working the first five readings by hand as in the table above.

### Uncertainty Propagation

**Uncertainty propagation** is the calculation of how the uncertainties of measured inputs carry through a formula into the uncertainty of the result. For a result made by multiplying and dividing measured quantities, the relative uncertainties combine by squares.

#### Propagation for Products and Quotients

\[ \frac{u_q}{|q|} = \sqrt{\left(\frac{u_x}{x}\right)^2 + \left(\frac{u_y}{y}\right)^2} \]

where:

- \( q \) is the result, such as \( q = x\,y \) or \( q = x/y \)
- \( x \) and \( y \) are the measured inputs, and \( u_x \) and \( u_y \) are their uncertainties
- \( u_q \) is the uncertainty of the result

The rule extends to more inputs, one squared term each. A constant such as \( g = 9.81 \) m/s² is treated as exact here. For sums and differences, add the absolute uncertainties by squares instead.

**Worked example.** Chapter 1's marker-arm torque is \( \tau = m\,g\,d \) with \( m = 20 \) g and \( d = 150 \) mm. The kitchen scale's half-step is 0.5 g, which is 2.5% of 20 g. The ruler's half-step is 0.5 mm, which is 0.33% of 150 mm. The relative uncertainty of the torque is \( \sqrt{0.025^2 + 0.0033^2} = 0.025 \), or 2.5%. Then \( \tau = 0.0294 \) N·m has \( u_\tau = 0.0007 \) N·m, so \( \tau = 0.0294 \pm 0.0007 \) N·m. The scale dominates.

!!! mascot-tip "Weigh Ten at Once"
    ![Gage tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    When a quantity is small next to the instrument's step, measure many identical items together and divide. Ten markers weigh 200 g, so the same 0.5 g half-step is 0.25% of the total and the torque uncertainty falls to about 0.0001 N·m.

The next simulation lets you turn three sets of readings into reported results.

#### Diagram: Measurement Result Builder

<iframe src="../../sims/measurement-result-builder/main.html" width="100%" height="567px" scrolling="no"></iframe>

[Run Measurement Result Builder Fullscreen](../../sims/measurement-result-builder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Measurement Result Builder</summary>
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
</details>

## Calibration

**Calibration** is the process of comparing an instrument with a reference standard across its range, then using the comparison to correct the instrument's readings. It finds and removes systematic error. It does nothing about random error, which stays, and the calibration's own leftover uncertainty adds to \( u_c \).

The steps are the same for every instrument.

1. Choose a reference standard that is at least four times better than the instrument.
2. Measure the reference at several points spread across the range you plan to use, such as 100 g to 500 g.
3. Fit a straight line to the instrument readings against the reference values. A *least-squares line* is the line that makes the squared gaps smallest, and Chapter 14 explains the fit and its residuals.
4. Invert the line and apply it to every later reading.
5. Check the correction at a reference value you did not use in the fit, and record the date and conditions.

Chapter 11 called the line a transducer equation, \( V = kx + b \), and promised that calibration would replace the data-sheet \( k \) and \( b \) with your own. For the kitchen scale the line is *reading = gain × true + offset*, so the correction is \( \text{true} = (\text{reading} - \text{offset}) / \text{gain} \).

**Worked example.** The five kitchen-scale points from the Systematic Error section are the data. The program below stores the reference masses and readings, finds the slope and offset with the least-squares sums, and defines a function that applies the inverse. It runs in Thonny on your computer or on a Pico, because it uses only arithmetic.

```python
ref_g = [100, 200, 300, 400, 500]
reading_g = [101, 202, 302, 403, 503]

n = len(ref_g)
mean_ref = sum(ref_g) / n
mean_reading = sum(reading_g) / n

num = 0
den = 0
for r, y in zip(ref_g, reading_g):
    num += (r - mean_ref) * (y - mean_reading)
    den += (r - mean_ref) ** 2

slope = num / den
offset_g = mean_reading - slope * mean_ref


def corrected_g(reading):
    return (reading - offset_g) / slope


print("slope =", round(slope, 3), "offset =", round(offset_g, 2), "g")
print("reading 503 ->", round(corrected_g(503), 1), "g")
print("reading 250 ->", round(corrected_g(250), 1), "g")
```

Running it in Python 3.11 prints a slope of 1.005 and an offset of 0.7 g, so the scale reads \( 1.005 \times \text{true} + 0.7 \) g. A reading of 503 g corrects to 499.8 g, and a reading of 250 g corrects to 248.1 g. The gaps between the points and the line are at most 0.3 g, which is below the scale's 0.5 g half-step, so a straight line describes this scale as finely as its display can show. Confirm the 248.1 g with a reference near 250 g that was not in the fit.

The calibration holds only inside the 100 to 500 g range and only for conditions like those of the test, which is Chapter 9's validity-range lesson applied to an instrument. A reading of 1200 g is outside it. The companion book's [Calibration and Measurement](https://dmccreary.github.io/3d-printing-course/sims/calibration-measurement-sim/) MicroSim practices the same idea on a printed calibration cube.

Earlier chapters promised three more calibrations. Each follows the five steps with a different reference.

| Instrument | Reference | Points to take | What to record |
|---|---|---|---|
| Pico ADC on GP26 (Chapter 10) | A [multimeter](https://dmccreary.github.io/learning-micropython/chapters/05-electronics-fundamentals/#the-multimeter-your-best-debugging-tool) at the pin | 5 knob positions from 0 V to 3.3 V | Converted volts from the program against meter volts |
| Onboard temperature sensor (Chapter 12) | A reference thermometer taped beside the board | 2 or more temperatures, waiting the same time at each | Chip reading against reference, and the wait |
| Load cell (Chapter 12) | Known masses, with force = mass × 9.81 | 4 or more masses from empty to near full scale | Amplifier counts against force in N |

The next simulation lets you fit the scale's line by eye and then use it.

#### Diagram: Calibration Line Explorer

<iframe src="../../sims/calibration-line-explorer/main.html" width="100%" height="616px" scrolling="no"></iframe>

[Run Calibration Line Explorer Fullscreen](../../sims/calibration-line-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Calibration Line Explorer</summary>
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
</details>

## Noise, Sampling, and Filtering

**Signal noise** is an unwanted, unpredictable variation added to a sensor's signal by its electronics or its surroundings. It is the main cause of random error in a Pico reading. You measure it by holding the quantity still and taking the standard deviation of the readings.

The **sampling rate** is the number of readings taken per second, in hertz (Hz). A loop that reads, then calls `time.sleep_ms(10)`, samples a little under 100 Hz, because the read itself takes time. A higher rate gives more readings to average in the same time. A rate that is too low misses fast changes, and a common rule of thumb is to sample at least twice as fast as the fastest change you want to see.

A **moving average filter** replaces each reading with the mean of the most recent \( N \) readings, where \( N \) is the window. For noise that varies independently from reading to reading, the scatter falls by about \( \sqrt{N} \). The price is delay: a sudden change reaches the filter's output gradually, over about \( N \) readings. The filter also cannot fix a systematic error, since every reading carries it.

A **simulation** is a program that imitates a system with rules and random numbers, so you can see what outcomes are likely before you measure. The program below simulates 2000 readings of a constant 32768 counts with bell-shaped noise of standard deviation 16 counts, then applies windows of 4 and 16 to it. The `seed` line makes every run repeatable. It runs in Thonny on a computer, because it uses `random.gauss`, which standard Python has and MicroPython may not. The `moving_average` function is plain Python that you can copy to the Pico.

```python
import random
import math

random.seed(13)

TRUE_COUNTS = 32768
NOISE_SD_COUNTS = 16
N_READINGS = 2000


def sample_sd(values):
    mean = sum(values) / len(values)
    total = sum((v - mean) ** 2 for v in values)
    return math.sqrt(total / (len(values) - 1))


def moving_average(values, window):
    averages = []
    for i in range(window - 1, len(values)):
        chunk = values[i - window + 1 : i + 1]
        averages.append(sum(chunk) / window)
    return averages


readings = [random.gauss(TRUE_COUNTS, NOISE_SD_COUNTS) for _ in range(N_READINGS)]
print("raw SD:", round(sample_sd(readings), 1), "counts")

for window in (4, 16):
    smoothed = moving_average(readings, window)
    print("window", window, "SD:", round(sample_sd(smoothed), 1), "counts")

step_input = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1]
print("step input:", step_input)
print("window 5 output:", moving_average(step_input, 5))
```

Running it in Python 3.11 prints a raw SD of 16.2 counts, then 8.4 counts for a window of 4 and 4.4 counts for a window of 16. Those are roughly one half and one quarter, as the square-root rule predicts. The step test shows the delay: a jump from 0 to 1 reaches the output as 0.0, 0.2, 0.4, 0.6, 0.8, and 1.0, taking 5 readings to arrive. The simulation models the noise. It does not replace measuring your own board.

Now measure the real noise. The program below reads the potentiometer on GP26 50 times, 10 ms apart, then computes the mean, the sample standard deviation, and the standard error of the mean by hand. It uses `math.sqrt` because the standard firmware does not include the `statistics` module, so check yours. Wire the potentiometer as in Chapter 10, with its outer legs on `3V3(OUT)` and `AGND` and its wiper on GP26, and never put more than 3.3 V on the pin. It runs on the original Pico and on the Pico 2 W.

```python
from machine import Pin, ADC
import time
import math

pot = ADC(Pin(26))
SAMPLES = 50
INTERVAL_MS = 10


def mean_and_sd(values):
    n = len(values)
    mean = sum(values) / n
    total = 0
    for v in values:
        total += (v - mean) ** 2
    return mean, math.sqrt(total / (n - 1))


readings = []
for _ in range(SAMPLES):
    readings.append(pot.read_u16())
    time.sleep_ms(INTERVAL_MS)

mean_counts, sd_counts = mean_and_sd(readings)
sem_counts = sd_counts / math.sqrt(SAMPLES)
print("n =", SAMPLES)
print("mean =", round(mean_counts, 1), "counts")
print("SD =", round(sd_counts, 1), "counts")
print("SEM =", round(sem_counts, 1), "counts")
```

Predict before you run it. Hold the knob still. The mean should sit near the knob's position, and a reasonable prediction for the standard deviation is about one converter step (16 counts) to a few steps. That is a prediction to test, not a fact about your board. The SEM should be about \( s / \sqrt{50} \), or \( s / 7.1 \). Then turn the knob a little and rerun to see the mean move while the SD stays similar. To test the filter on your own data, copy `moving_average` into the program and apply it to `readings`.

When you ask an assistant to write this program, name the board and the convention, as in this prompt. "I am using a Raspberry Pi Pico 2 W running MicroPython. Write a program that reads a potentiometer on ADC pin GP26 50 times at about 100 Hz and prints the mean, the sample standard deviation (divide by n minus 1), and the standard error of the mean, in counts. Do not import the statistics module." Then check the reply for a divide by `n - 1`, a `sleep_ms` that gives the right rate, and units in every printed line.

## Planning a Measurement You Can Trust

A careless measurement answers a different question than the one you asked. The last three concepts are how you keep that from happening.

### Experimental Variable Control

**Experimental variable control** is the practice of changing one quantity on purpose and holding every other quantity that could affect the result constant. The quantity you change is the *independent variable*. The quantity you measure in response is the *dependent variable*. Every quantity you hold fixed is a *controlled variable*. If you change two things at once, you cannot say which one caused a difference. Chapter 12's fault isolation rule, one change at a time, is the same discipline.

**Worked example.** The question is whether the block's width varies along its length. The plan below separates the variables.

| Role | Quantity | How it is handled |
|---|---|---|
| Independent | Position along the length | Three positions: near the left end, the middle, near the right end |
| Dependent | Width of the block | Read from the caliper, in mm |
| Controlled | Caliper, block, orientation, jaw pressure, operator | One caliper, zeroed before each set, the same block, the same technique |
| Recorded, not controlled | Room temperature, time of day | Written in the notebook, because plastic parts change size a little with temperature |

If the left end were measured with one caliper and the right end with another, a difference of 0.05 mm could come from the part or from the tools, and you could not tell which.

### Experiment Plan

An **experiment plan** is a written description of what you will measure and how, made before you take any data. It forces you to make the decisions that careless work leaves to chance. A usable plan contains the question, the prediction, the variables, the instrument and its resolution, the number of readings and why, the procedure, a table to record into, and the calculations you will run on the data.

**Worked example.** The plan for the block question is below. The five readings per position come from the pilot standard deviation of 0.022 mm, which gives a standard error of 0.010 mm, small enough to see a difference of 0.05 mm.

| Plan element | Entry |
|---|---|
| Question | Does the block's width differ between the left end, the middle, and the right end? |
| Prediction | The three means will agree within twice their combined uncertainty, because the printer's motion is the same along the length. |
| Variables | As in the table above |
| Instrument | Digital caliper, resolution 0.01 mm, zeroed before each position |
| Readings | 5 at each position, 15 in all, closing and reopening the jaws between readings |
| Record | Position, reading in mm, room temperature in °C, in a table in the notebook |
| Analysis | Mean, sample SD, standard error, and combined uncertainty for each position, then compare the means with the agreement rule |

An assistant can draft a plan like this quickly. It cannot know your equipment, so check its draft against the table. Look for a numeric prediction, named controlled variables, a stated number of readings, and a calculation you can run.

### Falsifiable Prediction

A **falsifiable prediction** is a prediction with a number, a tolerance, and a stated result that would prove it wrong. "The print will be accurate" cannot fail, so it teaches nothing. "The width will be 41.00 mm, within 0.10 mm" can fail, and a failure tells you something.

**Worked example.** Before measuring, you predict 41.00 ± 0.10 mm for the printed width, from the CAD value and the tolerance of earlier prints. The rule is written down first: the prediction is falsified if the gap between the measured mean and 41.00 mm is larger than the tolerance plus twice the combined uncertainty, which is \( 0.10 + 2 \times 0.0229 = 0.146 \) mm.

The measurement gives 41.28 ± 0.02 mm. The gap is 0.28 mm, which is larger than 0.146 mm, so the prediction is falsified. The failure is informative. A zeroed caliper, a small uncertainty, and a consistent set of readings point to the part being larger than the CAD, not to a measuring error. The next step is to change one variable, such as the print orientation, and measure again.

!!! mascot-thinking "A Prediction That Cannot Lose Teaches Nothing"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Think of a falsifiable prediction as a bet you place before looking. If you are allowed to explain any outcome afterward, you have learned nothing from the data.

An assistant can suggest which variable to try next. Ask it for a prediction with a number, a tolerance, and the result that would falsify it, and treat the answer as a claim. Your measurement decides whether it was right.

!!! mascot-celebration "You Can Now Say How Much to Trust a Number"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now turn repeated readings into a mean, a sample standard deviation, and a combined uncertainty, calibrate an instrument against a reference with a fitted line, and write a prediction your own measurement can prove wrong. That is the habit that separates a reading from a result.

## Key Takeaways

- A **measurement** is a value, a unit, and an uncertainty, plus the method. A prediction becomes a test only when a measurement meets it.
- **Resolution** is the smallest step a display shows, and this book uses half a step as its uncertainty. More digits do not mean more accuracy.
- The **mean** estimates the center and the **sample standard deviation** (divide by \( n - 1 \)) estimates the scatter. Check which version an assistant or library used.
- **Precision** is agreement among repeated readings, and **accuracy** is closeness to a **reference standard**. Precision needs only the readings. Accuracy needs something outside them.
- **Random error** scatters and shrinks as \( 1/\sqrt{n} \) when you average. **Systematic error** repeats, and averaging cannot remove it.
- **Measurement uncertainty** combines the standard error of the mean, half a resolution step, and the instrument accuracy by squares. Round the uncertainty to one significant figure, or two if the first digit is 1, and the value to match.
- **Uncertainty propagation** for products adds relative uncertainties by squares. Weigh ten identical items and divide when one is small next to the scale's step.
- **Calibration** fits a line to readings against a reference, then inverts it. It removes systematic error only inside the range tested.
- **Signal noise** is random variation you measure with a standard deviation. A higher **sampling rate** gives more readings to average, and a **moving average filter** of window \( N \) cuts noise by about \( \sqrt{N} \) at the cost of delay.
- A **simulation** shows what noise should do, and your own measurement decides what it does.
- Control every variable but one, write an **experiment plan** before taking data, and state a **falsifiable prediction** with a tolerance and a rule that would prove it wrong.
