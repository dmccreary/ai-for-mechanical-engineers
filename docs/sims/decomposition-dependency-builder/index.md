---
title: "Decomposition Dependency Builder"
description: "Place six subproblems of the sensor-pod arm task into four rounds by what each one needs, then see the plan drawn with arrows and move subproblems to see which lose their inputs."
image: /sims/decomposition-dependency-builder/decomposition-dependency-builder.png
og:image: /sims/decomposition-dependency-builder/decomposition-dependency-builder.png
status: built
library: p5.js
bloom_level: Analyze
---

# Decomposition Dependency Builder

<iframe src="main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/decomposition-dependency-builder/main.html" width="100%" height="627px" scrolling="no"></iframe>
```

## Description

The task "Will the Pico-controlled arm hold the sensor pod at a set angle?" is too big to answer in one step. The chapter splits it into six subproblems, S1 to S6, and lists the answers each one needs. A round is a set of subproblems that can be worked at the same time, once every answer they need is ready.

The subproblems appear one at a time with their "Needs" lists. You place each one in round 1, 2, 3, or 4 and commit. After you commit, the subproblem moves to its correct round on the board, marked ✓ or ✗, so the next placement builds on the right plan.

After the sixth placement the board becomes the full plan. Arrows run from each needed answer to the subproblem that needs it, and S1 and S2 are highlighted because they need nothing and can run in parallel. You can then move any subproblem to another round. A dashed red arrow and a ✗ mark each subproblem that has lost an input, because a needed answer must come from an earlier round.

## How to Use

1. Read the subproblem and its **Needs** list. Press a **Round** button, then press **Commit**. You get one try per subproblem.
2. Read the feedback, then press **Next subproblem**. After S6, press **Show the plan**.
3. In the plan, choose a subproblem from the **Move** list and press a **Round** button to move it. Watch which later subproblems lose their inputs.
4. Press **Restore the plan** to put every subproblem back, or **Try again** to start over at S1. Five of six correct shows mastery.

## Lesson Plan

**Learning objective** (Analyze): The learner will organize 6 subproblems of the sensor-pod arm task into four rounds by their dependencies, placing at least 5 of the 6 in the correct round.

**Time:** about 10 minutes.

**Activity:** Students place the six subproblems alone. In pairs, they use the plan view to answer one question each: what happens to the plan if S2 slips to round 2, and what does the team save by deciding S3 before anyone writes code for S5?

**Check for understanding:**

- S6 needs S1, which is in round 1. Why does S6 still go in round 4?
- Which two subproblems could two teammates work on at the same time, and why?
- If the S3 check fails, which subproblems does the team never need to start?

## References

- [Chapter 3: Problem Decomposition](../../chapters/03-framing-problems-prompts/index.md#problem-decomposition)
- [Chapter 3: Structured Problem Solving](../../chapters/03-framing-problems-prompts/index.md#structured-problem-solving)
