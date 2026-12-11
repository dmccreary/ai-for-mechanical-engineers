---
title: "Problem Frame Readiness Judge"
description: "Judge eight problem cards for the sensor-pod arm as ready to decide or name the field that is the problem: givens, unknown, assumptions, or requirement."
image: /sims/problem-frame-readiness-judge/problem-frame-readiness-judge.png
og:image: /sims/problem-frame-readiness-judge/problem-frame-readiness-judge.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Problem Frame Readiness Judge

<iframe src="main.html" width="100%" height="592px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/problem-frame-readiness-judge/main.html" width="100%" height="592px" scrolling="no"></iframe>
```

## Description

Eight problem cards appear one at a time. Every card frames the same task: decide whether the shoulder servo can hold the sensor pod with the arm stretched out. Each card has four fields, the givens, the unknown, the assumptions, and the requirement, and most cards differ from the first card in only one field.

You apply the chapter's four-part test. A card is ready to decide when its unknown is a named quantity, every given has a number and a unit, every assumption is written down and consistent with the unknown, and the requirement is testable. For each card you judge it ready, or you name the field that fails the test. The values (50 g, 80 g, 150 mm, 100 mm, 0.18 N·m, 0.09 N·m) are the chapter's illustrative values.

## How to Use

1. Read the card. Press **Ready to decide**, or press the field after "Problem is in the:" that fails the test.
2. Press **Commit**. You get one try per card. The answer and the reason appear at once.
3. Press **Next card**. After eight cards the summary lists the cards you missed with their reasons. Seven of eight shows mastery. Press **Try again** to start over with all eight cards.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge whether each of 8 problem cards is ready to decide, and name the faulty field of each card that is not, with at least 7 of the 8 judgments correct.

**Time:** about 10 minutes.

**Activity:** Students judge the cards alone. Then, in pairs, they take each card that was not ready and rewrite the faulty field so the card passes the test, and check each other's rewrites against the four parts.

**Check for understanding:**

- Card 7 has the right numbers. Why is it still not ready, and what could go wrong in the calculation?
- "Whether the arm works well" is a fair question to ask. Why is it not a valid unknown?
- Card 8 states its assumption clearly. Why is a stated assumption still a problem here?

## References

- [Chapter 3: Checking the Frame](../../chapters/03-framing-problems-prompts/index.md#checking-the-frame)
- [Chapter 3: Givens and Unknowns](../../chapters/03-framing-problems-prompts/index.md#givens-and-unknowns)
- [Chapter 3: Requirement](../../chapters/03-framing-problems-prompts/index.md#requirement)
