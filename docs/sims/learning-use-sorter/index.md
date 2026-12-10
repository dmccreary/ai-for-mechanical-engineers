---
title: "Learning Use Sorter"
description: "The learner will judge whether each of 12 described uses of an AI assistant is tutor use, answer-machine use, or a case for working without AI, with at least 10 of 12 correct on the first placement."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Learning Use Sorter



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 6: Learning with AI and Academic Integrity](../../chapters/06-learning-with-ai-integrity/index.md).

```text
Type: microsim
**sim-id:** learning-use-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of 12 described uses of an AI assistant is tutor use, answer-machine use, or a case for working without AI, with at least 10 of 12 correct on the first placement.

**Prerequisites:** tutor use, answer-machine use, cognitive offloading, attempt-first rule, when not to use AI, academic integrity (all defined in the chapter above this block).

**Evidence of Mastery:** The learner places each of the 12 items into one of three bins and then presses Check. A placement is correct when it matches the answer table in Content. Mastery is at least 10 of 12 correct on the first Check. Moving items between bins before Check and reading a reason after Check are exploration. Only the first Check counts as evidence.

**Misconceptions:** (1) Any use of an assistant is cheating. (2) Using an assistant only to check finished work is always acceptable. (3) A use that helps me finish faster is a learning use. (4) Disclosing a use makes any use acceptable.

**Instructional Rationale:** Judging requires applying criteria to cases. All twelve items mention an assistant, so the learner cannot sort by surface features and must apply the three criteria: who does the thinking, whether the answer can be checked, and whether the rules allow it.

**Content:**

The three bins are Tutor use, Answer-machine use, and Work without AI. The twelve items, in the answer table:

| # | Item shown to the learner | Correct bin | Why (shown as feedback) |
|---|---|---|---|
| 1 | I wrote my own torque estimate and setup, then asked the assistant to point out the first step that looks wrong. | Tutor use | The learner made an attempt first and the assistant responds to it. |
| 2 | I pasted the whole lab handout and asked for the finished report. | Answer-machine use | The assistant produced the work the learner was supposed to produce. |
| 3 | I asked the assistant to quiz me on the ten verification steps and not reveal any answer until I replied. | Tutor use | This is retrieval practice, and the learner does the recall. |
| 4 | During a quiz whose rules say no AI, I opened an assistant on my phone. | Work without AI | The rules of the quiz forbid it, so the right choice is to work unaided. |
| 5 | I asked the assistant to write the MicroPython that reads my sensor and submitted it without running it. | Answer-machine use | The learner neither did nor checked the work. |
| 6 | I asked the assistant for a second analogy for torque, then asked where the analogy fails. | Tutor use | An analogy request followed by an analogy breakdown keeps the learner thinking. |
| 7 | I am starting the first practice problem on a new topic and have tried nothing yet. | Work without AI | The attempt-first rule says the first attempt is made without help. |
| 8 | I asked for five practice problems with no answers, solved them, and then asked for the key. | Tutor use | The learner solved first and used the key to check. |
| 9 | My sensor failed, so I asked the assistant to produce realistic readings for my lab table. | Answer-machine use | Invented readings are fabricated data, which breaks academic integrity even if disclosed. |
| 10 | Before powering the full arm, I asked the assistant to tell me it is safe to switch on. | Work without AI | The assistant cannot read the supply label or test the emergency stop on the bench. |
| 11 | I asked the assistant to explain the data sheet's stall torque table, then checked each row against the PDF. | Tutor use | The assistant explains and the learner checks against the primary source. |
| 12 | I wanted worked answers to a question my instructor marked as not to be shared, so I considered pasting it. | Work without AI | Restricted course material must not be pasted into an assistant. |

**Provenance:** All twelve items are written for this chapter and are labeled illustrative in the sim. The criteria come from the chapter sections "Learning with AI", "Attempt-First Rule", "When Not to Use AI", and "Academic Integrity".

**Rules:** The 12 items are shown in a shuffled order each session. Check is available only when all 12 are placed. The score is the number of correct placements. Mastery is met when the score on the first Check is >= 10. An item may be moved between bins any number of times before Check, and not after.

**Learner Activity:**

1. The learner reads each item and places it into one of the three bins.
2. When all items are placed, the learner presses Check.
3. The sim marks each placement and shows the "Why" text for every incorrect one. The learner should notice that items 4, 7, 10, and 12 are cases where no assistant should be used at all.
4. The learner may press Try Again to shuffle and sort again. Only the first Check is recorded as evidence.

**Feedback:** One attempt counts. After Check, correct items show a confirmation and incorrect items show the "Why" text and the correct bin. The score is displayed as "<n> of 12 correct", with the line "Mastery needs 10 of 12 on the first Check."

**Starting State:** Twelve unplaced items and three empty bins. The question on screen is "In each case, who is doing the thinking, and is an assistant allowed?"

**Chapter Anchors:** The chapter defines tutor use and answer-machine use in "Learning with AI" and lists five situations under "When Not to Use AI": no-AI rules, a first attempt, an unverifiable answer, a hardware safety decision, and private or restricted content.
```

## Related Resources

- [Chapter 6: Learning with AI and Academic Integrity](../../chapters/06-learning-with-ai-integrity/index.md)
