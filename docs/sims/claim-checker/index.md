---
title: "Claim Checker"
description: "The learner will judge eight assistant statements as supported, wrong value, or invented source, and name the check that would settle each, scoring at least 6 of 8 on the first judgment."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Claim Checker



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 2: How AI Assistants Work and Where They Fail](../../chapters/02-how-ai-assistants-work/index.md).

```text
Type: microsim
**sim-id:** claim-checker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge eight assistant statements as supported, wrong value, or invented source, and name the check that would settle each, scoring at least 6 of 8 on the first judgment.

**Prerequisites:** hallucination, confident wrong answer, invented reference, units and order-of-magnitude checks from Chapter 1 (all defined in the sections above and in Chapter 1).

**Evidence of Mastery:** For each of the 8 statements the learner commits a judgment and a check before the answer is shown. A statement is correct when both the judgment and the check match the key. Mastery is 6 of 8 correct. Reading the explanation first is not evidence.

**Misconceptions:** (1) A confident, well-formatted answer is probably right. (2) A reference that looks complete is real. (3) A number with the correct unit is correct.

**Instructional Rationale:** Evaluate-level work needs the learner to decide, with a reason, in the same tone-neutral setting where real assistants fail. All eight statements are written in the same confident voice so that style gives no clue.

**Content:**

Every statement is shown as if from an assistant, in the same plain, confident style. The key, in fixed order:

| # | Statement shown | Judgment | Check that settles it |
|---|---|---|---|
| 1 | "The SI unit of torque is the newton-meter." | Supported | Look up the unit in an SI reference |
| 2 | "6061-T6 aluminum has a yield strength of about 55 MPa." | Wrong value | Read the 6061-T6 data sheet (about 276 MPa; 55 MPa is the annealed temper) |
| 3 | "A 20 g mass weighs about 2 N." | Wrong value | Recompute: 0.020 kg × 9.81 m/s² = 0.196 N |
| 4 | "Steel has a density of about 7,850 kg/m³." | Supported | Compare with a materials table |
| 5 | The Hartwell and Ng (2019) reference shown in the chapter | Invented source | Search the title, the journal, and the volume |
| 6 | "One inch is 2.45 cm." | Wrong value | Convert with the exact definition, 2.54 cm |
| 7 | "The original Pico (RP2040) has 264 KB of RAM." | Supported | Read the manufacturer's data sheet |
| 8 | "Standard gravity is 9.81 m/s²." | Supported | Check a physics reference |

The answer key has 4 Supported, 3 Wrong value, and 1 Invented source statement. The Hartwell and Ng reference is stated in the sim as invented for this exercise.

**Provenance:** Statements 2, 3, 6, and 5 are constructed errors of the kinds the chapter describes. They are not quotations from any assistant.

**Learner Activity:**

1. The learner reads a statement, chooses one of three judgments, and chooses a check from a list of four (data sheet or reference, recompute with units, search for the source, ask the assistant again).
2. The sim reveals the key and a one-sentence reason.
3. A summary shows the count correct and lists the missed statements.

**Feedback:** "Correct: <judgment>, settled by <check>" or "Not quite: <judgment>. <reason>". The option "ask the assistant again" is always marked: "Asking again can repeat the same error. Use an independent source." The summary says "Mastery reached" at 6 or more.

**Starting State:** Statement 1 and the three judgment buttons.

**Chapter Anchors:** The 6061 temper example, the 20 g marker, and the invented Hartwell and Ng reference.
```

## Related Resources

- [Chapter 2: How AI Assistants Work and Where They Fail](../../chapters/02-how-ai-assistants-work/index.md)
