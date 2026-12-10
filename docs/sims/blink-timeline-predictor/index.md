---
title: "Blink Timeline Predictor"
description: "The learner will execute four short MicroPython blink programs by hand, stating whether the onboard LED is on or off at each of 15 stated times, with at least 13 of 15 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Blink Timeline Predictor



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 10: Raspberry Pi Pico and MicroPython](../../chapters/10-pico-micropython/index.md).

````text
Type: microsim
**sim-id:** blink-timeline-predictor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** execute<br/>
**Learning Objective:** The learner will execute four short MicroPython blink programs by hand, stating whether the onboard LED is on or off at each of 15 stated times, with at least 13 of 15 correct on the first attempt.

**Prerequisites:** digital output, onboard LED, `Pin("LED", Pin.OUT)`, `led.value(1)` and `led.value(0)`, `time.sleep()` in seconds, blocking, and the `while True:` and `for` loops (all defined in the chapter above this block or in Chapter 7).

**Evidence of Mastery:** For each of the 15 stated times the learner commits On or Off before the timeline is revealed. A commitment is correct when it matches the Correct answer column in Content. Mastery is 13 of 15 correct on the first attempt. Watching the revealed timeline afterward is not evidence.

**Misconceptions:** (1) A `time.sleep()` line changes the LED. (2) The LED turns off by itself when the program reaches the end of a loop. (3) A blink program with a missing `led.value(0)` still blinks. (4) The loop's first statement runs after one sleep rather than at once.

**Instructional Rationale:** Executing code by hand against a clock turns the loop into a timeline, which is the same reasoning the learner needs to read an assistant's blink code. Committing before the reveal makes a wrong mental model visible.

**Content:**

The learner sees four programs, one at a time, each preceded by the same two lines:

```python
from machine import Pin
import time
led = Pin("LED", Pin.OUT)
```

Program 1:

```python
while True:
    led.value(1)
    time.sleep(0.5)
    led.value(0)
    time.sleep(0.5)
```

Program 2:

```python
while True:
    led.value(1)
    time.sleep(0.1)
    led.value(0)
    time.sleep(0.9)
```

Program 3:

```python
for i in range(3):
    led.value(1)
    time.sleep(0.25)
    led.value(0)
    time.sleep(0.25)
```

Program 4:

```python
while True:
    led.value(1)
    time.sleep(0.5)
    time.sleep(0.5)
```

The 15 questions, in fixed order. Time t is in seconds from the moment the first statement after the three setup lines runs. The question is "Is the LED on or off at time t?"

| # | Program | t (s) | Correct answer | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | 1 | 0.25 | On | The first `led.value(1)` runs at t = 0, and the LED stays on for 0.5 s. |
| 2 | 1 | 0.75 | Off | At t = 0.5 s `led.value(0)` runs, and the LED stays off until t = 1.0 s. |
| 3 | 1 | 1.25 | On | The cycle is 1.0 s, so t = 1.25 s is 0.25 s into the second cycle, while the LED is on. |
| 4 | 1 | 2.75 | Off | t = 2.75 s is 0.75 s into the third cycle, while the LED is off. |
| 5 | 2 | 0.05 | On | The LED is on for the first 0.1 s of each cycle. |
| 6 | 2 | 0.50 | Off | After 0.1 s the LED is off for the remaining 0.9 s of the cycle. |
| 7 | 2 | 1.05 | On | The cycle is 1.0 s, so t = 1.05 s is 0.05 s into the second cycle. |
| 8 | 2 | 1.50 | Off | t = 1.50 s is 0.5 s into the second cycle, during the off time. |
| 9 | 3 | 0.10 | On | The first on time lasts from t = 0 to t = 0.25 s. |
| 10 | 3 | 0.40 | Off | The first off time lasts from t = 0.25 s to t = 0.50 s. |
| 11 | 3 | 1.10 | On | The third pass starts at t = 1.0 s, and its on time lasts until t = 1.25 s. |
| 12 | 3 | 2.00 | Off | The loop ends at t = 1.5 s after a final `led.value(0)`, and the LED stays off. |
| 13 | 4 | 0.25 | On | `led.value(1)` runs at t = 0. |
| 14 | 4 | 0.75 | On | Nothing ever sets the pin LOW, so the sleeps change nothing. |
| 15 | 4 | 1.25 | On | The loop sets the pin HIGH again, and it was never LOW. |

**Provenance:** Program 1 is the chapter's blink listing in the Time Delay section. The other programs are written for this sim. All answers follow from the Rules.

**Rules:** Each `led.value()` call takes effect at the instant it runs. A `time.sleep(s)` call delays the next statement by exactly s seconds. The time to run every other statement is ignored. In a `while True:` loop, the statements repeat in order. After a `for` loop ends, the LED keeps the last value that was set. The LED's state at t before the first statement runs is not asked about.

**Learner Activity:**

1. The learner reads program 1 and the question for t = 0.25 s.
2. The learner chooses On or Off and presses Commit.
3. The sim shows whether the choice was right and the Why sentence. The learner presses Next.
4. After the last question of a program, the sim draws the program's full timeline of on and off periods, and the learner can step through the statements one at a time to see which statement changed the LED.
5. After question 15, the sim shows the count correct and each missed question with its correct answer.

**Feedback:** Fifteen questions, fixed order, one attempt each. Correct: "Correct: <answer>. <Why>". Incorrect: "Not quite: <answer>. <Why>". A running count "Correct: n of 15" is shown. The summary says "Mastery reached" when the count is 13 or more, and otherwise says "Re-read the Time Delay section and try again"; trying again restarts at question 1.

**Starting State:** Program 1's code, the first question (t = 0.25 s), two choices (On and Off), and the question "Is the LED on or off at this time?"

**Chapter Anchors:** The chapter's blink listing (on 0.5 s, off 0.5 s, period 1.0 s, frequency 1 Hz) and its statement that the 2 Hz version uses 0.25 s for each half.
````

## Related Resources

- [Chapter 10: Raspberry Pi Pico and MicroPython](../../chapters/10-pico-micropython/index.md)
