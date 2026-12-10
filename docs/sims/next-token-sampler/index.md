---
title: "Next-Token Sampler"
description: "The learner will predict how changing the temperature changes the spread of sampled next tokens, by ordering the temperature settings from least to most varied output before seeing the results."
status: scaffold
library: p5.js
bloom_level: Understand
---

# Next-Token Sampler



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 2: How AI Assistants Work and Where They Fail](../../chapters/02-how-ai-assistants-work/index.md).

```text
Type: microsim
**sim-id:** next-token-sampler<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** predict<br/>
**Learning Objective:** The learner will predict how changing the temperature changes the spread of sampled next tokens, by ordering the temperature settings from least to most varied output before seeing the results.

**Prerequisites:** next-token prediction, probabilistic output, temperature (all defined in the sections "Next-Token Prediction" and "Probabilistic Output" above).

**Evidence of Mastery:** The learner orders three temperature settings (low, medium, high) by expected variety before running 50 samples at each, and the order matches the observed number of distinct tokens. Running the samples without committing an order first is not evidence.

**Misconceptions:** (1) The model looks up a stored answer. (2) The same question always gives the same answer. (3) A high-probability token is always the correct one.

**Instructional Rationale:** An Understand-level idea about distributions is easier to hold when the learner draws repeatedly and watches a histogram fill in. The prediction step prevents passive watching.

**Content:**

Two preset prompts, each with an illustrative probability table stated as illustrative. Prompt A: "The SI unit of force is the" with ` newton` 0.92, ` pound` 0.03, ` dyne` 0.02, ` kilogram` 0.02, other 0.01. Prompt B: "The best material for a robot arm link is" with ` aluminum` 0.40, ` carbon` 0.35, ` steel` 0.15, ` plastic` 0.10. A bar chart shows the probabilities.

**Controls:**

- Select "Prompt A" or "Prompt B".
- Slider "Temperature" with three labeled stops: low (0.2), medium (1.0), high (2.0). Temperature reshapes the probabilities by raising each to the power \( 1/T \) and renormalizing.
- Button "Draw 50 samples", which fills a histogram of the tokens drawn.

**Learner Activity:**

1. The learner picks a prompt and writes their predicted order of the three temperatures by variety.
2. The learner draws 50 samples at each temperature.
3. The sim shows the histograms and the count of distinct tokens for each, and compares with the learner's order.

**Feedback:** "Your order matches: higher temperature gave more variety" or "Not quite: low temperature gave the least variety. At low temperature the top token takes almost all the probability." For Prompt A the sim adds: "Even at high temperature the top token is common because 0.92 is large."

**Starting State:** Prompt A, medium temperature, empty histogram.

**Chapter Anchors:** The "SI unit of force" table with 0.92, 0.03, 0.02, 0.02, 0.01 and the statement that two runs of an uncertain question can disagree.
```

## Related Resources

- [Chapter 2: How AI Assistants Work and Where They Fail](../../chapters/02-how-ai-assistants-work/index.md)
