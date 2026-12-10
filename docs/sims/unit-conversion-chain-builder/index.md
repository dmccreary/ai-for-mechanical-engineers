---
title: "Unit Conversion Chain Builder"
description: "Build a chain of conversion factors whose units cancel, then compute the result."
image: /sims/unit-conversion-chain-builder/unit-conversion-chain-builder.png
og:image: /sims/unit-conversion-chain-builder/unit-conversion-chain-builder.png
status: built
library: p5.js
bloom_level: Apply
---

# Unit Conversion Chain Builder

<iframe src="main.html" width="100%" height="632px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/unit-conversion-chain-builder/main.html" width="100%" height="632px" scrolling="no"></iframe>
```

## Description

Each of three problems offers conversion factors written as fractions. The unit tally strikes out units that cancel, so an upside-down factor shows up as a strange leftover unit.

## How to Use

1. Press a factor to add it to the chain. Press it again to remove it.
2. Press **Check chain** when the leftover unit matches the target.
3. Type the numerical result and press **Check result**. You have two tries at each part.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate three unit conversions by assembling a chain of conversion factors whose units cancel to the target unit, with each final value within 0.5% of the model value.

**Time:** about 10 minutes.

**Activity:** Students solve the three problems, saying before each factor which unit it will cancel. They then ask an AI assistant for one of the conversions and check its units the same way.

**Check for understanding:**

- Why does multiplying by a conversion factor leave the size of the quantity unchanged?
- What leftover unit tells you a factor is upside down?
- Convert 15 ft/s to m/s on paper, writing every factor.

## References

- [Chapter 1: Unit Conversion](../../chapters/01-engineering-units-estimation/index.md#unit-conversion)
