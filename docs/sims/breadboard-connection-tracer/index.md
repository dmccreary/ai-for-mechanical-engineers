---
title: "Breadboard Connection Tracer"
description: "The learner will distinguish seven breadboard builds as lighting with a current limit, staying dark from an open circuit, forming a short circuit, or lighting without a current limit, by tracing which holes share a strip, in 6 of 7 builds."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# Breadboard Connection Tracer



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 11: Electricity and Circuit Safety](../../chapters/11-electricity-circuit-safety/index.md).

```text
Type: microsim
**sim-id:** breadboard-connection-tracer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish seven breadboard builds as lighting with a current limit, staying dark from an open circuit, forming a short circuit, or lighting without a current limit, by tracing which holes share a strip, in 6 of 7 builds.

**Prerequisites:** breadboard, terminal strip, power rail, gap, jumper wire, resistor, LED anode and cathode, current limiting resistor, short circuit, open circuit (a loop with a break, so no current flows), all defined in the chapter above this block.

**Evidence of Mastery:** For each of the 7 builds the learner chooses one of four outcomes before any connection highlight is available. A choice is correct when it matches the answer column in the Content table. Mastery is 6 of 7 correct on the first attempt. Highlighting the holes that share a strip is available only after the first answer, and it counts as exploration.

**Misconceptions:** (1) Holes in the same numbered row on both sides of the gap are connected. (2) Two legs in neighboring rows touch each other. (3) A lit LED means the build is safe. (4) A reversed LED is damaged by 3.3 V. (5) A resistor works wherever it sits in the loop, even with both legs in one strip.

**Instructional Rationale:** An Analyze objective asks the learner to separate a structure into its working parts, so the learner must trace the path through strips, jumpers, and parts and reach a distinction. Delaying the highlight until after the first answer forces the tracing to happen in the learner's head, and the highlight then confirms or corrects it.

**Content:**

The board has numbered rows. Each row has holes a to e on one side and f to j on the other side of a gap, and two power rails marked + and −. The − rail is wired to a Pico GND pin (pin 18), and the + rail is not used in these builds. In every build, GP15 (pin 20) is set HIGH (3.3 V) and is connected by a jumper to row 5, hole a. The LED is a red LED, and the resistor is 330 Ω.

The base build is build 1. Builds 2 to 7 change one thing in build 1. Build 1 has the following placements:

| Part | Placement in build 1 |
|---|---|
| Jumper from GP15 | Row 5, hole a |
| 330 Ω resistor | One leg in row 5, hole c, and the other leg in row 9, hole c |
| LED | Anode in row 9, hole e, and cathode in row 12, hole e |
| Ground jumper | Row 12, hole a to the − rail |

The four outcomes the learner can choose are: Lights with a current limit; Dark, open circuit; Short circuit; Lights with no current limit.

The 7 builds, in fixed order:

| # | What is different from build 1 | Correct outcome | Why (shown as feedback) |
|---|---|---|---|
| 1 | Nothing | Lights with a current limit | The loop GP15, row 5, resistor, row 9, LED, row 12, ground is complete, and the resistor limits the current to about 3.9 mA. |
| 2 | The LED anode is in row 9, hole g | Dark, open circuit | Hole g is on the f to j side of the gap, which is not connected to the resistor leg in hole c. |
| 3 | Both resistor legs are in row 5, holes c and d | Dark, open circuit | Both legs share one strip, so nothing connects GP15 to the LED in row 9. |
| 4 | An extra jumper joins row 5, hole b to row 12, hole b | Short circuit | The jumper connects GP15 directly to the ground path and bypasses the resistor and the LED. |
| 5 | The LED is turned around, with its cathode in row 9 and its anode in row 12 | Dark, open circuit | An LED conducts in one direction, so a reversed LED blocks the current, and 3.3 V is normally harmless to it (check the LED data sheet). |
| 6 | The resistor is removed and the LED anode moves to row 5, hole e | Lights with no current limit | Nothing but the pin limits the current, so the LED may light but the pin and the LED are at risk. |
| 7 | The ground jumper is in row 13, hole a, not row 12 | Dark, open circuit | Row 13 is a different strip from the LED cathode in row 12, so the loop is open. |

**Provenance:** The builds are written for this sim from the Chapter 10 LED circuit and the chapter's Breadboard section. The 3.9 mA value is computed in the chapter as 1.3 V / 330 Ω with a typical 2.0 V red LED drop.

**Rules:** Holes a to e of one row are one connection, and holes f to j of the same row are another. Rails are connected along their whole length. A jumper or a component leg connects the two strips it touches. A loop conducts only if a chain of strips and parts joins GP15 to ground. An outcome is "Short circuit" when a chain of strips and wires, with no resistor and no LED, joins GP15 to ground. An outcome is "Lights with no current limit" when the LED is in the loop and no resistor is. A reversed LED blocks current. A build is "Dark, open circuit" when no complete chain exists.

**Learner Activity:**

1. The learner sees build 1 with the placements drawn and the question "What happens when GP15 goes HIGH?", and chooses one of the four outcomes.
2. The learner presses Check. The sim shows whether the choice is correct and the Why sentence. The learner can then click any hole to highlight every hole in its strip, and the connected path is traced.
3. The learner presses Next to move through builds 2 to 7.
4. After build 7, the learner can place parts and jumpers freely on the board and see which strips are joined and which outcome the sim computes.

**Feedback:** Seven builds, fixed order, two attempts each. Correct: "Correct: <outcome>. <Why>". Incorrect on the first attempt: "Not quite. Try again. Hint: find which strips each leg is in, and ask whether a chain joins GP15 to ground." After the second wrong attempt the correct outcome and the Why sentence are shown, and the build counts as missed. A running count "Correct: n of 7" is shown, counting first-attempt correct choices only. The summary says "Mastery reached" when the count is 6 or more, and otherwise says "Re-read the Breadboard section and try again".

**Starting State:** Build 1 drawn on the board with no strips highlighted and the four outcomes available.

**Chapter Anchors:** The chapter's worked example: the placements of build 1, the 3.9 mA current, and the one-hole mistake of the LED anode in row 9, hole g, which gives a dark LED. The chapter states that holes a to e of a row are joined, that holes f to j are joined, that the gap separates them, and that rails are joined along their length.
```

## Related Resources

- [Chapter 11: Electricity and Circuit Safety](../../chapters/11-electricity-circuit-safety/index.md)
