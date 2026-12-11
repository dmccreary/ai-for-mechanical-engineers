---
title: "Prompt Revision Stepper"
description: "Step through a four-version prompt revision log for the sensor-pod torque and classify the defect in each reply against the 0.0736 N·m hand estimate."
image: /sims/prompt-revision-stepper/prompt-revision-stepper.png
og:image: /sims/prompt-revision-stepper/prompt-revision-stepper.png
status: built
library: p5.js
bloom_level: Understand
---

# Prompt Revision Stepper

<iframe src="main.html" width="100%" height="587px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/prompt-revision-stepper/main.html" width="100%" height="587px" scrolling="no"></iframe>
```

## Description

This MicroSim replays the chapter's revision log for the sensor-pod torque prompt, one version at a time. Each version shows the prompt, an illustrative reply, and the hand estimate from Chapter 3, 0.0736 N·m, with its 5% tolerance band of 0.0699 to 0.0773 N·m. Lines that are new in a version are highlighted.

For each reply you name the defect before the sim does: No checkable number, Number with no unit, Changed problem, Wrong step, or Matches the estimate. The sim then explains the defect and shows the one change made to the prompt for the next version. After version 4 a summary lays out the whole revision log, so you can see that each change targeted the defect just found and that the estimate made every defect visible. The replies were written for this exercise and are not output from any assistant.

## How to Use

1. Read the estimate, the prompt, and the reply. **Show full prompt** opens every prompt line in full, and **Show defect table** opens the chapter's table of the five defects.
2. Choose a defect from the list and press **Commit**. You get one try per version.
3. Read the feedback and the change made for the next version, then press **Next version**.
4. After version 4, press **Show revision log** to see the score and the log. Three of four shows mastery. **Try again** restarts at version 1.

## Lesson Plan

**Learning objective** (Understand): The learner will classify the defect in each of 4 replies in a prompt revision log by comparing the reply with a hand estimate of 0.0736 N·m, with at least 3 of the 4 classifications correct.

**Time:** about 8 minutes.

**Activity:** Students step through the log alone. Then, in pairs, they take the version 3 reply and write the one prompt line that would remove its defect, before checking it against version 4. Ask each pair what they would have done with the version 2 reply if they had no hand estimate.

**Check for understanding:**

- The version 2 reply says 73.6. Give two readings of that number, one that fails the requirement and one that meets it.
- The version 3 arithmetic is correct. Why is the reply still not acceptable?
- Why does the log stop at version 4 instead of asking for "a more careful answer"?

## References

- [Chapter 4: Iterative Refinement](../../chapters/04-context-privacy-iteration/index.md#iterative-refinement)
- [Chapter 4: Choosing the Next Move](../../chapters/04-context-privacy-iteration/index.md#choosing-the-next-move)
