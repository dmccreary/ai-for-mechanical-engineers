---
title: "Check Selector Drill"
description: "Recommend the one check most likely to expose the error in each of ten confident assistant claims, choosing from the chapter's ten named checks."
image: /sims/check-selector-drill/check-selector-drill.png
og:image: /sims/check-selector-drill/check-selector-drill.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Check Selector Drill

<iframe src="main.html" width="100%" height="532px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/check-selector-drill/main.html" width="100%" height="532px" scrolling="no"></iframe>
```

## Description

Ten assistant claims appear one at a time, each written in the same plain, confident voice, so tone gives no clue. Each claim is wrong in a different way: rpm used as rad/s, a printed link denser than lead, a torque that rises when it must fall, a swapped divider formula, a sine where a cosine belongs, an efficiency above 100%, a verdict that contradicts its own numbers, a reach computed with the wrong angle convention, a speed of sound for the wrong temperature, and a supply voltage above the data sheet's absolute maximum.

For each claim you recommend one of the chapter's ten checks: unit check, magnitude check, sign and direction check, limiting case check, special value check, conservation law check, self-consistency check, independent method check, assumption list, and source lookup. Each check is the key for exactly one claim. The divider and the arm-angle claims accept both the limiting case check and the special value check, and the feedback explains which one is the more direct test. "Ask the assistant again" is not on the list, because asking again can repeat the same error. The claims are constructed for the chapter, not quotations from any assistant, and the SV-9 is an illustrative part.

## How to Use

1. Read the claim and any situation note below it.
2. Choose a check in the select below the drawing. The choice is highlighted in the list of ten checks.
3. Press **Commit**. You get one try per claim. The key check is marked ✓, a wrong choice is marked ✗, and the feedback gives the arithmetic that exposes the error.
4. Press **Next claim**. After ten claims the summary lists your choices against the key. Eight of ten shows mastery. Press **Try again** to start over.

## Lesson Plan

**Learning objective** (Evaluate): The learner will recommend the single check most likely to expose the error in each of ten assistant claims, choosing from ten named checks, with at least 8 of 10 correct on the first attempt.

**Time:** about 10 minutes.

**Activity:** Students work alone through the ten claims. Then pairs take each claim one of them missed, run the key check by hand with a calculator, and write the one line of arithmetic that exposes the error.

**Check for understanding:**

- The power claim has the right unit name, watts, at the end. Why does a unit check still catch it?
- Why can a self-consistency check be run with no outside knowledge at all?
- The echo-time claim gives 1.000 m with correct arithmetic. What makes it wrong, and which check finds that?

## References

- [Chapter 5: Verification Checklist](../../chapters/05-verifying-ai-output/index.md#verification-checklist)
- [Chapter 5: Checks on Numbers](../../chapters/05-verifying-ai-output/index.md#checks-on-numbers)
- [Chapter 5: Checks on Reasoning](../../chapters/05-verifying-ai-output/index.md#checks-on-reasoning)
- [Chapter 5: Checks on Assumptions and Method](../../chapters/05-verifying-ai-output/index.md#checks-on-assumptions-and-method)
- [Chapter 5: Checks on Sources](../../chapters/05-verifying-ai-output/index.md#checks-on-sources)
