---
title: "Context Window Slider"
description: "Predict the exchange at which a chat overflows its context window, then watch the first message, with the units and board, slide out of view."
image: /sims/context-window-slider/context-window-slider.png
og:image: /sims/context-window-slider/context-window-slider.png
status: built
library: p5.js
bloom_level: Apply
---

# Context Window Slider

<iframe src="main.html" width="100%" height="632px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/context-window-slider/main.html" width="100%" height="632px" scrolling="no"></iframe>
```

## Description

A conversation is drawn as a tape of exchange blocks. Each block is as wide as the tokens it uses, and a fixed frame marks the context window. Message 1, at the start of exchange 1, says "Use SI units. Board: Pico 2 W." When the conversation grows longer than the window, the oldest tokens slide out of the frame and turn gray, and message 1 is the first thing lost.

The three scenarios are a window of 8,000 tokens at 600 tokens per exchange (the chapter's example), 4,000 at 500, and 16,000 at 1,200. The overflow exchange is the first exchange whose running total exceeds the window: divide the window by the tokens per exchange, keep the whole number of exchanges that fit, and add one.

## How to Use

1. Choose a scenario and calculate the exchange at which the conversation first overflows. Type it in **Overflow exchange**.
2. Press **Add exchange** to add one exchange at a time, or **Run to the end** to watch the tape slide. Your first press locks in your prediction.
3. When the tape reaches the overflow, read the feedback. At the end, read which message was lost and the drifted answer that follows. **Reset** clears the current scenario so you can try it again.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate the exchange number at which a conversation overflows a given context window, and state which early instruction is lost.

**Time:** about 10 minutes.

**Activity:** Students calculate all three overflow exchanges on paper before opening the sim, then check each scenario. Mastery is 3 of 3 within one exchange. Pairs then compare scenarios 1 and 3: the window doubled, so why did the overflow happen at the same exchange?

**Check for understanding:**

- In the 4,000-token scenario, 4,000 / 500 is exactly 8. Why is the overflow at exchange 9 and not 8?
- After the overflow, the assistant answers in ft·lbf. What did it lose, and how would you have noticed?
- Name two habits that protect a long chat from losing your first instructions.

## References

- [Chapter 2: Context Overflow](../../chapters/02-how-ai-assistants-work/index.md#context-overflow)
- [Chapter 2: Context Window](../../chapters/02-how-ai-assistants-work/index.md#context-window)
