---
title: "Prompt Element Diagnoser"
description: "Read eight altered versions of the chapter's torque prompt, each with one line changed or removed, and name the prompt part that was weakened."
image: /sims/prompt-element-diagnoser/prompt-element-diagnoser.png
og:image: /sims/prompt-element-diagnoser/prompt-element-diagnoser.png
status: built
library: p5.js
bloom_level: Analyze
---

# Prompt Element Diagnoser

<iframe src="main.html" width="100%" height="567px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/prompt-element-diagnoser/main.html" width="100%" height="567px" scrolling="no"></iframe>
```

## Description

The MicroSim opens with the eleven-line torque prompt from the chapter: role, audience, goal, givens, assumptions, requirement, constraint, units, method, example, and format. The requirement and constraint lines are two lines of one part, so the prompt has ten parts.

Eight altered prompts follow. Each one changes or removes exactly one line, and that line is highlighted and tagged "changed". The other lines are shown in gray, cut to one line each. You name the prompt part the change weakened, choosing from all ten part names, and then read what the assistant would have to guess without it. For example, "Units: whatever is convenient" lets the assistant read 50 as kilograms, which gives 73.6 N·m instead of 0.074 N·m.

The values in the prompt (50 g, 150 mm, 0.18 N·m, and the 20 g marker at 0.029 N·m) are the chapter's illustrative values.

## How to Use

1. Read the base prompt, then press **Begin with altered prompt 1**.
2. Read the highlighted line. Choose a part from the list and press **Commit**. You get one try per prompt.
3. Press **Show base prompt** at any time to compare the altered prompt with the original.
4. Press **Next prompt**. After eight prompts the summary lists the ones you missed. Seven of eight shows mastery. Press **Try again** to start over.

## Lesson Plan

**Learning objective** (Analyze): The learner will differentiate the ten parts of a prompt by naming which part is weakened or missing in each of 8 altered prompts, with at least 7 of the 8 correct.

**Time:** about 10 minutes.

**Activity:** Students work the eight prompts alone. In pairs, they pick two of the altered prompts, send the weak version and the full version to an assistant, and compare the replies against the hand calculation of 0.0736 N·m.

**Check for understanding:**

- The Requirement and Constraint lines both belong to one part. What job does each line do?
- "Method: give only the final answer" and "Format: answer however you like" both change the reply's shape. How do the two parts differ?
- Why is a missing assumptions line harder to notice in a reply than a missing units line?

## References

- [Chapter 3: Assembling the Prompt](../../chapters/03-framing-problems-prompts/index.md#assembling-the-prompt)
- [Chapter 3: Prompt](../../chapters/03-framing-problems-prompts/index.md#prompt)
- [Chapter 3: Units in a Prompt](../../chapters/03-framing-problems-prompts/index.md#units-in-a-prompt)
