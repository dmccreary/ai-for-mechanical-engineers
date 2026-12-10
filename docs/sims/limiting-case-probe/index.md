---
title: "Limiting Case Probe"
description: "The learner will judge which of two candidate formulas to keep in each of three scenarios, after choosing the limiting-case or special-value tests to run, with all three judgments correct."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Limiting Case Probe



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 5: Verifying AI Output](../../chapters/05-verifying-ai-output/index.md).

```text
Type: microsim
**sim-id:** limiting-case-probe<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge which of two candidate formulas to keep in each of three scenarios, after choosing the limiting-case or special-value tests to run, with all three judgments correct.

**Prerequisites:** limiting case check, special value check, and the voltage divider, arm torque, and pendulum examples (all defined in the sections "Limiting Case Check" and "Special Value Check" above, and the pendulum period formula from Chapter 1).

**Evidence of Mastery:** In each scenario the learner runs at least one test, then commits to formula A or formula B. A commit is correct when it matches the key in Content. Mastery is 3 of 3 correct commits. Running tests is exploration. The commit is the evidence. The sim also records, for each scenario, whether the learner ran a test that separates the two formulas before committing.

**Misconceptions:** (1) A formula that gives a sensible-looking number is right. (2) Any test value is as good as any other. (3) A formula that passes one test is correct.

**Instructional Rationale:** Evaluate-level work needs a decision with a reason. Letting the learner choose the tests, and showing that some tests cannot tell the formulas apart, makes the skill the learner practices the choice of test and not only the reading of a result.

**Content:**

There are three scenarios, always in this order. Each shows two candidate formulas, A and B, labeled only "Formula A" and "Formula B". The learner may run any of four tests for the scenario, each as many times as wanted. A test shows what must happen physically, the value each formula gives, and whether each formula agrees.

Scenario 1: the echo-line voltage divider. The echo line connects through R1 to a junction, R2 runs from the junction to ground, and the Pico pin connects to the junction. Fixed values: V_in = 5.0 V and R1 = 1.0 kΩ.

- Formula A: V_out = V_in × R2 / (R1 + R2)
- Formula B: V_out = V_in × R1 / (R1 + R2)
- Key: keep A.

| Test | Expected physical result | Formula A | Formula B | Separates the formulas? |
|---|---|---|---|---|
| R2 = 0 Ω (junction tied to ground) | 0 V | 0 V, agrees | 5.0 V, disagrees | Yes |
| R2 = 1.0 MΩ (very large, almost open) | About 5.0 V | 4.995 V, agrees | 0.005 V, disagrees | Yes |
| R2 = R1 = 1.0 kΩ | 2.5 V, half of V_in by symmetry | 2.5 V, agrees | 2.5 V, agrees | No |
| V_in = 0 V | 0 V | 0 V, agrees | 0 V, agrees | No |

Scenario 2: shoulder torque against arm angle θ, measured above horizontal. The horizontal torque is 0.092 N·m (Chapter 3).

- Formula A: τ = 0.092 sin θ N·m
- Formula B: τ = 0.092 cos θ N·m
- Key: keep B.

| Test | Expected physical result | Formula A | Formula B | Separates the formulas? |
|---|---|---|---|---|
| θ = 0° (arm horizontal) | 0.092 N·m, the worst case | 0 N·m, disagrees | 0.092 N·m, agrees | Yes |
| θ = 90° (arm straight up) | 0 N·m, the weights are over the axis | 0.092 N·m, disagrees | 0 N·m, agrees | Yes |
| θ = 60° | 0.046 N·m, half the horizontal value | 0.080 N·m, disagrees | 0.046 N·m, agrees | Yes |
| θ = 45° | 0.065 N·m (0.092 × 0.707) | 0.065 N·m, agrees | 0.065 N·m, agrees | No |

Scenario 3: period T of a simple pendulum of length L, with g = 9.81 m/s².

- Formula A: T = 2π √(g / L)
- Formula B: T = 2π √(L / g)
- Key: keep B.

| Test | Expected physical result | Formula A | Formula B | Separates the formulas? |
|---|---|---|---|---|
| L = 1.00 m, then L = 4.00 m | Quadrupling the length doubles the period | 19.68 s, then 9.84 s (halves), disagrees | 2.01 s, then 4.01 s (doubles), agrees | Yes |
| L = 1.00 m, then L = 100 m | A longer pendulum has a longer period | 19.68 s, then 1.97 s (shorter), disagrees | 2.01 s, then 20.06 s (longer), agrees | Yes |
| L = 0.01 m (almost no length) | A very short period | 196.8 s, disagrees | 0.20 s, agrees | Yes |
| Bob mass doubled from 0.10 kg to 0.20 kg | The period does not change | Unchanged, agrees | Unchanged, agrees | No |

**Provenance:** The divider and arm formulas and values come from this chapter's sections "Limiting Case Check" and "Special Value Check". The pendulum formula comes from Chapter 1. Computed values are rounded to the digits shown. The values are illustrative for a teaching circuit, a teaching arm, and an ideal pendulum.

**Rules:** All computed values come from the formulas shown, with the fixed values listed. Values are shown to the digits listed in Content. The "Separates the formulas?" column is not shown until the learner commits. A commit is allowed only after at least one test has been run. If every test run so far has been a non-separating test, committing gives a message and does not commit.

**Learner Activity:**

1. The learner reads the scenario and the two formulas, then chooses one of four tests. The sim shows the expected physical result and each formula's value and agreement.
2. The learner may run more tests. Each result stays visible, with the tests run so far listed.
3. The learner chooses A or B and commits. If only non-separating tests were run, the sim says "Both formulas agree on the tests you ran. Try a test that could tell them apart," and does not commit.
4. After a commit, the sim reveals the key, the full table with the "Separates" column, and a one-sentence reason. The learner moves to the next scenario.
5. After the third scenario, a summary lists the commits and, for each scenario, whether a separating test had been run first.

**Feedback:** One attempt per scenario. Correct: "Correct: Formula <letter> is consistent at every test. A pass at some tests is still partial evidence." Incorrect: "Not quite: Formula <letter> failed the test <name>: it gave <value> where <expected> was needed." The sim reveals the key only after the commit. The summary shows the count correct out of 3, and "Mastery reached" at 3.

**Starting State:** Scenario 1 is shown with the two formulas and four untouched tests. The question on screen is "Which formula should you keep, and which test will show it?"

**Chapter Anchors:** The 5.0 V, 1.0 kΩ, and 2.0 kΩ divider (3.33 V correct, 1.67 V from the swapped formula); the horizontal torque of 0.092 N·m; the values 0.046 N·m at 60° and 0.065 N·m at 45°; the pendulum period formula \( T = 2\pi\sqrt{L/g} \) from Chapter 1.
```

## Related Resources

- [Chapter 5: Verifying AI Output](../../chapters/05-verifying-ai-output/index.md)
