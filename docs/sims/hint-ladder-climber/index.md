---
title: "Hint Ladder Climber"
description: "Use a five-rung hint ladder, one rung at a time, after an unaided first attempt, to find the torque of a uniform link's weight on two problems."
image: /sims/hint-ladder-climber/hint-ladder-climber.png
og:image: /sims/hint-ladder-climber/hint-ladder-climber.png
status: built
library: p5.js
bloom_level: Apply
---

# Hint Ladder Climber

<iframe src="main.html" width="100%" height="647px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/hint-ladder-climber/main.html" width="100%" height="647px" scrolling="no"></iframe>
```

## Description

Two illustrative torque problems ask for the torque of a uniform link's weight about its shoulder end: a 40 g link 200 mm long, then a 30 g link 240 mm long. The hint ladder from the chapter sits below each problem with all five rungs locked: name the idea, ask a guiding question, give the setup, fill in blanks, and show a similar solved problem.

You must type an unaided answer before any rung unlocks. A wrong answer opens only the next rung, and you answer again after each one, so you take only the help your mistake calls for. Three common mistakes get their own feedback: putting the weight at the far end of the link, leaving the mass in grams, and stopping at the force. An answer counts as correct within 0.0005 N·m of the model answer, \( m g (L/2) \) with \( g = 9.81 \) m/s². The sim records the highest rung you needed for each problem.

## How to Use

1. Read Problem A and type your torque in N·m in the box below the drawing. Press **Submit** or Enter.
2. If the answer is wrong, read the feedback. Try again, or press **Request rung 1** to unlock the first hint. The next rung unlocks only after another wrong answer.
3. Keep answering after each rung. A correct answer records the rung you reached. A wrong answer at rung 5 shows the worked solution and records the problem as missed.
4. Press **Next problem** for Problem B, then **Show summary** to see the rung count for each problem. Mastery is a correct answer on both problems at rung 3 or lower. Press **Try again** to start over.

## Lesson Plan

**Learning objective** (Apply): The learner will use a five-rung hint ladder, one rung at a time, to reach a correct torque within 0.0005 N·m on two problems, after first committing an unaided attempt.

**Time:** about 10 minutes.

**Activity:** Students work both problems alone and write down their rung counts. In pairs, each student explains which rung finally unblocked them and what the wrong answer before it was. The pair then writes a five-rung ladder of their own for a third link, 60 g and 300 mm long, and swaps it with another pair.

**Check for understanding:**

- A classmate answers 0.0785 N·m for Problem A. Which rung is the least help that would fix this mistake, and why?
- Why does rung 4 count as more help than rung 2, even though rung 4 is shorter?
- A student always needs rung 5 on torque problems. What does the chapter suggest they do instead of climbing the ladder again?

## References

- [Chapter 6: Hint Ladder](../../chapters/06-learning-with-ai-integrity/index.md#hint-ladder)
- [Chapter 6: Attempt-First Rule](../../chapters/06-learning-with-ai-integrity/index.md#attempt-first-rule)
- [Chapter 6: Productive Struggle](../../chapters/06-learning-with-ai-integrity/index.md#productive-struggle)
