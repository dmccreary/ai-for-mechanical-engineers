---
title: "Next-Token Sampler"
description: "Predict how temperature changes the variety of a model's next token, then draw 50 samples at low, medium, and high temperature to check."
image: /sims/next-token-sampler/next-token-sampler.png
og:image: /sims/next-token-sampler/next-token-sampler.png
status: built
library: p5.js
bloom_level: Understand
---

# Next-Token Sampler

<iframe src="main.html" width="100%" height="642px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/next-token-sampler/main.html" width="100%" height="642px" scrolling="no"></iframe>
```

## Description

Two prompts come with illustrative next-token probability tables. Prompt A, "The SI unit of force is the," uses the chapter's table: newton 0.92, pound 0.03, dyne 0.02, kilogram 0.02, and everything else 0.01. Prompt B, "The best material for a robot arm link is," has no clear winner: aluminum 0.40, carbon 0.35, steel 0.15, plastic 0.10.

Temperature reshapes the table by raising each probability to the power \( 1/T \) and renormalizing. Low temperature is 0.2, medium is 1.0 (the table as given), and high is 2.0. You commit a prediction of which temperature gives the least variety and which the most, then draw 50 samples at each temperature and compare the number of distinct tokens drawn.

## How to Use

1. Choose a prompt. Pick your order of the three temperatures, from least to most varied, and press **Commit order**.
2. Move the **Temperature** slider to a stop and press **Draw 50 samples**. The orange bars fill in as tokens are drawn. Repeat at all three stops.
3. Read the table of distinct tokens and the feedback on your order. Press **Start over** to draw a fresh set, or switch prompts.

## Lesson Plan

**Learning objective** (Understand): The learner will predict how changing the temperature changes the spread of sampled next tokens, by ordering the temperature settings from least to most varied output before seeing the results.

**Time:** about 10 minutes.

**Activity:** Students commit an order for Prompt A and draw the samples. They then do Prompt B and compare: why do medium and high temperature often draw the same number of distinct tokens for Prompt B? Pairs finish by drawing twice at medium temperature on Prompt B and noting how often the top answer changes.

**Check for understanding:**

- At low temperature Prompt A gives "newton" almost every time. Does that make "newton" correct, or only likely?
- Why can two runs of Prompt B give different answers when two runs of Prompt A almost never do?
- If three runs of an assistant agree, what can you conclude, and what can you not?

## References

- [Chapter 2: Probabilistic Output](../../chapters/02-how-ai-assistants-work/index.md#probabilistic-output)
- [Chapter 2: Next-Token Prediction](../../chapters/02-how-ai-assistants-work/index.md#next-token-prediction)
