---
title: "Context Window Slider"
description: "The learner will calculate the exchange number at which a conversation overflows a given context window, and state which early instruction is lost."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Context Window Slider



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 2: How AI Assistants Work and Where They Fail](../../chapters/02-how-ai-assistants-work/index.md).

```text
Type: microsim
**sim-id:** context-window-slider<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the exchange number at which a conversation overflows a given context window, and state which early instruction is lost.

**Prerequisites:** token, context window, conversation memory, context overflow (all defined in the sections above).

**Evidence of Mastery:** For 3 different window sizes and per-exchange token counts, the learner types the overflow exchange number before the animation runs. Mastery is 3 of 3 within one exchange of the computed value.

**Misconceptions:** (1) The assistant remembers the whole chat forever. (2) A bigger window removes the need to restate key facts. (3) The assistant warns you when something is dropped.

**Instructional Rationale:** The calculation is simple, but seeing the oldest messages fade out makes the cost of overflow concrete, and it ties a number to the behavior that learners otherwise notice only as odd answers.

**Content:**

A horizontal tape of message blocks. Each exchange adds a block of a chosen token size. A bracket shows the window, drawn as a fixed-width frame. Blocks that slide out of the left edge fade to gray. Message 1 is labeled "Use SI units. Board: Pico 2 W." Three scenarios: (window 8,000, 600 per exchange), (window 4,000, 500 per exchange), (window 16,000, 1,200 per exchange).

**Controls:**

- Select a scenario.
- Input "Overflow exchange" for the learner's prediction.
- Button "Add exchange" and button "Run to the end".

**Learner Activity:**

1. The learner calculates the exchange at which the total first exceeds the window and enters it.
2. The learner presses Run to the end and watches the tape slide.
3. The sim reports which message dropped first and shows a sample question and the assistant's likely drifted answer, such as the answer in feet and pounds.

**Feedback:** "Correct: overflow at exchange n" or "Not quite: divide the window size by the tokens per exchange." After the run: "The first message, with your units and board, is no longer visible to the model."

**Starting State:** The first scenario, one message on the tape, no prediction entered.

**Chapter Anchors:** The 8,000-token window, 600 tokens per exchange, the overflow at exchange 14, and the first message that names SI units and the Pico 2 W.
```

## Related Resources

- [Chapter 2: How AI Assistants Work and Where They Fail](../../chapters/02-how-ai-assistants-work/index.md)
