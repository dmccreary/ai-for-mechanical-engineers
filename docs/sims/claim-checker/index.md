---
title: "Claim Checker"
description: "Judge eight confident assistant statements as supported, wrong value, or invented source, and choose the check that would settle each."
image: /sims/claim-checker/claim-checker.png
og:image: /sims/claim-checker/claim-checker.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Claim Checker

<iframe src="main.html" width="100%" height="572px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/claim-checker/main.html" width="100%" height="572px" scrolling="no"></iframe>
```

## Description

Eight statements appear one at a time as if from an AI assistant, all in the same plain, confident style, so tone gives no clue. For each one you decide whether it is supported, a wrong value, or an invented source, and you choose the check that would settle it: a data sheet or reference, a recomputation with units, a search for the source, or asking the assistant again.

The statements include the chapter's 6061 temper mix-up, the 20 g marker, and the Hartwell and Ng reference, which was invented for this exercise. The wrong statements are constructed errors of the kinds the chapter describes, not quotations from any assistant.

## How to Use

1. Read the statement and press **Supported**, **Wrong value**, or **Invented source**.
2. Choose a check from the list and press **Commit**. You get one try. A statement counts as correct only when both the judgment and the check match the key.
3. Read the key and the reason, then press **Next statement**. After eight statements the summary lists the ones you missed. Six of eight shows mastery.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge eight assistant statements as supported, wrong value, or invented source, and name the check that would settle each, scoring at least 6 of 8 on the first judgment.

**Time:** about 10 minutes.

**Activity:** Students work alone, then compare their missed statements with a partner. For each miss, the pair writes the exact search or calculation they would run, and what result would prove the statement wrong.

**Check for understanding:**

- "A 20 g mass weighs about 2 N" has the right unit. Why is a correct unit not enough?
- Why is asking the assistant again a weak check, even when the second answer agrees with the first?
- The Hartwell and Ng reference has authors, a year, a journal, a volume, and page numbers. What single search would expose it?

## References

- [Chapter 2: Where Assistants Fail](../../chapters/02-how-ai-assistants-work/index.md#where-assistants-fail)
- [Chapter 2: Invented Reference](../../chapters/02-how-ai-assistants-work/index.md#invented-reference)
- [Chapter 2: Hallucination](../../chapters/02-how-ai-assistants-work/index.md#hallucination)
