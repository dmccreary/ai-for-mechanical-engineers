---
title: "Token Splitter and Estimator"
description: "Estimate the token count of five passages, from prose to MicroPython code, then see each one split into illustrative token chips."
image: /sims/token-splitter-estimator/token-splitter-estimator.png
og:image: /sims/token-splitter-estimator/token-splitter-estimator.png
status: built
library: p5.js
bloom_level: Apply
---

# Token Splitter and Estimator

<iframe src="main.html" width="100%" height="582px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/token-splitter-estimator/main.html" width="100%" height="582px" scrolling="no"></iframe>
```

## Description

Five passages appear one at a time with their word counts: plain English prose, a parts list full of part numbers and units, a six-line MicroPython snippet, a short torque calculation, and a paragraph in Spanish. You commit a token estimate for each before the sim splits the passage into colored token chips and shows the count and the tokens per word.

The splits are illustrative, and real tokenizers differ. The torque calculation ends with the chapter's sentence "The shoulder servo needs 0.0294 N·m," split the same way as in the chapter.

## How to Use

1. Read the passage and its word count, type your estimate, and press **Commit**. You get one try.
2. Compare your estimate with the count. An estimate within 25% counts as correct.
3. Press **Next passage**. After five passages the summary ranks the content types by tokens per word. Four of five within 25% shows mastery.

## Lesson Plan

**Learning objective** (Apply): The learner will estimate the token count of a text from its word count and content type, landing within 25% of the sim's displayed count for at least 4 of 5 passages.

**Time:** about 10 minutes.

**Activity:** Students apply the rule from the chapter (divide the word count by 0.75, and add about 20% for code and equations) to each passage before committing. After the summary, they write one sentence on where the rule failed and what allowance they would use instead.

**Check for understanding:**

- Why does the number 0.0294 cost four tokens when the word "needs" costs one?
- The code snippet has 18 words but 50 tokens. What would you add to the rule of thumb for code?
- Besides cost, what does a token count tell you before you paste a long document into an assistant?

## References

- [Chapter 2: Token](../../chapters/02-how-ai-assistants-work/index.md#token)
