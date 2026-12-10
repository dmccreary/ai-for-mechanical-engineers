---
title: "AI Log Gap Finder"
description: "The learner will distinguish, for each of 8 AI use log entries, whether the entry is complete or which one of its six required parts is missing or too vague to count, with at least 7 of 8 correct."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# AI Log Gap Finder



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 6: Learning with AI and Academic Integrity](../../chapters/06-learning-with-ai-integrity/index.md).

```text
Type: microsim
**sim-id:** ai-log-gap-finder<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish, for each of 8 AI use log entries, whether the entry is complete or which one of its six required parts is missing or too vague to count, with at least 7 of 8 correct.

**Prerequisites:** AI use disclosure, AI use log and its six parts (date, assistant and version, request, use, check, decision), and verification log (all defined in this chapter above this block or in Chapter 5).

**Evidence of Mastery:** For each entry, the learner chooses one of seven options: Complete, or the name of the one missing or vague part. A choice is correct when it matches the answer table in Content. Mastery is at least 7 of 8 correct. Each committed choice is evidence. Reading the six-part list is exploration.

**Misconceptions:** (1) A field that has text in it is a complete field. (2) "Looks right to me" counts as a check. (3) Naming the chat tool without a version is enough. (4) Recording the request alone is a log.

**Instructional Rationale:** Analyze-level work asks the learner to separate parts of a whole and decide which one fails a criterion. Entries that look alike but fail in different places make the learner compare each field against what the field must contain.

**Content:**

The six parts: Date, Assistant and version, Request, Use, Check, Decision. A part counts as missing if it is absent or too vague to let someone repeat it. The seven answer options are Complete, Date, Assistant and version, Request, Use, Check, Decision. The eight entries, in the answer table:

| # | Entry shown to the learner | Correct answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | Date: Oct 14. Assistant: A, version 4.2. Request: explain why a uniform link's weight acts at its midpoint. Use: the midpoint idea, not its wording. Check: recomputed 0.025 × 9.81 × 0.075 = 0.0184 N·m by hand. Decision: kept my own wording. | Complete | All six parts are present and specific. |
| 2 | Assistant: A, version 4.2. Request: quiz me on the verification checklist. Use: its ten questions. Check: scored my answers against Chapter 5. Decision: restudy the three I missed. | Date | There is no date, so the entry cannot be placed in time. |
| 3 | Date: Oct 15. Assistant: A, version 4.2. Request: suggest a unit check for my servo torque calculation. Use: its suggestion to carry units through. Check: looked right to me. Decision: kept the calculation. | Check | "Looked right to me" names no test that could have failed. |
| 4 | Date: Oct 16. Assistant: the chat assistant. Request: explain a torque analogy. Use: the wrench analogy. Check: asked where the analogy fails and compared the answer with Chapter 1. Decision: used the wrench analogy in my notes. | Assistant and version | "The chat assistant" does not say which assistant or which version. |
| 5 | Date: Oct 17. Assistant: A, version 4.2. Request: find the first wrong step in my arm torque solution. Check: redid the step by hand and got 0.0392 N·m. Decision: corrected step 2. | Use | The entry does not say which part of the reply was used in the work. |
| 6 | Date: Oct 18. Assistant: A, version 4.2. Request: draft five practice problems with no answers. Use: problems 1, 2, and 4. Check: solved each by hand, then compared with the key and found the key for problem 3 was ten times too large. | Decision | There is no statement of what was kept, changed, or rejected. |
| 7 | Date: Oct 19. Assistant: A, version 4.2. Request: help with the lab. Use: its outline. Check: compared the outline with the lab handout. Decision: rewrote the outline in my own words. | Request | "Help with the lab" is too vague to say what was asked. |
| 8 | Date: Oct 21. Assistant: A, version 4.2. Request: explain why my servo on a Pico 2 W jitters when it moves. Use: its advice to power the servo from a separate supply with a shared ground. Check: wired the separate supply with a shared ground and watched the servo for 60 seconds. Decision: kept the separate supply and rejected its advice to change the signal pin. | Complete | All six parts are present, specific, and the board is named. |

**Provenance:** All entries are written for this chapter, are illustrative, and are labeled so in the sim. The six parts come from the chapter section "AI Use Disclosure". "Assistant A, version 4.2" is a placeholder and not a real product.

**Rules:** The 8 entries are shown in a fixed order. Each entry has exactly one correct answer from the seven options. A choice is committed when the learner presses Answer. Mastery is met when the number of correct answers is >= 7.

**Learner Activity:**

1. The learner reads an entry and the six-part list.
2. The learner chooses Complete or the single part that is missing or too vague, and presses Answer.
3. The sim shows whether the choice was correct and the "Why" text.
4. After the eighth entry the sim shows the score and the list of entries answered incorrectly with their reasons. The learner should notice that three entries have text in every field and still fail or pass on how specific it is.

**Feedback:** Eight entries, fixed order, one attempt each. After each answer the sim shows correct or incorrect, the correct answer, and the "Why" text. The final score is "<n> of 8 correct", with the line "Mastery needs 7 of 8."

**Starting State:** Entry 1 and the six-part list are shown, with the question "Could a classmate repeat what this student did?"

**Chapter Anchors:** The chapter names the six parts of a log entry as date, assistant and version, request, use, check, and decision, and states that the board is named in the prompt for hardware questions.
```

## Related Resources

- [Chapter 6: Learning with AI and Academic Integrity](../../chapters/06-learning-with-ai-integrity/index.md)
