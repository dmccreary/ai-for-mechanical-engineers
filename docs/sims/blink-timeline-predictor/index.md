---
title: "Blink Timeline Predictor"
description: "Run four short MicroPython blink programs by hand and say whether the Pico's onboard LED is on or off at each of 15 stated times, then step through each program on a timeline."
image: /sims/blink-timeline-predictor/blink-timeline-predictor.png
og:image: /sims/blink-timeline-predictor/blink-timeline-predictor.png
status: built
library: p5.js
bloom_level: Apply
---

# Blink Timeline Predictor

<iframe src="main.html" width="100%" height="602px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/blink-timeline-predictor/main.html" width="100%" height="602px" scrolling="no"></iframe>
```

## Description

Four short MicroPython programs blink the onboard LED of a Raspberry Pi Pico or Pico 2 W. Each one starts with the same three setup lines, ending with `led = Pin("LED", Pin.OUT)`. Program 1 is the chapter's 1 Hz blink listing: on for 0.5 s, off for 0.5 s. Program 2 gives a short flash (0.1 s on, 0.9 s off). Program 3 uses a `for` loop that runs three times and then stops. Program 4 has no `led.value(0)` at all.

For each of 15 stated times you decide whether the LED is on or off, and commit before anything is revealed. Time t counts from the moment the first statement after the setup lines runs. The sim uses the same rules as the chapter: a `led.value()` call changes the LED at the instant it runs, a `time.sleep(s)` call waits exactly s seconds, and every other statement takes no time. A real board adds a little time for each line, so a real period is slightly longer.

After the last question on each program, the sim draws the program's timeline from 0 to 3.0 s, with the LED on as the raised, filled level and each question time marked. **Step statement** then runs the program one statement at a time: the code line is highlighted, a cursor moves along the timeline, and a caption says whether that statement changed the LED. Stepping shows that the loop's first statement runs at once, that a sleep never changes the LED, and that the LED keeps its last value after a `for` loop ends.

Each program was saved as a `.py` file, syntax-checked with `python3 -m py_compile`, and run on a laptop against a mock `machine.Pin` and `time.sleep` that recorded when the LED changed. Every answer and every timeline matches that run.

## How to Use

1. Read the program and the question time, such as t = 0.25 s.
2. Click **On** or **Off**, then press **Commit**. You get one try per question.
3. Read whether you were right and why, then press **Next question**.
4. After the last question on a program, look at the timeline and press **Step statement** to watch the program run one statement at a time. Press **Next program** when you are ready.
5. After question 15, the summary shows your count and each missed question with its correct answer. Mastery is 13 of 15. Press **Try again** to restart at question 1.

## Lesson Plan

**Learning objective** (Apply): The learner will execute four short MicroPython blink programs by hand, stating whether the onboard LED is on or off at each of 15 stated times, with at least 13 of 15 correct on the first attempt.

**Time:** about 10 minutes.

**Activity:** Students answer the 15 questions alone. In pairs, they then change Program 1 to blink at 2 Hz on paper (0.25 s for each half), predict the LED state at t = 0.6 s, and check the prediction by stepping through the program in their heads. If a Pico is at hand, they run Program 1 and Program 4 on it and describe what they see.

**Check for understanding:**

- In Program 4 the LED never goes off. Which line is missing, and why do the two sleeps change nothing?
- Program 3 stops at t = 1.5 s. Why is the LED off after that and not on?
- A student says the first `led.value(1)` runs after the first half second. What does stepping through the program show instead?

## References

- [Chapter 10: Time Delay](../../chapters/10-pico-micropython/index.md#time-delay)
- [Chapter 10: Onboard LED](../../chapters/10-pico-micropython/index.md#onboard-led)
- [Chapter 10: Digital Output](../../chapters/10-pico-micropython/index.md#digital-output)
