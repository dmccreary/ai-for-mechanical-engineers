---
title: "Board Difference Checker"
description: "The learner will judge which of four categories each of 12 statements about the Raspberry Pi Pico and Pico 2 W belongs to, with at least 10 of 12 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Board Difference Checker



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 10: Raspberry Pi Pico and MicroPython](../../chapters/10-pico-micropython/index.md).

```text
Type: microsim
**sim-id:** board-difference-checker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge which of four categories each of 12 statements about the Raspberry Pi Pico and Pico 2 W belongs to, with at least 10 of 12 correct on the first attempt.

**Prerequisites:** Raspberry Pi Pico, Raspberry Pi Pico 2 W, board differences, MicroPython firmware, onboard LED, pull-up resistor setting, GPIO pin and the 5 V rule, Wi-Fi on Pico 2 W, outdated Pico advice (all defined in the chapter above this block).

**Evidence of Mastery:** For each of the 12 statements the learner commits one of four categories before the reason is shown. A judgment is correct when it matches the Correct category column in Content. Mastery is 10 of 12 correct on the first attempt. Reading the reasons afterward is not evidence.

**Misconceptions:** (1) Pico code that runs on one board runs unchanged on the other. (2) Code that runs without an error is correct. (3) The Pico 2 W is the original Pico with Wi-Fi added and nothing else changed. (4) Any Pico answer found online or from an assistant applies to the board in hand.

**Instructional Rationale:** Sorting assistant-style statements by which board they hold for makes the learner perform the check the chapter teaches: name the board, then test the claim against it. The "do not use" category gives practice rejecting claims that look plausible.

**Content:**

The four categories are: Works on both boards, Original Pico only, Pico 2 W only, and Do not use in this course. The 12 statements, in fixed order:

| # | Statement shown to the learner | Correct category | Why (shown as feedback) |
|---|---|---|---|
| 1 | "Turn on the onboard LED with `Pin(25, Pin.OUT)`." | Original Pico only | On the Pico 2 W the LED is on the wireless chip, so GPIO 25 does not reach it. |
| 2 | "Turn on the onboard LED with `Pin("LED", Pin.OUT)`." | Works on both boards | The name `"LED"` selects the correct connection on each board. |
| 3 | "Join a Wi-Fi network with the `network` module." | Pico 2 W only | The original Pico has no wireless chip. |
| 4 | "Install MicroPython by dropping the RPI_PICO firmware file onto the board in boot mode." | Original Pico only | Firmware is made for one board, and the Pico 2 W has its own file. |
| 5 | "Read a button wired between a pin and ground with `Pin.PULL_UP`." | Works on both boards | A pull-up with the button to ground is the course pattern for both boards. |
| 6 | "Read a button wired to 3.3 V with `Pin.PULL_DOWN`." | Do not use in this course | A pull-down can misread on some Pico 2 family chips, and our code must work on both boards. |
| 7 | "Read a potentiometer on GP26 with `ADC(Pin(26)).read_u16()`." | Works on both boards | GP26 is an analog pin on both boards, and the call is the same. |
| 8 | "Load a 1 MB table of numbers into a list in RAM." | Do not use in this course | Neither board has 1 MB of RAM, typically 264 KB and 520 KB. |
| 9 | "Connect the HC-SR04's 5 V echo wire straight to GP3." | Do not use in this course | A 5 V signal must never go on a GPIO pin. |
| 10 | "Power a 3.3 V sensor from the 3V3(OUT) pin, pin 36." | Works on both boards | Pin 36 supplies 3.3 V on both boards, which have the same header layout. |
| 11 | "Set up the LED with `import board` and `import digitalio`." | Do not use in this course | Those modules belong to CircuitPython, not MicroPython. |
| 12 | "The board has 520 KB of RAM." | Pico 2 W only | The original Pico has 264 KB. |

There are 4 statements in Works on both boards (2, 5, 7, 10), 2 in Original Pico only (1, 4), 2 in Pico 2 W only (3, 12), and 4 in Do not use in this course (6, 8, 9, 11).

**Provenance:** The statements and categories come from the chapter's Board Differences table, the Onboard LED, Pull-Up Resistor Setting, GPIO Pin, and Outdated Pico Advice sections, and the Pinout Diagram table. The RAM figures are typical values stated in the chapter, with the instruction to confirm them against the data sheet.

**Rules:** A statement belongs to Works on both boards only if it is correct on the original Pico and on the Pico 2 W and breaks no course rule. It belongs to Do not use in this course if it breaks a course rule or is wrong on both boards, even if it would run on one board. The score counts first commitments only.

**Learner Activity:**

1. The learner reads statement 1 and the four categories.
2. The learner chooses a category and presses Commit.
3. The sim shows whether the choice was right and the Why sentence. The learner presses Next.
4. After statement 12, the sim shows the count correct out of 12, and each missed statement with its correct category and Why sentence.

**Feedback:** Twelve statements, fixed order, one attempt each. Correct: "Correct: <category>. <Why>". Incorrect: "Not quite: <category>. <Why>". A running count "Correct: n of 12" is shown. The summary says "Mastery reached" when the count is 10 or more, and otherwise says "Re-read the Board Differences and Outdated Pico Advice sections and try again"; trying again restarts at statement 1.

**Starting State:** Statement 1, the four categories, and the question "Which boards is this true for, and is it allowed in this course?"

**Chapter Anchors:** The chapter's Board Differences table (RAM 264 KB and 520 KB typical, wireless on the W board only, separate firmware files, the `"LED"` name, pull-up only), the table of outdated advice, and the statement that the header layout is the same on both boards.
```

## Related Resources

- [Chapter 10: Raspberry Pi Pico and MicroPython](../../chapters/10-pico-micropython/index.md)
