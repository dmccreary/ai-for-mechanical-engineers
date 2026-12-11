---
title: "Board Difference Checker"
description: "Sort twelve assistant-style statements about the Raspberry Pi Pico and Pico 2 W into works on both boards, original Pico only, Pico 2 W only, or do not use in this course."
image: /sims/board-difference-checker/board-difference-checker.png
og:image: /sims/board-difference-checker/board-difference-checker.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Board Difference Checker

<iframe src="main.html" width="100%" height="542px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/board-difference-checker/main.html" width="100%" height="542px" scrolling="no"></iframe>
```

## Description

The lab has two boards: the original Raspberry Pi Pico (RP2040) and the Pico 2 W (RP2350). They share the same 40-pin header, but they differ in RAM, wireless, firmware file, and how the onboard LED is wired. An assistant's Pico answer is often right for one board and wrong for the other.

Twelve statements of the kind an assistant might make appear one at a time. For each, you choose one of four categories:

- **Works on both boards**: correct on the original Pico and the Pico 2 W, and breaks no course rule.
- **Original Pico only**: correct only on the original Pico, and breaks no course rule.
- **Pico 2 W only**: correct only on the Pico 2 W, and breaks no course rule.
- **Do not use in this course**: breaks a course rule or is wrong on both boards, even if it runs on one.

The statements cover the onboard LED (`Pin(25)` against `Pin("LED")`), Wi-Fi, firmware files, pull-up and pull-down buttons, the ADC, RAM size, the 5 V echo wire of an HC-SR04, the 3V3(OUT) pin, and CircuitPython modules. The key has 4 statements in Works on both boards, 1 in Original Pico only, 2 in Pico 2 W only, and 5 in Do not use in this course. `Pin(25, Pin.OUT)` does light the LED on the original Pico, but it breaks the course rule "never `Pin(25)`", so it belongs in Do not use. RAM figures are typical values; confirm them against your board's data sheet.

## How to Use

1. Read the statement and the four categories with their conditions.
2. Click a category, then press **Commit**. You get one try per statement.
3. Read whether you were right and why, then press **Next statement**.
4. After statement 12, the summary shows your count out of 12, your score in each category, and each statement you missed with the reason. Mastery is 10 of 12. Press **Try again** to restart at statement 1.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge which of four categories each of 12 statements about the Raspberry Pi Pico and Pico 2 W belongs to, with at least 10 of 12 correct on the first attempt.

**Time:** about 10 minutes.

**Activity:** Students sort all 12 statements alone. In pairs, they then rewrite each "Do not use" statement into one that works on both boards, and write a one-line prompt to an assistant that names the board, so the reply can be checked against it.

**Check for understanding:**

- `Pin(25, Pin.OUT)` runs without an error on the original Pico. Why is it still in Do not use in this course?
- Why is "The board has 520 KB of RAM" true for one board only, and how would you confirm it on the board in your hand?
- A program uses the `network` module. What happens if you run it on the original Pico, and which category does that put it in?

## References

- [Chapter 10: Board Differences](../../chapters/10-pico-micropython/index.md#board-differences)
- [Chapter 10: Outdated Pico Advice](../../chapters/10-pico-micropython/index.md#outdated-pico-advice)
- [Chapter 10: Onboard LED](../../chapters/10-pico-micropython/index.md#onboard-led)
- [Chapter 10: Pull-Up Resistor Setting](../../chapters/10-pico-micropython/index.md#pull-up-resistor-setting)
