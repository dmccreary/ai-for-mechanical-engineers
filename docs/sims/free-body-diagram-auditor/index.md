---
title: "Free-Body Diagram Auditor"
description: "The learner will judge nine assistant-written descriptions of free-body diagrams as correct or in error, and name the kind of error in each faulty one, getting at least 7 of the 9 right."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Free-Body Diagram Auditor



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 9: Mechanics Models Checked with AI](../../chapters/09-mechanics-models-ai/index.md).

```text
Type: microsim
**sim-id:** free-body-diagram-auditor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge nine assistant-written descriptions of free-body diagrams as correct or in error, and name the kind of error in each faulty one, getting at least 7 of the 9 right.

**Prerequisites:** force, weight, normal force, friction, free-body diagram, net force, Newton's second law, moment of a force, static equilibrium, and the five kinds of AI diagram error, all defined in the sections above.

**Evidence of Mastery:** For each item the learner chooses Correct or Has an error. For an item with an error, the learner also chooses one of the five error kinds. An item is right when the verdict matches the answer column and, for an error item, the kind matches too. Mastery is 7 of 9 items right on the single attempt. Viewing the model diagram after an item is not evidence.

**Misconceptions:** (1) The normal force equals the weight in every case. (2) An arrow for "motion" belongs on a free-body diagram. (3) Friction points the way the body moves. (4) A pair of forces from the third law cancels inside one diagram.

**Instructional Rationale:** Evaluate-level work asks the learner to judge a claim against criteria. Each description is a claim from an assistant, and the learner must apply the six steps of the free-body diagram as the criteria.

**Content:**

Two scenarios are used.

Scenario S: the 0.50 kg sled (weight 4.905 N), friction coefficient 0.30, pulled by a string with 2.0 N at 30° above +x and sliding toward +x. Axes: x to the right, z up. The correct forces are weight 4.905 N down, normal force 3.905 N up, pull 2.0 N at 30°, and kinetic friction 1.17 N toward -x.

Scenario A: the one-link arm, held still and horizontal. The link has mass 0.025 kg and a 0.150 m length. The pod has mass 0.050 kg and sits at the end, 0.150 m from the shoulder axis. The body is the link plus pod. Counterclockwise is positive. The correct forces are link weight 0.245 N down at 0.075 m, pod weight 0.491 N down at 0.150 m, pivot force 0.736 N up at the shoulder, and servo torque 0.092 N·m counterclockwise.

The five error kinds offered: Missing force, Extra force, Wrong direction, Wrong magnitude, Force on the wrong body.

| # | Scenario | Description shown to the learner | Answer | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | S | Weight 4.905 N down; normal force 3.905 N up; pull 2.0 N at 30° above +x; friction 1.17 N toward -x | Correct | The four forces on the sled all have agents, and the vertical forces sum to zero: 3.905 + 1.000 - 4.905 = 0. |
| 2 | S | Weight 4.905 N down; normal force 4.905 N up; pull 2.0 N at 30°; friction 1.47 N toward -x | Wrong magnitude | The pull has an upward part of 1.000 N, so the normal force is 3.905 N and friction is 1.17 N. |
| 3 | S | The four correct forces plus a "force of motion" of 1.73 N toward +x | Extra force | Nothing exerts a force of motion. The 1.73 N is the pull's x component and is already counted. |
| 4 | S | Weight 4.905 N down; normal force 3.905 N up; pull 2.0 N at 30°; friction 1.17 N toward +x | Wrong direction | Kinetic friction opposes the sliding, so it points toward -x. |
| 5 | S | Weight 4.905 N down; pull 2.0 N at 30°; friction 1.17 N toward -x | Missing force | The bench pushes up on the sled, so the normal force is missing. Without it the vertical forces do not balance. |
| 6 | A | Link weight 0.245 N down at 0.075 m; pod weight 0.491 N down at 0.150 m; pivot force 0.736 N up at the shoulder; servo torque 0.092 N·m counterclockwise | Correct | The vertical forces sum to zero, and the moments about the shoulder sum to zero within rounding: 0.092 - 0.245 × 0.075 - 0.491 × 0.150 is about 0 (it is -0.00003 N·m). |
| 7 | A | Link weight 0.245 N down at 0.075 m; pod weight 0.491 N down at 0.150 m; pivot force 0.491 N up at the shoulder; servo torque 0.092 N·m counterclockwise | Wrong magnitude | The pivot force must support both weights: 0.245 + 0.491 = 0.736 N. |
| 8 | A | The same forces as item 6, but the servo torque is 0.092 N·m clockwise | Wrong direction | The weights turn the arm clockwise, so the servo must turn it counterclockwise to hold it still. |
| 9 | S | The four correct forces plus a force of 3.905 N down at the bench, labeled "reaction of the sled on the bench" | Force on the wrong body | That force acts on the bench, not on the sled. It belongs on the bench's diagram, so it does not appear on the sled's. |

**Provenance:** All descriptions are constructed for this sim from the values in the chapter sections on the sled and the one-link arm. They are not quotations from any assistant. Values are rounded to three significant figures.

**Rules:** The correct force set for each scenario is given above in Content. An item is right when the verdict matches the Answer column and, for an item with an error, the chosen kind matches too. Each item has exactly one error. The sim does not run learner-drawn diagrams.

**Learner Activity:**

1. The learner reads the scenario and the description in item 1.
2. The learner chooses Correct or Has an error, and for an error also chooses the kind.
3. The learner presses Commit. The sim shows the correct free-body diagram next to the described one and the Why sentence.
4. The learner presses Next. This repeats through all nine items.
5. A summary lists the items missed, with the Why sentence for each.

**Feedback:** Nine items in fixed order, one attempt each. Right: "Correct: <Why>". Wrong: "Not quite: <Why>". A running count "Right: n of 9" is shown, and the summary says "Mastery reached" at 7 or more, and otherwise "Redraw the diagram step by step and try again", which restarts at item 1. The correct diagram is always revealed after the single attempt.

**Starting State:** Scenario S with item 1's description and the question "Is this free-body diagram right? If not, what kind of error is it?"

**Chapter Anchors:** The sled's forces (weight 4.905 N, normal force 3.905 N, pull 2.0 N at 30°, friction 1.17 N), the assistant's wrong list (normal 4.905 N, friction 1.47 N, "force of motion" 1.73 N), and the five kinds of AI diagram error. The arm's pivot force of 0.736 N and servo torque of 0.092 N·m are the results of the section "Static Equilibrium".
```

## Related Resources

- [Chapter 9: Mechanics Models Checked with AI](../../chapters/09-mechanics-models-ai/index.md)
