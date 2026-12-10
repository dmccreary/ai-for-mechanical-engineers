---
title: "Energy Ledger Explorer"
description: "The learner will calculate the work done by each force on a sliding sled, its final speed, and the mechanical power and efficiency of a lifting servo for six cases, with each answer within 2% of the model value, and will state whether a claimed efficiency is physically possible."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Energy Ledger Explorer



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 9: Mechanics Models Checked with AI](../../chapters/09-mechanics-models-ai/index.md).

```text
Type: microsim
**sim-id:** energy-ledger-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the work done by each force on a sliding sled, its final speed, and the mechanical power and efficiency of a lifting servo for six cases, with each answer within 2% of the model value, and will state whether a claimed efficiency is physically possible.

**Prerequisites:** work, kinetic energy, gravitational potential energy, the work-energy principle, power, efficiency, and the conservation-of-energy check, all defined in the sections "Work and Energy", "Power", and "Efficiency" above.

**Evidence of Mastery:** In Part 1 the learner types four values for each of three sled cases. In Part 2 the learner types three values (output power, input power, efficiency) for each of three lifting cases and, for the third, also a verdict of Possible or Impossible. A case is correct on the first attempt when every requested value is within tolerance (see Rules). Mastery is 5 of 6 cases correct on the first attempt. Viewing the energy bars is not evidence.

**Misconceptions:** (1) The normal force and the weight do work on a sled that slides along a level bench. (2) Friction makes energy disappear instead of turning it into heat. (3) Efficiency can exceed 100% if the numbers are measured carefully. (4) Power and energy are the same thing.

**Instructional Rationale:** Apply-level work needs the learner to complete the ledger for each force. The final comparison between the ledger and the force method shows two independent routes to one result, and the impossible case shows what a conservation check does.

**Content:**

Part 1, the sled (mass 0.50 kg, g = 9.81 m/s²) slides 0.50 m from rest along a level bench with a string pull at an angle above +x. The learner types the work done by the pull, the work done by friction (with its sign), the net work, and the final speed.

| # | F (N) | θ (degrees) | μ | Work by pull (J) | Work by friction (J) | Net work (J) | Final speed (m/s) | Feedback when wrong |
|---|---|---|---|---|---|---|---|---|
| 1 | 2.0 | 30 | 0.30 | +0.866 | -0.586 | +0.280 | 1.06 | The pull's x part, 1.732 N, acts over 0.50 m. N = 3.905 N, so friction is 1.1715 N and does -0.586 J. Weight and normal force do no work. v = √(2 × 0.280 / 0.50) = 1.06 m/s. |
| 2 | 2.0 | 0 | 0.30 | +1.000 | -0.736 | +0.264 | 1.03 | The string is horizontal, so N = 4.905 N and friction is 1.4715 N: -0.736 J. v = √(2 × 0.264 / 0.50) = 1.03 m/s. |
| 3 | 3.0 | 30 | 0.50 | +1.299 | -0.851 | +0.448 | 1.34 | N = 4.905 - 1.50 = 3.405 N, so friction is 1.7025 N: -0.851 J. v = √(2 × 0.448 / 0.50) = 1.34 m/s. |

The sim also shows the energy ledger after each case: the work of the pull equals the kinetic energy plus the thermal energy, where the thermal energy equals the size of the friction work.

Part 2, the lifting servo raises a 0.050 kg pod through a height. The learner types the mechanical output power, the electrical input power, and the efficiency, and for case 6 also the verdict. All electrical readings are illustrative.

| # | Lift height | Time | Supply | Current | P out (W) | P in (W) | Efficiency | Verdict | Feedback when wrong |
|---|---|---|---|---|---|---|---|---|---|
| 4 | 0.10 m | 0.50 s | 5.0 V | 0.10 A | 0.0981 | 0.50 | 19.6% | Possible | P out = m g h / t = 0.4905 × 0.10 / 0.50. P in = V × I = 0.50 W. Efficiency = 0.0981 / 0.50. |
| 5 | 0.10 m | 0.25 s | 5.0 V | 0.14 A | 0.196 | 0.70 | 28.0% | Possible | The same work in half the time doubles the output power to 0.196 W. P in = 5.0 × 0.14 = 0.70 W. Efficiency = 0.196 / 0.70. |
| 6 | 0.10 m | 0.50 s | 5.0 V | 0.01 A | 0.0981 | 0.050 | 196% | Impossible | The output power exceeds the input power, so the efficiency is above 100%. That breaks conservation of energy, so the reading or the setup is wrong. |

**Provenance:** Case 1 is the chapter's sled example; cases 2 and 3 are constructed for this sim. Cases 4 to 6 use the chapter's lift (0.050 kg through 0.10 m) with illustrative times and currents. The supply voltage of 5.0 V matches the lab supply from Chapter 5.

**Rules:** Work by the pull is F cos θ × 0.50 m. N = m g - F sin θ. The kinetic friction force is μN and its work is -μN × 0.50 m. The weight and the normal force do no work. The net work equals the sum, and v = √(2 × net work / m). Output power is m g h / t. Input power is V × I. Efficiency is output power divided by input power, shown as a percentage to one decimal. A value is within tolerance when it differs from the model value by at most 2% of the model value. An efficiency is within tolerance when it differs by at most 1 percentage point. A verdict of Impossible is correct exactly when the model efficiency is greater than 100%.

**Learner Activity:**

1. The learner reads case 1 and types the four requested values.
2. The learner presses Check. The sim shows an energy ledger as bars: the work put in by the pull, the kinetic energy, and the thermal energy. The learner should notice that the bars balance.
3. The learner repeats for cases 2 and 3, then moves to Part 2 and types power and efficiency for cases 4 to 6.
4. For case 6 the learner also chooses Possible or Impossible before pressing Check.
5. A summary lists each missed case with its feedback.

**Feedback:** Six cases in fixed order, two attempts each. A wrong first answer shows the "Feedback when wrong" text and allows one more try. After a second wrong answer the model values are shown, and the case counts as missed. A running count "First-attempt correct: n of 6" is shown, and the summary says "Mastery reached" at 5 or more.

**Starting State:** Case 1 is shown with the sled at rest and an empty energy ledger, with the question "Where does the pull's energy go?"

**Chapter Anchors:** The chapter's sled example: work by the pull 0.866 J, by friction -0.586 J, net 0.280 J, speed 1.059 m/s. The lift of the pod through 0.10 m in 0.50 s needs 0.0981 W; at 5.0 V and 0.10 A the efficiency is 19.6%. The chapter also states that an efficiency above 100% breaks conservation of energy.
```

## Related Resources

- [Chapter 9: Mechanics Models Checked with AI](../../chapters/09-mechanics-models-ai/index.md)
