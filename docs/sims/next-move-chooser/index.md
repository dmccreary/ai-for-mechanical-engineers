---
title: "Next Move Chooser"
description: "Recommend the best of seven prompt-revision moves for ten situations from the sensor-pod arm project, from adding a given to stopping and measuring."
image: /sims/next-move-chooser/next-move-chooser.png
og:image: /sims/next-move-chooser/next-move-chooser.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Next Move Chooser

<iframe src="main.html" width="100%" height="502px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/next-move-chooser/main.html" width="100%" height="502px" scrolling="no"></iframe>
```

## Description

Ten situations from the sensor-pod arm project appear one at a time. Each shows a prompt, a reply, or the state of a conversation, next to the project values: a 50 g pod on a 150 mm link, a hand estimate of 0.0736 N·m, and a 5% tolerance band of 0.0699 to 0.0773 N·m. For each one you recommend the best of the seven moves from the chapter's table, such as adding a missing given, asking a follow-up question about one step, starting a fresh conversation, or stopping to measure.

Several situations look alike on purpose. In two of them the prompt held the needed value and one step of the reply mishandled it; in another the prompt never gave the value at all. The right move depends on that difference, not on how wrong the number looks. The situations and replies were written for this exercise and are not output from any assistant.

## How to Use

1. Read the situation and compare any number in it with the estimate and the tolerance band.
2. Choose a move from the list and press **Commit**. You get one try per situation. **Show moves table** opens the chapter's table of situations and moves.
3. Read the feedback, then press **Next situation**.
4. After ten situations the summary lists the ones you missed with the correct move and the reason. Eight of ten shows mastery. **Try again** restarts at situation 1.

## Lesson Plan

**Learning objective** (Evaluate): The learner will recommend the best next move for each of 10 prompt-revision situations drawn from the sensor-pod arm project, with at least 8 of the 10 recommendations correct.

**Time:** about 12 minutes.

**Activity:** Students work alone, then compare with a partner. For each disagreement, the pair names the symptom that decides the move: a missing value, one wrong step, a leading question, a long chat, unknown givens, an untested line, or a reply inside the tolerance band. Finish by writing the exact follow-up question for situation 9.

**Check for understanding:**

- Situations 8 and 9 both give a torque far from 0.0736 N·m. Why does one call for adding a given and the other for a follow-up question?
- In situation 4, why does correcting the units inside the same chat not fix the problem?
- In situation 10, what new evidence would asking for "a more careful answer" provide?

## References

- [Chapter 4: Choosing the Next Move](../../chapters/04-context-privacy-iteration/index.md#choosing-the-next-move)
- [Chapter 4: Follow-Up Question](../../chapters/04-context-privacy-iteration/index.md#follow-up-question)
- [Chapter 4: Fresh Conversation Reset](../../chapters/04-context-privacy-iteration/index.md#fresh-conversation-reset)
- [Chapter 4: Prompt Comparison](../../chapters/04-context-privacy-iteration/index.md#prompt-comparison)
