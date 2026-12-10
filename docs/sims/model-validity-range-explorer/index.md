---
title: "Model Validity Range Explorer"
description: "The learner will judge, for twelve cases drawn from two models, whether each model is valid at a 2% tolerance, getting at least 10 of the 12 right, and will identify which cases change their verdict when the tolerance is relaxed to 5%."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Model Validity Range Explorer



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 9: Mechanics Models Checked with AI](../../chapters/09-mechanics-models-ai/index.md).

```text
Type: microsim
**sim-id:** model-validity-range-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge, for twelve cases drawn from two models, whether each model is valid at a 2% tolerance, getting at least 10 of the 12 right, and will identify which cases change their verdict when the tolerance is relaxed to 5%.

**Prerequisites:** mathematical model, model assumptions, the small-angle pendulum model, the constant-g weight model, model validity range, tolerance, and percent error, all defined in the sections "Pendulum Period" and "Model Validity Range" above.

**Evidence of Mastery:** In Part 1 the learner marks each of 12 cases Valid or Not valid at the 2% tolerance, using the model value, the reference value, and the percent error shown. A case is right when the mark matches the 2% column in Content. In Part 2 the learner selects, from the 12 cases, those whose verdict changes at 5%. Part 2 is right when the selected set equals the correct set exactly. Mastery is at least 10 of 12 in Part 1 and Part 2 right, on the single attempt. Studying the error curves after the verdicts are committed is exploration and is not evidence.

**Misconceptions:** (1) A model is either true or false. (2) A model valid at one tolerance is valid at every tolerance. (3) The pendulum period does not depend on the amplitude at any amplitude. (4) Gravity is zero in orbit.

**Instructional Rationale:** Evaluate-level work asks the learner to judge a claim against a stated criterion. The criterion here is a tolerance, so the learner must apply it case by case and then see how a looser tolerance changes the verdicts.

**Content:**

Model 1 is the small-angle pendulum period, T = 2π√(L/g) with L = 1.00 m and g = 9.81 m/s², which gives a model value of 2.006 s. The reference is the exact period of an ideal pendulum for each starting angle. The percent error is (reference - model) / reference × 100.

Model 2 is the constant-g weight model, g = 9.81 m/s². The reference is g(h) = 9.81 × (6371 / (6371 + h))² with h in km. The percent error is (model - reference) / reference × 100.

| # | Model | Case | Model value | Reference value | Percent error | Valid at 2%? | Valid at 5%? | Why (shown as feedback) |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 | Amplitude 5° | 2.006 s | 2.007 s | 0.05% | Valid | Valid | The error is below 2%. |
| 2 | 1 | Amplitude 10° | 2.006 s | 2.010 s | 0.19% | Valid | Valid | The error is below 2%. |
| 3 | 1 | Amplitude 20° | 2.006 s | 2.021 s | 0.76% | Valid | Valid | The error is below 2%. |
| 4 | 1 | Amplitude 30° | 2.006 s | 2.041 s | 1.71% | Valid | Valid | 1.71% is at most 2%. |
| 5 | 1 | Amplitude 45° | 2.006 s | 2.086 s | 3.84% | Not valid | Valid | 3.84% is above 2% but at most 5%. |
| 6 | 1 | Amplitude 60° | 2.006 s | 2.153 s | 6.82% | Not valid | Not valid | 6.82% is above 5%. |
| 7 | 1 | Amplitude 90° | 2.006 s | 2.368 s | 15.28% | Not valid | Not valid | 15.28% is above 5%. |
| 8 | 2 | Altitude 0 km | 9.810 m/s² | 9.810 m/s² | 0.00% | Valid | Valid | The model is exact at the surface. |
| 9 | 2 | Altitude 1 km | 9.810 m/s² | 9.807 m/s² | 0.03% | Valid | Valid | The error is below 2%. |
| 10 | 2 | Altitude 10 km | 9.810 m/s² | 9.779 m/s² | 0.31% | Valid | Valid | The error is below 2%. |
| 11 | 2 | Altitude 100 km | 9.810 m/s² | 9.509 m/s² | 3.16% | Not valid | Valid | 3.16% is above 2% but at most 5%. |
| 12 | 2 | Altitude 400 km | 9.810 m/s² | 8.685 m/s² | 12.95% | Not valid | Not valid | 12.95% is above 5%. Gravity at 400 km is about 89% of its surface value. |

The correct answer for Part 2 is the set of cases 5 and 11.

**Provenance:** Reference periods were computed with the arithmetic-geometric mean method shown in the chapter's program, and reference values of g from the inverse-square formula with R = 6371 km, an approximate Earth radius. Both are computed values for an ideal pendulum and a spherical Earth, not measurements.

**Rules:** A case is Valid at a tolerance when its percent error is less than or equal to the tolerance. Percent errors are shown to two decimal places and compared in that form. Part 2 correct set: the cases that are Valid at 5% and Not valid at 2%.

**Learner Activity:**

1. The learner reads the two model descriptions and the tolerance of 2%.
2. For each of the 12 cases, the learner marks Valid or Not valid and presses Commit. The percent error and the Why sentence appear.
3. After case 12, Part 2 opens. The learner selects the cases whose verdict changes when the tolerance becomes 5% and presses Commit.
4. The sim then shows both error curves on one set of axes, with the two tolerance lines. The learner should notice where each curve crosses the 2% and 5% lines.

**Feedback:** Part 1 has 12 cases in fixed order, one attempt each. Right: "Correct: <Why>". Wrong: "Not quite: <Why>". Part 2 has one attempt, and the correct set is revealed afterwards. A running count "Right: n of 12" is shown. The summary says "Mastery reached" when Part 1 has at least 10 right and Part 2 is right, and otherwise "Compare each percent error with the tolerance and try again", which restarts at case 1.

**Starting State:** Case 1 is shown with the 2% tolerance, and the question "Is the model good enough for this case?"

**Chapter Anchors:** The pendulum table (0.05%, 0.19%, 0.76%, 1.71%, 3.84%, 6.82%, 15.28%), the altitude table (0.00%, 0.03%, 0.31%, 3.16%, 12.95%), the model period of 2.006 s, the limit of about 32° at 2% and about 51° at 5%, and the statement that gravity at 400 km is about 89% of its surface value.
```

## Related Resources

- [Chapter 9: Mechanics Models Checked with AI](../../chapters/09-mechanics-models-ai/index.md)
