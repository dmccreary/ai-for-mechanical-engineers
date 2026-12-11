---
title: "Free-Body Diagram Auditor"
description: "Judge nine assistant-written descriptions of free-body diagrams for a pulled sled and a one-link arm as correct or in error, name the kind of error, and compare each with the correct diagram drawn to scale."
image: /sims/free-body-diagram-auditor/free-body-diagram-auditor.png
og:image: /sims/free-body-diagram-auditor/free-body-diagram-auditor.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Free-Body Diagram Auditor

<iframe src="main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/free-body-diagram-auditor/main.html" width="100%" height="627px" scrolling="no"></iframe>
```

## Description

An assistant describes nine free-body diagrams, and you audit each one. Six use the chapter's sled: 0.50 kg (weight 4.905 N) pulled by a string with 2.0 N at 30° above +x, sliding toward +x with μ = 0.30. Its correct forces are the weight 4.905 N down, the normal force 3.905 N up, the pull 2.0 N, and kinetic friction 1.17 N toward −x. Three use the one-link arm held still and horizontal. Its correct forces are the link weight 0.245 N at 0.075 m, the pod weight 0.491 N at 0.150 m, a pivot force of 0.736 N up, and a servo torque of 0.092 N·m counterclockwise.

The left panel draws the described diagram to scale, with a scale bar in its corner. You choose **Correct** or **Has an error**, and for an error you choose one of the five kinds from the chapter: missing force, extra force, wrong direction, wrong magnitude, or force on the wrong body. After you press **Commit**, the right panel shows the correct diagram, the labels of the faulty arrows on the left turn red with a ✗ (a missing force appears as a dashed arrow), and the reason appears below. Each item has one attempt.

The descriptions were written for this book from the chapter's values. They are not quotations from any assistant.

## How to Use

1. Read the scenario and the assistant's force list, and look at the described diagram.
2. Audit it: name an agent for every arrow, check each direction, and check that the vertical forces (and, for the arm, the moments about the shoulder) balance.
3. Press **Correct** or **Has an error**. For an error, choose its kind in the menu. Then press **Commit**.
4. Compare the two panels and read the reason, then press **Next item**.
5. After item 9 the summary shows your score and the reason for each item you missed. Mastery is 7 of 9. Press **Try again** to restart at item 1.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge nine assistant-written descriptions of free-body diagrams as correct or in error, and name the kind of error in each faulty one, getting at least 7 of the 9 right.

**Time:** about 15 minutes.

**Activity:** Before starting, students draw the sled's and the arm's free-body diagrams on paper with the six steps from the chapter. They audit each item against their own drawing, not against the picture on screen. Pairs then pick one faulty item and write the one-sentence correction they would send back to the assistant.

**Check for understanding:**

- In item 2, the normal force equals the weight. Which force in the scenario makes that wrong, and by how much?
- Why is a "force of motion" of 1.73 N an extra force and not a missing one?
- The sled pushes down on the bench with 3.905 N. Why does that force not cancel the normal force on the sled's diagram?
- For the arm, which two checks catch a pivot force of 0.491 N and a clockwise servo torque?

## References

- [Chapter 9: AI Diagram Errors](../../chapters/09-mechanics-models-ai/index.md#ai-diagram-errors)
- [Chapter 9: Free-Body Diagram](../../chapters/09-mechanics-models-ai/index.md#free-body-diagram)
- [Chapter 9: Static Equilibrium](../../chapters/09-mechanics-models-ai/index.md#static-equilibrium)
