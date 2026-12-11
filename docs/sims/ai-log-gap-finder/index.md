---
title: "AI Log Gap Finder"
description: "Read eight AI use log entries and decide whether each is complete or which one of its six required parts is missing or too vague to count."
image: /sims/ai-log-gap-finder/ai-log-gap-finder.png
og:image: /sims/ai-log-gap-finder/ai-log-gap-finder.png
status: built
library: p5.js
bloom_level: Analyze
---

# AI Log Gap Finder

<iframe src="main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/ai-log-gap-finder/main.html" width="100%" height="627px" scrolling="no"></iframe>
```

## Description

An AI use log entry has six parts: date, assistant and version, request, use, check, and decision. This MicroSim shows eight illustrative entries one at a time, each written by a student using the placeholder "Assistant A, version 4.2". Some entries are complete. Each of the others fails on exactly one part, either because the part is absent or because it is too vague for a classmate to repeat.

The six parts stay on screen as a reference below each entry. The hard cases are the entries that have text in every field and still fail: "looked right to me" is not a check, "the chat assistant" does not name an assistant or a version, and "help with the lab" does not say what was asked. Mastery is 7 of 8.

## How to Use

1. Read the entry and ask the question at the top: could a classmate repeat what this student did?
2. Compare each field with the six parts listed below the entry.
3. In the list below the drawing, choose **Complete** or the one part that is missing or too vague, then press **Answer**. You get one try per entry.
4. Read whether you were right and why, then press **Next entry**. After entry 8 the summary shows your score and the reason for each entry you missed. Press **Try again** to start over.

## Lesson Plan

**Learning objective** (Analyze): The learner will distinguish, for each of 8 AI use log entries, whether the entry is complete or which one of its six required parts is missing or too vague to count, with at least 7 of 8 correct.

**Time:** about 10 minutes.

**Activity:** Students work through the eight entries alone. In pairs, they rewrite each failing entry so that it would pass, changing only the one part that failed. Each pair then writes one log entry for a real use of an assistant from the past week and trades it with another pair to test.

**Check for understanding:**

- Entry 3 has text in all six fields. Why does it still fail, and what would a passing check say?
- Why does a log need a version and not only the name of the assistant?
- Entry 6 records a careful check but no decision. What could a reader not tell from it?

## References

- [Chapter 6: AI Use Disclosure](../../chapters/06-learning-with-ai-integrity/index.md#ai-use-disclosure)
- [Chapter 6: Course AI Policy](../../chapters/06-learning-with-ai-integrity/index.md#course-ai-policy)
- [Chapter 5: Verification Log](../../chapters/05-verifying-ai-output/index.md#verification-log)
