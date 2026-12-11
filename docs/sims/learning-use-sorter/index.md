---
title: "Learning Use Sorter"
description: "Judge twelve uses of an AI assistant as tutor use, answer-machine use, or a case for working without AI, then check all placements at once."
image: /sims/learning-use-sorter/learning-use-sorter.png
og:image: /sims/learning-use-sorter/learning-use-sorter.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Learning Use Sorter

<iframe src="main.html" width="100%" height="612px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/learning-use-sorter/main.html" width="100%" height="612px" scrolling="no"></iframe>
```

## Description

Twelve short cases describe a student using an AI assistant: asking it to find the first wrong step in their own setup, pasting a lab handout for a finished report, asking it to invent readings after a sensor failed, asking it whether the arm is safe to switch on, and others. Every case mentions an assistant, so the wording alone does not give the answer. You sort each case into one of three bins:

- **Tutor use:** you stay the one who thinks, and the assistant asks, hints, explains, quizzes, or finds a mistake in your work.
- **Answer-machine use:** the assistant produces the work you were supposed to produce.
- **Work without AI:** the situation rules an assistant out, because of no-AI rules, a first attempt, an answer you could not check, a hardware safety decision, or restricted content.

The cases appear in a new shuffled order each time. You may move cases between bins as often as you like until you press **Check**. The summary then gives your score, the correct bin and reason for every case you missed, and which cases were ones where no assistant belongs at all. Only the first Check of a session counts toward mastery, which is 10 of 12. All cases are illustrative.

## How to Use

1. Read the case in the box, then press **Tutor use**, **Answer-machine use**, or **Work without AI**. The case moves into that bin as a numbered chip, and the next unplaced case appears.
2. Use **Previous** and **Next** to revisit any case. Pressing a different bin moves the case that is showing.
3. When all twelve are placed, press **Check**. Placements lock and the summary appears. Scroll it to read every reason.
4. Press **Try again** to shuffle and sort again. Your first score stays as the one that counts.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge whether each of 12 described uses of an AI assistant is tutor use, answer-machine use, or a case for working without AI, with at least 10 of 12 correct on the first placement.

**Time:** about 10 minutes.

**Activity:** Students sort alone and record their first score. In groups of three, each student defends one case the group disagreed on using the three questions: who is doing the thinking, could the answer be checked, and do the rules allow an assistant? The group then rewrites one answer-machine case so that it becomes tutor use.

**Check for understanding:**

- A student disclosed that an assistant produced their lab readings. Why does disclosure not move this case out of answer-machine use?
- Using an assistant only to check a finished answer sounds harmless. In which situation from the chapter is it still the wrong choice?
- Why does a first attempt at a new topic belong in Work without AI rather than Tutor use?

## References

- [Chapter 6: Learning with AI](../../chapters/06-learning-with-ai-integrity/index.md#learning-with-ai)
- [Chapter 6: Attempt-First Rule](../../chapters/06-learning-with-ai-integrity/index.md#attempt-first-rule)
- [Chapter 6: When Not to Use AI](../../chapters/06-learning-with-ai-integrity/index.md#when-not-to-use-ai)
- [Chapter 6: Academic Integrity](../../chapters/06-learning-with-ai-integrity/index.md#academic-integrity)
