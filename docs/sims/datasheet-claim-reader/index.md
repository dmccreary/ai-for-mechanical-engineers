---
title: "Datasheet Claim Reader"
description: "Use an illustrative servo data sheet to answer six questions by picking the row whose condition applies and then the verdict it supports."
image: /sims/datasheet-claim-reader/datasheet-claim-reader.png
og:image: /sims/datasheet-claim-reader/datasheet-claim-reader.png
status: built
library: p5.js
bloom_level: Apply
---

# Datasheet Claim Reader

<iframe src="main.html" width="100%" height="652px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/datasheet-claim-reader/main.html" width="100%" height="652px" scrolling="no"></iframe>
```

## Description

A data sheet number is only useful with its condition attached. This MicroSim shows six numbered rows of the illustrative SV-9 servo data sheet from the chapter: the recommended supply range (4.8 to 6.0 V), the absolute maximum supply (7.2 V), the stall torque at 4.8 V (0.15 N·m) and at 6.0 V (0.18 N·m), the no-load speed, and the ambient temperature range. The SV-9 is not a real product.

Six questions follow, one at a time. For each, you pick the row that is your evidence and one of three answers. Each question is built so that the headline number is the wrong one to grab: the largest stall torque belongs to a supply the lab does not use, the speed is for an unloaded servo, and the torque value is typical, not guaranteed. A question counts as correct only when both the row and the answer match the key, so the right answer read from the wrong row still counts as a miss.

## How to Use

1. Read the question and find the row whose condition matches it.
2. Press a **Row** button (1 to 6) and an **Answer** button, (a), (b), or (c). You can change either until you check.
3. Press **Check**. The key row and the key answer are marked ✓, your choices are marked ✗ where they differ, and the feedback explains why. You get one try per question.
4. Press **Next question**. After six questions the summary lists your rows and answers against the key. Five of six shows mastery. Press **Try again** to start over.

## Lesson Plan

**Learning objective** (Apply): The learner will use an illustrative servo data sheet to answer six questions by selecting the row that applies to the stated condition and then choosing the correct verdict, with at least 5 of 6 correct on the first attempt.

**Time:** about 10 minutes.

**Activity:** Students work alone through the six questions. Then, for every question they missed, they write the condition stated in the question next to the condition in the row they chose, and circle the word that differs.

**Check for understanding:**

- The lab supply is 5.0 V. Why do you design with the 0.15 N·m row and not with 0.18 N·m or the 0.165 N·m average?
- A servo would probably survive 7.0 V. Why is that still not a supply you should design with?
- What does the empty Min column in the stall torque rows tell you about the 0.15 N·m value?

## References

- [Chapter 5: Datasheet](../../chapters/05-verifying-ai-output/index.md#datasheet)
- [Chapter 5: Primary Source](../../chapters/05-verifying-ai-output/index.md#primary-source)
- [Chapter 5: Checks on Sources](../../chapters/05-verifying-ai-output/index.md#checks-on-sources)
