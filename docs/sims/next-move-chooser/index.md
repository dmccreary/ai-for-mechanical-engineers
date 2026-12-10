---
title: "Next Move Chooser"
description: "The learner will recommend the best next move for each of 10 prompt-revision situations drawn from the sensor-pod arm project, with at least 8 of the 10 recommendations correct."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Next Move Chooser



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 4: Context, Privacy, and Prompt Iteration](../../chapters/04-context-privacy-iteration/index.md).

```text
Type: microsim
**sim-id:** next-move-chooser<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** recommend<br/>
**Learning Objective:** The learner will recommend the best next move for each of 10 prompt-revision situations drawn from the sensor-pod arm project, with at least 8 of the 10 recommendations correct.

**Prerequisites:** iterative refinement, tolerance, follow-up question, ask before answering, leading question bias, fresh conversation reset, prompt comparison, context overflow, the seven moves in the table in the section "Choosing the Next Move" (all defined in the sections above; context overflow is defined in Chapter 2).

**Evidence of Mastery:** For each of the 10 situations the learner commits one of seven moves before the correct move is shown. A recommendation is correct when it matches the Move column in Content. Mastery is 8 of 10 correct on the first commit. Reading the reason after a commit is feedback and not evidence.

**Misconceptions:** (1) When a reply is wrong, ask "Are you sure?" (2) Keep rewording until the reply sounds right. (3) A long conversation always has more context and so gives better answers. (4) A leading question is fine if I am probably right. (5) One reply per prompt version is enough to compare prompts.

**Instructional Rationale:** Evaluate-level recommendation means choosing among options by applying criteria to a case. Each situation shows a prompt, a reply, and the estimate together, so the learner must read the symptom, name the defect, and choose the move that fits it, instead of recalling a list.

**Content:**

The learner always sees the sensor-pod values from Chapter 3 (pod 50 g, link 150 mm, estimate 0.0736 N·m) and the tolerance rule "within 5% of the estimate", which is 0.0699 to 0.0773 N·m. The seven moves offered as choices, named exactly:

- Add the missing given or constraint
- Ask a follow-up question about one step
- Rewrite the question neutrally
- Start a fresh conversation with a short summary
- Ask the assistant to ask you questions first
- Run a prompt comparison
- Stop revising and verify by measurement

The 10 situations, in this fixed order. All values are labeled "illustrative".

| # | Situation shown to the learner | Move | Why (shown as feedback) |
|---|---|---|---|
| 1 | Your prompt: "Will my servo lift my arm with a sensor on it?" Reply: "Probably. Most hobby servos can lift a small sensor." | Add the missing given or constraint | The prompt has no values, so the reply has no number to check. Add the goal and the givens. |
| 2 | Your prompt had every given. Reply: "Result: 0.069 N·m, PASS." Step 3 of the reply uses g = 9.18 m/s². | Ask a follow-up question about one step | The prompt was complete and the error sits in one step: 0.050 × 9.18 × 0.150 = 0.069 N·m, which is about 6% below the estimate. Ask which value of g that step used and where it comes from. |
| 3 | Your prompt: "I'm sure a 0.18 N·m servo is plenty for a 50 g pod at 150 mm, right?" Reply: "Yes, that is plenty." The reply shows no calculation. | Rewrite the question neutrally | The question states the answer you hope for, and the reply agrees without calculating. Remove the verdict and ask for the calculation. |
| 4 | The chat is at exchange 14, each exchange about 600 tokens, window 8,000 tokens. Message 1 said "Use SI units. Board: Raspberry Pi Pico 2 W." The latest reply gives a torque in lbf·in. | Start a fresh conversation with a short summary | 14 × 600 = 8,400 tokens is more than the window, so message 1 has dropped out. Start fresh with a short summary that restates the units and the board. |
| 5 | You are about to ask what power supply a two-joint servo arm needs. You have not studied the topic and cannot say which facts are missing. | Ask the assistant to ask you questions first | You cannot list the missing givens yourself. Asking for questions first shows what the assistant would otherwise guess. |
| 6 | You added the line "Audience: an experienced engineer." The reply got shorter. You cannot tell whether the line or chance caused it. | Run a prompt comparison | One reply per version cannot separate the line from random variation. Run each version three times in fresh conversations and compare. |
| 7 | Reply: "The torque is 0.074 N·m. It is below the 0.09 N·m limit, so the requirement is met." It uses only the assumptions in your prompt. | Stop revising and verify by measurement | 0.074 is inside the tolerance band and the assumptions are yours. The stop rule is met, so measure the real arm. |
| 8 | Your prompt never gave the pod mass. Reply: "Result: 0.147 N·m, FAIL." The steps use a pod mass of 100 g. | Add the missing given or constraint | The reply used a value you never gave: 0.100 × 9.81 × 0.150 = 0.147 N·m. State the 50 g pod mass in the prompt. |
| 9 | Your prompt said "pod mass 50 g." Reply step 1: "Convert the pod mass: 50 g = 0.50 kg." Result: 0.736 N·m. | Ask a follow-up question about one step | The given was in the prompt and one step converted it wrongly, since 50 g is 0.050 kg. The result is ten times the estimate. Ask about step 1. |
| 10 | Reply: "Result: 0.0736 N·m, PASS." The assumptions it lists are the ones you gave. A classmate suggests asking again for "a more careful answer" to be safe. | Stop revising and verify by measurement | The reply meets the stop rule, and asking again adds no evidence. The evidence now comes from the bench. |

The answer key uses "Add the missing given or constraint" twice, "Ask a follow-up question about one step" twice, "Stop revising and verify by measurement" twice, and each of the other four moves once.

**Provenance:** The moves come from the chapter's table in the section "Choosing the Next Move". The values (50 g, 150 mm, 0.0736 N·m, 0.09 N·m, 8,000-token window, 600 tokens per exchange, exchange 14) come from this chapter and Chapters 2 and 3. The situations and replies are written for this sim, are illustrative, and are not output from any assistant. The sim labels them "illustrative".

**Rules:** Each situation has exactly one correct move, as in the Move column. A recommendation is correct when it equals that column. The score counts correct first commits only. Situation 2 and situation 9 differ from situation 8 in one way: in 2 and 9 the prompt contained the needed value and the reply mishandled it, and in 8 the prompt lacked the value.

**Learner Activity:**

1. The learner reads a situation and chooses one of the seven moves.
2. The sim reveals whether the choice is correct and shows the Why sentence for that situation.
3. The learner moves to the next situation. This repeats until all 10 are done.
4. A summary shows the count correct out of 10 and lists each missed situation with its correct move and Why sentence.

**Feedback:** Ten situations, fixed order, one attempt each. Correct: "Correct: <move>. <Why>". Incorrect: "Not quite: <move>. <Why>". A running count "Correct: n of 10" is shown. The summary says "Mastery reached" when the count is 8 or more, and otherwise shows the table of seven moves again with "Review the table and try again". Trying again restarts at situation 1.

**Starting State:** Situation 1 with the seven moves, and the question "What is the best next move?"

**Chapter Anchors:** The seven moves and their wording match the table in "Choosing the Next Move". The tolerance is 5% around 0.0736 N·m. The window is 8,000 tokens, each exchange is about 600 tokens, and exchange 14 reaches 8,400 tokens. The torque with a 100 g pod is 0.147 N·m.
```

## Related Resources

- [Chapter 4: Context, Privacy, and Prompt Iteration](../../chapters/04-context-privacy-iteration/index.md)
