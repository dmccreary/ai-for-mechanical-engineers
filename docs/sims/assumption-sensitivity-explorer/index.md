---
title: "Assumption Sensitivity Explorer"
description: "The learner will examine how the assumptions \"the link has no mass\" and \"the arm is horizontal\" change the required shoulder torque, by predicting the pass or fail verdict at a link mass of 25 g and then finding the largest link mass that still passes, within 3 g."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# Assumption Sensitivity Explorer



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 3: Framing Engineering Problems and Writing Prompts](../../chapters/03-framing-problems-prompts/index.md).

```text
Type: microsim
**sim-id:** assumption-sensitivity-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine how the assumptions "the link has no mass" and "the arm is horizontal" change the required shoulder torque, by predicting the pass or fail verdict at a link mass of 25 g and then finding the largest link mass that still passes, within 3 g.

**Prerequisites:** engineering assumption, direction of error, torque, torque limit of 0.09 N·m, break-even link mass, worst-case angle (all defined in the section "Engineering Assumption" above).

**Evidence of Mastery:** The learner commits two predictions before any slider value is revealed. Prediction 1: the verdict (Pass or Fail) for a 25 g link with the arm horizontal. It is correct when it is Fail. Prediction 2: the largest link mass, in whole grams, that still passes with the arm horizontal. It is correct when it is within ±3 g of 22 g. Mastery is both predictions correct on the first commit. Moving the sliders afterwards is exploration and is not evidence.

**Misconceptions:** (1) Ignoring a small-looking mass is always harmless. (2) An assumption that makes the calculation easier cannot change the verdict. (3) A design that passes at one arm angle passes at every angle.

**Instructional Rationale:** Analyze-level examination needs the learner to see how one input changes an output. Predicting first, then moving the link-mass and angle controls, lets the learner compare their expectation with the model and discover that the assumption flips the verdict.

**Content:**

The model is the same one the chapter's worked example uses. Fixed values: pod mass 0.050 kg, link length 0.150 m with the pod at the tip, link weight acting at its midpoint (0.075 m from the axis), \( g = 9.81 \) m/s², torque limit 0.09 N·m (half of an illustrative stall torque of 0.18 N·m). All values are labeled "illustrative".

The learner can change two quantities:

| Quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Link mass \( m_L \) | 0 | 60 | 5 | 0 | g |
| Arm angle above horizontal \( \theta \) | 0 | 90 | 15 | 0 | degrees |

Reference values at \( \theta = 0^\circ \), computed from the Rules and rounded to 0.001 N·m:

| Link mass (g) | Required torque (N·m) | Verdict against 0.09 N·m |
|---|---|---|
| 0 | 0.074 | Pass |
| 10 | 0.081 | Pass |
| 20 | 0.088 | Pass |
| 25 | 0.092 | Fail |
| 30 | 0.096 | Fail |
| 40 | 0.103 | Fail |
| 60 | 0.118 | Fail |

At 25 g the torque is 0.092 N·m. The break-even link mass at \( \theta = 0^\circ \) is 22.3 g, shown to the learner after the predictions as "about 22 g".

**Provenance:** All values come from the chapter's worked example in the section "Engineering Assumption". The 25 g link mass and the 0.18 N·m stall torque are illustrative, and the sim says so.

**Rules:** Required torque \( \tau = g\cos\theta\,(0.050 \times 0.150 + m_L \times 0.075) \) with \( m_L \) in kilograms, \( \tau \) in N·m. The verdict is Pass when \( \tau \le 0.09 \) and Fail when \( \tau > 0.09 \). The break-even link mass at angle \( \theta \) is the \( m_L \) at which \( \tau = 0.09 \), which is \( m_L = (0.09/(g\cos\theta) - 0.0075)/0.075 \). At \( \theta = 90^\circ \) the torque is 0 for every link mass and every verdict is Pass, and the break-even mass is shown as "no limit".

**Learner Activity:**

1. The learner sees the arm with the link mass at 0 g and the verdict Pass. Before the sliders are enabled, the learner commits Prediction 1 (Pass or Fail at 25 g, horizontal) and presses Commit.
2. The learner types Prediction 2, the largest passing link mass in whole grams, and presses Commit. The sim then reveals the break-even mass and the two verdicts.
3. The sliders unlock. The learner sets the link mass to 25 g, and the torque, the limit, and the verdict update at once. The learner should notice that the verdict is Fail by a small margin.
4. The learner raises the arm angle in 15-degree steps and watches the torque fall. The learner should notice that the horizontal pose is the worst case, so a design that passes there passes at every raised angle.

**Feedback:** Prediction 1, one attempt. Correct: "Fail: the torque is 0.092 N·m, above 0.09 N·m." Incorrect: "Not quite: with a 25 g link the torque is 0.092 N·m. A massless link hides 0.018 N·m." Prediction 2, one attempt. Correct: "Correct: the break-even link mass is about 22 g." Incorrect: "Not quite: the break-even link mass is about 22 g, where 0.0736 plus the link's torque reaches 0.09 N·m." Both reveals happen after the second commit. A line "Predictions correct: n of 2" is shown.

**Starting State:** The arm horizontal, the link mass at 0 g, the verdict Pass, and the question "If the link weighs 25 g, does the design still pass?"

**Chapter Anchors:** Pod 50 g, link 150 mm, link weight at 0.075 m, torque with massless link 0.0736 N·m, torque with a 25 g link 0.092 N·m, limit 0.09 N·m, break-even link mass about 22 g.
```

## Related Resources

- [Chapter 3: Framing Engineering Problems and Writing Prompts](../../chapters/03-framing-problems-prompts/index.md)
