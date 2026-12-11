---
title: "Energy Ledger Explorer"
description: "Calculate the work done by each force on a sliding sled, its final speed, and the output power, input power, and efficiency of a lifting servo, then see each case as an energy or power ledger and judge whether a claimed efficiency is possible."
image: /sims/energy-ledger-explorer/energy-ledger-explorer.png
og:image: /sims/energy-ledger-explorer/energy-ledger-explorer.png
status: built
library: p5.js
bloom_level: Apply
---

# Energy Ledger Explorer

<iframe src="main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/energy-ledger-explorer/main.html" width="100%" height="627px" scrolling="no"></iframe>
```

## Description

Part 1 has three sled cases. The 0.50 kg sled slides 0.50 m from rest along a level bench, pulled by a string at an angle above +x, with g = 9.81 m/s². You type the work done by the pull, the work done by friction (with its sign), the net work, and the final speed. Case 1 is the chapter's example: the pull does +0.866 J, friction does −0.586 J, the net work is +0.280 J, and the sled reaches 1.06 m/s.

Part 2 has three lifting cases. A servo lifts the 0.050 kg pod 0.10 m. You type the mechanical output power m g h / t, the electrical input power V × I, and the efficiency as a percentage. Case 4 is the chapter's lift: 0.0981 W out of 0.50 W in, an efficiency of 19.6%. In case 6 you also judge whether the efficiency is possible. All electrical readings are illustrative.

After each check, a ledger shows the case as two bars: what goes in, and where it ends up. For the sled the pull's work splits into kinetic energy and heat, where the heat equals the size of the friction work. For the servo the input power splits into output power and losses. After a wrong first try the bars are built from your own values, so you can see whether your numbers balance. When the case is finished they show the model values. In case 6 the output bar runs past the input bar, which is what an efficiency above 100% looks like.

Each value counts as correct within 2% of the model value, and an efficiency within 1 percentage point. Each case allows two tries. The boxes turn green or pink after each check.

## How to Use

1. Read the givens and work each value on paper first.
2. Type the values in the boxes below the drawing. Type work in J, speed in m/s, power in W, and efficiency in %. For case 6, also choose Possible or Impossible. Press **Check** or Enter.
3. If a case is wrong, read the feedback and the ledger built from your values, fix the values, and press **Check** once more. After a second wrong try the model values appear.
4. Press **Next case**. After case 6 the summary shows your first-attempt count. Mastery is 5 of 6. Press **Try again** to start over.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate the work done by each force on a sliding sled, its final speed, and the mechanical power and efficiency of a lifting servo for six cases, with each answer within 2% of the model value, and will state whether a claimed efficiency is physically possible.

**Time:** about 15 minutes.

**Activity:** Students build a work table on paper for each sled case, with one row per force (pull, friction, weight, normal force) as in the chapter, before typing anything. For case 1 they also find the speed with the force method from the second-law example, v² = 2 a d, and confirm that the two methods agree. For Part 2 they write one sentence for each case saying where the lost power goes.

**Check for understanding:**

- Why do the weight and the normal force do no work on the sled?
- In case 2 the pull does more work than in case 1, yet the sled ends slower. Why?
- In case 5 the work on the pod is the same as in case 4, 0.0491 J. Why does the output power double?
- In case 4 the servo loses 0.402 W. About how much heat is that in one minute?
- What should an engineer do with the case 6 readings, since they give an efficiency of 196%?

## References

- [Chapter 9: Work and Energy](../../chapters/09-mechanics-models-ai/index.md#work-and-energy)
- [Chapter 9: Power](../../chapters/09-mechanics-models-ai/index.md#power)
- [Chapter 9: Efficiency](../../chapters/09-mechanics-models-ai/index.md#efficiency)
