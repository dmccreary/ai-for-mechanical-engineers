---
title: "Logging, Plotting, and Comparing Predictions"
description: "How to log data to a CSV file on a Pico and on a computer, plot it honestly with units and error bars, fit a line and read its residuals, and compare a model's prediction with measured data by separating the sources of the gap."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 18:12:37"
version: 1.11
---

# Logging, Plotting, and Comparing Predictions

## Summary

This chapter teaches students to log data to a CSV file, plot it with clear axes and units, add error bars, fit a line, and examine residuals and outliers. It closes with the predict, measure, explain loop: comparing a model with the data and naming the sources of the gap.

## Concepts Covered

This chapter covers the following 13 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| CSV File | 15 |
| Data Plot | 14 |
| Axis Labels and Units | 2 |
| Error Bars | 4 |
| Linear Fit | 3 |
| Outlier | 1 |
| Data Logging | 1 |
| Fit Residuals | 1 |
| AI-Assisted Data Analysis | 1 |
| Misleading Plot | 1 |
| Model vs Measurement Gap | 6 |
| Error Source Analysis | 5 |
| Predict-Measure-Explain Loop | 4 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Engineering, Units, and Estimation](../01-engineering-units-estimation/index.md)
- [Chapter 5: Verifying AI Output](../05-verifying-ai-output/index.md)
- [Chapter 7: Python Fundamentals with Thonny](../07-python-fundamentals/index.md)
- [Chapter 8: Errors, AI-Generated Code, and Debugging](../08-errors-ai-code-debugging/index.md)
- [Chapter 9: Mechanics Models Checked with AI](../09-mechanics-models-ai/index.md)
- [Chapter 10: Raspberry Pi Pico and MicroPython](../10-pico-micropython/index.md)
- [Chapter 11: Electricity and Circuit Safety](../11-electricity-circuit-safety/index.md)
- [Chapter 13: Measurement, Uncertainty, and Calibration](../13-measurement-uncertainty/index.md)

!!! mascot-welcome "Let the Data Answer Back"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Your Pico can measure, and Chapter 13 taught you how far to trust each reading. This chapter turns readings into a file, a plot, and a fitted line, then lets your data grade your own prediction, so you can say how far off it was and why. Trust, then measure!

Chapter 9 promised a cooling mug, Chapter 10 wrote a first `log.csv`, and Chapter 13 gave you uncertainty and a prediction the data could prove wrong. This chapter follows that mug from the log file to the verdict. Chapter 9 predicted water starting at 80 °C in a 20 °C room, with half the temperature difference gone every 600 s. Now you log the real cooling and compare.

The mug readings are illustrative values that a script generated, not records from a real mug, so your numbers will differ. Every desktop Python block was run with Python 3.11, NumPy, and matplotlib, and the printed output is what it produced. The Pico program was not run on any board here, so treat it as a draft to test, as Chapter 8 taught.

## Logging Data

**Data logging** is recording measurements automatically at planned times, each with the time it was taken, so you can analyze the run afterward. Three choices define a log: what you record, how often, and where it is stored. On a Pico the log usually goes into a file in the board's flash, so the board can run away from a computer. On a computer, a script can log values you type, such as a stopwatch time or a tape-measure length. Record the conditions too, in the file name or in the notebook from Chapter 13, because a log you cannot interpret next week is not a log.

### CSV File

A **CSV file** (comma-separated values file) is a plain text file in which each line is one row of a table and commas separate the columns. Spreadsheets, Python, and matplotlib all read it. Four habits make a log easy to use:

- Start with a header row that names each column and puts the unit in the name, such as `time_s` and `temp_degC`. Chapter 1's rule applies: a number without a unit is a claim without meaning.
- Write one row per sample, with the time in the first column.
- Put only the number in each data cell. `66.4` converts with `float()`, but `66.4 C` does not.
- Use one file per run, named with the date and run number, because `"w"` mode erases the old file (Chapter 10).

Timestamps need a decision. The Pico has no battery-backed clock as far as I know (check the firmware notes), so log elapsed time since the program started, using `ticks_ms` from Chapter 10. A computer has a real clock, and the ISO 8601 form `2026-12-08T18:07:18` sorts correctly and cannot be misread. *Learning Python* shows the `csv` module reading a table by column name in its section on [CSV files](https://dmccreary.github.io/learning-python/chapters/26-file-input-output/#csv-files), and *Learning MicroPython* covers [open, reading, and writing files](https://dmccreary.github.io/learning-micropython/chapters/21-file-systems-debugging/#open-reading-and-writing-files) on the board.

**Worked example.** The program below logs the mug with a waterproof DS18B20 probe, which the companion book describes in its [DS18B20 section](https://dmccreary.github.io/learning-micropython/chapters/09-temp-distance-sensors/#ds18b20-waterproof-1-wire-temperature-sensor). Wire the data line to GP22 with a 4.7 kΩ resistor to 3.3 V, and power the probe from `3V3(OUT)`, never from 5 V, so the data line stays at 3.3 V. Only the metal probe goes in the water, and 80 °C water scalds, so use a stable mug or start cooler. The program finds the probe, writes the header, and takes 13 samples. For each one it starts a conversion, waits 750 ms for it, reads the temperature, stamps the elapsed seconds with `ticks_diff`, writes the row, and waits out the rest of the 300 s. It calls `flush()` after each row, because file writes are normally buffered and a row can wait in memory until the file is flushed or closed. Each flush also writes to flash, which is no concern at one row per five minutes. For fast logging, flush less often and check your firmware's documentation.

```python
import time
import onewire
import ds18x20
from machine import Pin

SAMPLES = 13
INTERVAL_MS = 300000
CONVERT_MS = 750

probe = ds18x20.DS18X20(onewire.OneWire(Pin(22, Pin.IN, Pin.PULL_UP)))
roms = probe.scan()
start_ms = time.ticks_ms()

with open("mug_cooling.csv", "w") as log_file:
    log_file.write("time_s,temp_degC\n")
    for sample in range(SAMPLES):
        probe.convert_temp()
        time.sleep_ms(CONVERT_MS)
        temp_c = probe.read_temp(roms[0])
        elapsed_s = time.ticks_diff(time.ticks_ms(), start_ms) // 1000
        log_file.write(f"{elapsed_s},{temp_c:.1f}\n")
        log_file.flush()
        if sample < SAMPLES - 1:
            time.sleep_ms(INTERVAL_MS - CONVERT_MS)
```

If `scan()` finds no probe, `roms[0]` raises an `IndexError`, so check the wiring. The stamps will be close to multiples of 300 s, not exact. Thonny's Files panel can copy the finished file to your computer. The file below stands in for your own run. A script wrote these 13 rows, and I replaced the row at 1800 s with a bad value on purpose, so the Outlier section has something to find. Save it as `mug_cooling.csv` beside your Python script.

```text
time_s,temp_degC
0,80.2
300,66.4
600,55.5
900,47.4
1200,41.6
1500,37.1
1800,85.0
2100,30.4
2400,28.5
2700,27.3
3000,25.5
3300,25.1
3600,24.3
```

On a computer the same habits apply. The script below logs three typed readings with real clock times. The `newline=""` argument stops the `csv` module from adding blank lines on Windows. I sent it three readings two seconds apart to stand in for typing.

```python
import csv
from datetime import datetime

with open("hand_log.csv", "w", newline="") as csv_file:
    writer = csv.writer(csv_file)
    writer.writerow(["clock_time", "temp_degC"])
    for _ in range(3):
        reading = input("Temperature in degC: ")
        writer.writerow([datetime.now().isoformat(timespec="seconds"), float(reading)])
```

The file it wrote was:

```text
clock_time,temp_degC
2026-12-08T18:12:28,71.5
2026-12-08T18:12:30,70.2
2026-12-08T18:12:32,68.9
```

## Plotting What You Logged

### Data Plot

A **data plot** is a graph that shows measured values as marks on two axes. Following Chapter 13, the independent variable (the one you set, or that advances like time) goes on the horizontal axis and the dependent variable (the one you measured) on the vertical axis. Draw measured values as separate markers, because a connecting line claims you know the values between samples. Draw a model's prediction as a smooth line, so the eye can tell model from data.

*Learning Python* covers the matplotlib calls in [scatter plots](https://dmccreary.github.io/learning-python/chapters/32-data-visualization-matplotlib/#scatter-plots), [labels, titles, and grids](https://dmccreary.github.io/learning-python/chapters/32-data-visualization-matplotlib/#adding-labels-titles-and-a-grid), and [saving figures](https://dmccreary.github.io/learning-python/chapters/32-data-visualization-matplotlib/#saving-figures-with-savefig). In brief, `plt.scatter` draws markers, `plt.plot` draws a line, and `plt.savefig` writes an image file. If `import matplotlib` fails, install it from Thonny's Manage packages tool or with `pip`.

**Worked example.** The program reads the file by column name and converts each text cell to a float. It then defines Chapter 9's cooling model, with the room at 20.0 °C, the start at 80.0 °C, and \( k = \ln 2 / 600 = 1.155 \times 10^{-3} \) 1/s. Finally it plots the 13 points against the prediction and saves the picture. Add `plt.show()` at the end if you want a window.

```python
import csv
import numpy as np
import matplotlib.pyplot as plt

time_s = []
temp_c = []
with open("mug_cooling.csv", newline="") as csv_file:
    for row in csv.DictReader(csv_file):
        time_s.append(float(row["time_s"]))
        temp_c.append(float(row["temp_degC"]))


def cooling_model(t_s, t_env_c, t_start_c, k_per_s):
    return t_env_c + (t_start_c - t_env_c) * np.exp(-k_per_s * t_s)


K_PREDICTED = np.log(2) / 600  # 1.155e-3 1/s, from Chapter 9
curve_t = np.arange(0, 3601, 60)
curve_pred = cooling_model(curve_t, 20.0, 80.0, K_PREDICTED)

plt.scatter(time_s, temp_c, label="measured")
plt.plot(curve_t, curve_pred, label="predicted")
plt.xlabel("Time since start (s)")
plt.ylabel("Mug water temperature (°C)")
plt.title("Mug cooling: prediction and measurement")
plt.legend()
plt.grid(True)
plt.savefig("mug_plot.png", dpi=150)
print("rows read:", len(time_s))
```

It prints one line:

```text
rows read: 13
```

I opened `mug_plot.png` and looked before computing anything. From 300 s on, every point sits above the predicted curve, so the mug is warmer than predicted, and the first point sits on the curve. One point, at 1800 s, floats far above the rest. Describe your own plot in words like this first, because it tells you what to compute next.

### Axis Labels and Units

**Axis labels and units** are the text on each axis that names the quantity and its unit, written as quantity (unit), such as `Time since start (s)`. Without them a reader cannot tell seconds from minutes or °C from °F, and the plot cannot be checked. Take the unit from the CSV header: `time_s` becomes `Time since start (s)`. A quantity with no unit, such as a raw count, still gets a label like `(counts)` or `(no unit)`. Check the axis ranges as well as the text. A title says what the experiment was, and a legend names each series.

### Error Bars

**Error bars** are short lines through each plotted point that show the uncertainty of its value, so the reader can see whether a gap is larger than the measurement can explain. They apply Chapter 13's value ± uncertainty to every point. A bar must always say what it shows: instrument accuracy, one standard deviation, or the standard error of the mean. In matplotlib, `plt.errorbar(x, y, yerr=u, fmt="o", capsize=3)` draws markers with bars, where `yerr` is one number or a list.

**Worked example.** The companion book lists the DS18B20's accuracy as ±0.5 °C. Treat that as typical and confirm it on your probe's data sheet. Resolution and scatter are smaller, so accuracy dominates Chapter 13's combined uncertainty, and ±0.5 °C goes on every point. In the program above, replace the `plt.scatter` line with this one:

```python
plt.errorbar(time_s, temp_c, yerr=0.5, fmt="o", capsize=3, label="measured, ±0.5 °C")
```

On a 60 °C axis the bars are about as tall as the markers. That is the finding. Later in the chapter the gap between prediction and data is 3.4 to 6.6 °C at the 11 points after the first, which is 7 to 13 times the half-length of a bar. The prediction passes through the bar at only 1 of the 12 good points. The test is strict, since it ignores the prediction's own uncertainty, which Chapter 13's agreement rule would add. Even so, measurement error cannot explain these gaps.

### Outlier

An **outlier** is a data point far from the pattern of the others. The row at 1800 s reads 85.0 °C, warmer than the 37.1 °C at 1500 s, and a cooling mug cannot do that. Possible causes are a sensor fault (some sensors report a fixed power-on or error value, so check your data sheet), a loose wire, a hand-entry typo, or a real event such as someone topping up the mug with hot water. Write a rule before you look: a cooling mug cannot warm, so a reading above the one before it is suspect. The program flags suspects with that rule, builds a list of good rows, and counts them. Add it to the end of the file.

```python
suspect = [i for i in range(1, len(temp_c)) if temp_c[i] > temp_c[i - 1]]
for i in suspect:
    print("suspect:", time_s[i], "s,", temp_c[i], "degC")

good = [i for i in range(len(temp_c)) if i not in suspect]
t_good = np.array([time_s[i] for i in good])
y_good = np.array([temp_c[i] for i in good])
print("kept", len(good), "of", len(temp_c), "rows")
```

It prints:

```text
suspect: 1800.0 s, 85.0 degC
kept 12 of 13 rows
```

!!! mascot-warning "Drop It in the Analysis, Not in the File"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Deleting a bad row from the CSV makes the data look cleaner than the run was, and the evidence is gone for good. Keep the raw file, exclude the row in code with a stated reason, and if the result changes when you put it back, report both.

### Misleading Plot

A **misleading plot** is a plot whose design leads a reader to a conclusion the data do not support, usually by accident. Most come from a short list of flaws. In the table, a *fitted line* is a straight line drawn to follow the points, which the next section computes, and *extrapolation* means using it beyond the range of x values you measured.

| Flaw | What the reader wrongly concludes |
|---|---|
| Bar chart axis that does not start at zero | A small difference is large |
| Axis labels without units | Nothing checkable |
| A line or smooth curve through sparse samples | The values between samples are known |
| Error bars with no explanation | The reader cannot judge them |
| Two y-axes on one plot | The two quantities are linked |
| An outlier removed silently | The data were cleaner than they were |
| A fitted line drawn past the data (extrapolation) | The trend continues |

The fixes follow from the flaws: start bars at zero, label units, use markers, explain the bars, stack plots that share a time axis, show excluded points with a reason, and draw a fit only over the measured range.

#### Diagram: Plot Honesty Auditor

<details markdown="1">
<summary>Plot Honesty Auditor</summary>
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
</details>

### AI-Assisted Data Analysis

**AI-assisted data analysis** is using an assistant to write the code that loads, plots, and fits your data while you keep the job of checking what comes back. Assistants are good at matplotlib syntax and poor at knowing what your columns mean, so tell it. Name your language and libraries, paste the header and the first three rows (never a file with private data, which Chapter 4 warned about), state the units, say what to plot, and forbid silent changes. A prompt that works:

> "I am using Python 3.11 on a laptop with NumPy and matplotlib. My file `mug_cooling.csv` has the header `time_s,temp_degC` and rows `0,80.2`, `300,66.4`, `600,55.5`, with time in seconds and temperature in degrees Celsius. Write a script that reads it with the `csv` module, plots temperature against time as separate markers with axis labels that include units, and prints how many rows it read. Do not drop, fill, smooth, sort, or convert any values."

Then run the reply and check it as Chapter 5 taught: read the axis labels for units, compare a printed number with one you computed by hand, and look for calls that change data unasked, such as dropping empty rows or rounding.

!!! mascot-tip "Count the Rows Twice"
    ![Gage with a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Make every analysis script print the number of rows it read, then compare that with your file's line count minus the header. If the two numbers differ, a row was lost between the file and the plot, and you want to know before you fit anything.

## Fitting a Line

### Linear Fit

A **linear fit** is the straight line \( y = m x + b \) chosen to follow a set of data. The usual choice is the least-squares line, the one with the smallest sum of squared vertical gaps, which Chapter 13 computed by hand for the kitchen scale. NumPy does the same sums. `np.polyfit(x, y, 1)` returns the slope first and the intercept second, a common mix-up because the order is highest power first.

A straight line is easy to judge by eye, and many relationships can be made straight. Chapter 9's cooling law, \( T - T_{env} = (T_0 - T_{env})\,e^{-kt} \), becomes \( \ln(T - T_{env}) = \ln(T_0 - T_{env}) - kt \). Plot the natural log of the temperature difference against time and the slope is \( -k \). The log needs a plain number, so take it of the difference in °C, and the slope then has units of 1/s.

**Worked example.** Leave the probe in room air beside the mug and it reads 21.9 °C. The program fits the 12 good points against that value. Passing `cov=True` also returns the covariance, whose square root gives the standard error of the slope. That standard error treats every point alike. Add this to the end of the file.

```python
T_ENV_MEASURED = 21.9  # room air, same probe, from the log notes
ln_diff = np.log(y_good - T_ENV_MEASURED)
(slope, intercept), cov = np.polyfit(t_good, ln_diff, 1, cov=True)
k_fit = -slope
k_err = np.sqrt(cov[0, 0])
print(f"k = {k_fit:.3e} +/- {k_err:.1e} 1/s")
print(f"start excess = {np.exp(intercept):.1f} degC")
```

It prints:

```text
k = 8.912e-04 +/- 1.0e-05 1/s
start excess = 57.4 degC
```

The fitted \( k \) is \( 8.91 \times 10^{-4} \) 1/s, so the half-difference time is \( \ln 2 / k = 778 \) s, not Chapter 9's 600 s. The predicted \( k \) of \( 1.155 \times 10^{-3} \) 1/s is about 25 standard errors away, so the difference is real. The fit depends on the room temperature you give it. Rerunning with 20.0 °C, the value the prediction assumed, gives \( 7.45 \times 10^{-4} \) 1/s, which is 16% lower. Use the fit only between 0 and 3600 s, the range you measured.

### Fit Residuals

**Fit residuals** are the measured values minus the fitted values at the same x. A positive residual means the point lies above the line. Plot the residuals against x with a line at zero, because a residual plot shows what the fit failed to explain. Residuals that scatter randomly around zero mean the fitted form is adequate. A pattern means something is missing, and the pattern points to the cause.

| Pattern | What it looks like | Usual cause |
|---|---|---|
| Noise only | Small values on both sides of zero | The fitted form is adequate |
| Wrong model form | A curve, positive at both ends and negative in the middle, or the reverse | The relationship is not a straight line |
| Constant offset | Every value on one side of zero by about the same amount | A systematic shift, such as a sensor offset or a wrong constant |
| Steady trend | Values rise or fall steadily across the plot | A parameter, such as a slope or a rate, is wrong |
| Growing spread | The scatter widens along x | The error grows with the value, or a transform magnifies noise |
| Single outlier | One value far from the rest | One bad reading, whose cause you should find |

The program below, added to the end of the file, prints the residuals of the log fit and of a straight line fitted to temperature against time, and plots the first.

```python
residuals = ln_diff - (slope * t_good + intercept)
print("residuals:", np.round(residuals, 3))

line_slope, line_int = np.polyfit(t_good, y_good, 1)
line_res = y_good - (line_slope * t_good + line_int)
print("straight-line residuals (degC):", np.round(line_res, 1))

plt.figure()
plt.axhline(0, color="gray")
plt.scatter(t_good, residuals)
plt.xlabel("Time since start (s)")
plt.ylabel("Residual of ln fit (no unit)")
plt.grid(True)
plt.savefig("mug_residuals.png", dpi=150)
```

It prints:

```text
residuals: [ 0.016  0.013 -0.001 -0.009  0.     0.008 -0.038 -0.024  0.043 -0.095
  0.054  0.034]
straight-line residuals (degC): [14.5  4.9 -1.9 -5.8 -7.5 -7.8 -6.2 -4.  -1.   1.3  5.1  8.4]
```

The straight-line residuals run from +14.5 down to −7.8 and back up to +8.4 °C, a curve that says a straight line is the wrong form for cooling. The log-fit residuals show no such curve, but the last six reach 0.095, against 0.016 for the first six. That is growing spread. Late in the run \( T - T_{env} \) is only 2 to 9 °C, so a fixed ±0.5 °C reading error is a large fraction of it and the log magnifies it.

#### Diagram: Residual Pattern Reader

<details markdown="1">
<summary>Residual Pattern Reader</summary>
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
</details>

## Comparing a Model with Data

### Model vs Measurement Gap

The **model vs measurement gap**, or simply the gap, is the measured value minus the model's prediction at the same x, in the quantity's unit. A positive gap means the real system read higher than the model said. Report the gap with units and compare it with the error bars. Two summaries help. The mean gap shows the direction. The RMS gap, \( \sqrt{\text{mean}(\text{gap}^2)} \), shows the typical size and ignores the sign. Chapter 13's rule for a falsifiable prediction applies: the prediction fails when the gap exceeds the tolerance plus twice the combined uncertainty.

**Worked example.** Add this to the end of the file. It computes the gap for the 12 good points, using Chapter 9's prediction unchanged, and prints one line per point.

```python
pred = cooling_model(t_good, 20.0, 80.0, K_PREDICTED)
gap = y_good - pred
for t, m, p, g in zip(t_good, y_good, pred, gap):
    print(f"{t:6.0f} s  measured {m:5.1f}  predicted {p:5.1f}  gap {g:+5.1f} degC")
print(f"RMS gap = {np.sqrt(np.mean(gap**2)):.2f} degC, mean gap = {np.mean(gap):+.2f} degC")
```

It prints:

```text
     0 s  measured  80.2  predicted  80.0  gap  +0.2 degC
   300 s  measured  66.4  predicted  62.4  gap  +4.0 degC
   600 s  measured  55.5  predicted  50.0  gap  +5.5 degC
   900 s  measured  47.4  predicted  41.2  gap  +6.2 degC
  1200 s  measured  41.6  predicted  35.0  gap  +6.6 degC
  1500 s  measured  37.1  predicted  30.6  gap  +6.5 degC
  2100 s  measured  30.4  predicted  25.3  gap  +5.1 degC
  2400 s  measured  28.5  predicted  23.8  gap  +4.8 degC
  2700 s  measured  27.3  predicted  22.7  gap  +4.6 degC
  3000 s  measured  25.5  predicted  21.9  gap  +3.6 degC
  3300 s  measured  25.1  predicted  21.3  gap  +3.8 degC
  3600 s  measured  24.3  predicted  20.9  gap  +3.4 degC
RMS gap = 4.82 degC, mean gap = +4.52 degC
```

The gap is positive at every point and largest, +6.6 °C, at 1200 s. The mean gap, +4.52 °C, is nearly as large as the RMS gap, 4.82 °C, so almost all of it is a shift in one direction rather than scatter. It is far outside the ±0.5 °C bars. The model is wrong for this mug, and the next step is to find out how.

!!! mascot-thinking "A Gap Has a Fingerprint"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The gap at 0 s is only +0.2 °C, yet it reaches +6.6 °C by 1200 s. A constant sensor offset would show up at 0 s too, so the shape of a gap rules suspects in and out before you test anything.

### Error Source Analysis

**Error source analysis** is the separation of a gap into its causes by testing one suspected source at a time. The measurement sources are Chapter 13's random and systematic error. The others belong to the model and to you. The table lists the five sources with the fingerprint each leaves in a gap and a test.

| Source | Fingerprint in the gap | A test |
|---|---|---|
| Random measurement error | Scatter around a smooth pattern, about the size of the standard deviation of repeated readings | Hold the quantity still and log it |
| Systematic measurement error | A shift or a proportional error that includes the first point | Compare with a reference standard |
| A wrong model parameter | A smooth, consistent gap | Measure the parameter independently, or fit it |
| A wrong model form (a false assumption) | A curved residual pattern after the parameters are fitted | Change the condition the assumption names |
| Procedure or data handling | Jumps, spikes, or an error of exactly a unit factor | Recheck the file and the code and recompute one value by hand |

The method is Chapter 12's fault isolation: change one thing, rerun, and see how much of the gap moves.

**Worked example.** The prediction assumed three things: a 20.0 °C room, \( k = 1.155 \times 10^{-3} \) 1/s, and an 80.0 °C start. The table shows the gap summaries for the 12 good points as the first two assumptions are replaced by measured values, one after the other. The start temperature is left at 80.0 °C. The last two columns use the ±0.5 °C bars.

| Model version | RMS gap (°C) | Mean gap (°C) | Largest gap (°C) | Points within ±0.5 °C |
|---|---|---|---|---|
| Chapter 9 prediction | 4.82 | +4.52 | 6.60 | 1 of 12 |
| Measured room temperature, 21.9 °C | 3.48 | +3.13 | 5.18 | 1 of 12 |
| Also fitted \( k = 8.91 \times 10^{-4} \) 1/s | 0.30 | −0.15 | 0.55 | 11 of 12 |

Add this to the end of the file to print the table's numbers. A fourth line tries the 80.2 °C start.

```python
versions = [
    ("Chapter 9 prediction", 20.0, 80.0, K_PREDICTED),
    ("Measured room temperature", 21.9, 80.0, K_PREDICTED),
    ("Also fitted k", 21.9, 80.0, k_fit),
    ("Also start 80.2 degC", 21.9, 80.2, k_fit),
]
for name, t_env, t_start, k in versions:
    g = y_good - cooling_model(t_good, t_env, t_start, k)
    inside = int(np.sum(np.abs(g) <= 0.5))
    print(f"{name:26s} RMS {np.sqrt(np.mean(g**2)):.2f}  mean {np.mean(g):+.2f}  max {np.max(np.abs(g)):.2f}  within 0.5: {inside} of {len(g)}")
```

It prints:

```text
Chapter 9 prediction       RMS 4.82  mean +4.52  max 6.60  within 0.5: 1 of 12
Measured room temperature  RMS 3.48  mean +3.13  max 5.18  within 0.5: 1 of 12
Also fitted k              RMS 0.30  mean -0.15  max 0.55  within 0.5: 11 of 12
Also start 80.2 degC       RMS 0.34  mean -0.22  max 0.64  within 0.5: 10 of 12
```

The room temperature explains part of the gap, and the cooling constant explains most of the rest. After both changes the largest gap, 0.55 °C, is about the size of the error bar, so this file gives no evidence for a further source. Using the first reading, 80.2 °C, as the start instead of 80.0 °C moves the RMS gap from 0.30 to 0.34 °C. It does not help, because one reading carries its own noise. A constant probe offset would cancel out of \( T - T_{env} \) when both temperatures come from the same probe, so these data cannot expose one, and only a reference check can.

!!! mascot-encourage "Too Many Suspects Is Normal"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If a gap seems to have a dozen possible causes, you are in the same spot as when a circuit would not work in Chapter 12. Write the suspects as a list, test the cheapest one first, and cross it off.

The fitted \( k \) came from the same 12 points, so agreement with them does not test the model. The next section does.

#### Diagram: Gap Source Explorer

<details markdown="1">
<summary>Gap Source Explorer</summary>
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
</details>

### Predict-Measure-Explain Loop

The **predict-measure-explain loop** is the course loop applied to an experiment. You write a numeric prediction with a rule that would falsify it, as in Chapter 13, then measure and log, compare model and data in a plot and a gap, and explain the gap by testing one source at a time. Then you use the revised model to predict a new case and measure again. The repeat matters because a model tuned to one data set matches it by construction, and only a prediction of something new tests the model. An assistant can list suspects and draft code, and you do the measuring and deciding.

**Worked example.** *Pass 1.* Before the run, the prediction was 20.9 °C at 3600 s, and it would count as falsified if the gap exceeded the tolerance of 2.0 °C plus twice the 0.5 °C uncertainty, which is 3.0 °C. The measured value was 24.3 °C, a gap of +3.4 °C, so the prediction was falsified. The explanation, tested above, is the room temperature and the cooling constant, not the probe.

*Pass 2.* The revised model (room 21.9 °C, \( k = 8.91 \times 10^{-4} \) 1/s) gets a harder test: a new run with the mug filled to 70.0 °C instead of 80.0 °C. Newton's law of cooling says \( k \) does not depend on the starting temperature. The prediction is 31.6 °C at 1800 s. Chapter 9's original model would have said about 26 °C. The same 3.0 °C falsification rule applies, and a different gap at 70 °C would point at a false assumption such as evaporation. I have not measured this run. It is the next step, and your own log will decide it.

!!! mascot-celebration "You Can Now Grade a Model With Your Own Data"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can log a run to a CSV file with units in the header, plot it with labeled axes and error bars, fit a line and read its residuals, and split a gap between model and measurement into its sources one change at a time. That is the whole predict, measure, explain loop on real data.

## Key Takeaways

- **Data logging** records values with times and conditions. A **CSV file** has units in the header names, one row per sample, and only numbers in the data cells.
- On a Pico, log elapsed time since the program started. On a computer, log ISO 8601 clock times. Flush or close the file so rows are not lost.
- A **data plot** shows measured values as markers and a model as a line, with **axis labels and units** and **error bars** that say what they show.
- An **outlier** is flagged by a rule written beforehand and excluded in the analysis, never deleted from the raw file.
- A **misleading plot** usually has a truncated axis, missing units, a line through sparse samples, a hidden outlier, or an extrapolated fit.
- **AI-assisted data analysis** works when you paste the header and a few rows, forbid silent changes, print a row count, and check one number by hand.
- A **linear fit** needs the right form, so straighten the cooling law with a log. **Fit residuals** show whether it worked, and a pattern means the form or a parameter is wrong.
- The **model vs measurement gap** is measured minus predicted. Compare it with the error bars, and use the mean gap for direction and the RMS gap for size.
- **Error source analysis** changes one suspected source at a time. Fitting a model to data does not test it, and the **predict-measure-explain loop** ends by predicting a new case.
