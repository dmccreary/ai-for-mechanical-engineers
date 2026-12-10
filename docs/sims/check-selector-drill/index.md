---
title: "Check Selector Drill"
description: "The learner will recommend the single check most likely to expose the error in each of ten assistant claims, choosing from ten named checks, with at least 8 of 10 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Check Selector Drill



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 5: Verifying AI Output](../../chapters/05-verifying-ai-output/index.md).

```text
Type: microsim
**sim-id:** check-selector-drill<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** recommend<br/>
**Learning Objective:** The learner will recommend the single check most likely to expose the error in each of ten assistant claims, choosing from ten named checks, with at least 8 of 10 correct on the first attempt.

**Prerequisites:** AI output as a claim, and the ten checks: unit check, magnitude check, sign and direction check, limiting case check, special value check, conservation law check, self-consistency check, independent method check, assumption list, and source lookup (all defined in the sections above).

**Evidence of Mastery:** For each claim the learner commits to one check before the key is revealed. A choice is correct when it matches the Correct check column, or the Also accepted column where one is given. Mastery is 8 of 10 correct. Reading the reasons is not evidence.

**Misconceptions:** (1) Every error is found by the same check. (2) Asking the assistant again is a check. (3) A claim with the right unit and a believable size is correct.

**Instructional Rationale:** Evaluate-level judgment needs the learner to pick the check that fits the failure, with every claim written in the same confident voice, so that tone gives no clue and the reason must come from the claim.

**Content:**

The ten checks the learner chooses from, shown in a fixed order: Unit check, Magnitude check, Sign and direction check, Limiting case check, Special value check, Conservation law check, Self-consistency check, Independent method check, Assumption list, Source lookup.

Each claim is shown in an assistant's plain, confident style. The key, in fixed order:

| # | Claim shown | Correct check | Also accepted | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | "Output power is torque times speed: 0.050 N·m × 60 rpm = 3.0 W." | Unit check | | rpm is not rad/s. Converting gives 0.314 W, so the claim is about 9.5 times too large. |
| 2 | "A solid printed link, 150 mm by 20 mm by 5 mm, has a mass of 187 g." | Magnitude check | | The volume is 15 cm³, so 187 g implies 12.5 g/cm³, denser than lead. |
| 3 | "Tilting the arm to 30° above horizontal raises the shoulder torque from 0.092 N·m to 0.106 N·m." | Sign and direction check | | Raising the arm shortens the lever arm, so the torque falls, to 0.0797 N·m. |
| 4 | "For the echo divider, V_out = V_in × R1 / (R1 + R2)." | Limiting case check | Special value check | With R2 = 0 it gives 5 V where 0 V is required. The resistors are swapped. |
| 5 | "The shoulder torque is 0.092 sin θ N·m, with θ above horizontal." | Special value check | Limiting case check | At θ = 0° it gives 0, where the horizontal torque is 0.092 N·m. |
| 6 | "At that load the servo draws about 0.04 A from its 5.0 V supply while delivering 0.314 W to the arm." | Conservation law check | | The input is 0.2 W and the output 0.314 W, an efficiency of 157%. |
| 7 | "The total torque is 0.1104 N·m, which is under the 0.09 N·m limit, so the requirement is met." | Self-consistency check | | The verdict contradicts the numbers in the same sentence. |
| 8 | "The hand of the arm (links 100 mm and 80 mm, shoulder 30°, elbow 45° from the first link) is 178.5 mm from the shoulder." | Independent method check | | The law of cosines gives 166.5 mm, and the 12 mm gap exposes an angle-convention error. |
| 9 | "An echo time of 5.83 ms means the object is 1.000 m away." (The sensor is in a 5 °C garage.) | Assumption list | | The result used 343 m/s, the speed of sound at 20 °C. At 5 °C the distance is 0.975 m. |
| 10 | "The SV-9 servo can run from a 9 V battery." | Source lookup | | The data sheet gives an absolute maximum of 7.2 V. |

Each check is the correct answer to exactly one claim. Claims 4 and 5 accept both limiting case check and special value check, and the feedback explains the difference.

**Provenance:** All ten claims are constructed errors of the kinds described in the chapter's sections, with values taken from those sections. They are not quotations from any assistant. The SV-9 is an illustrative part.

**Rules:** Ten claims, fixed order, one attempt each. A choice is correct when it equals the Correct check, or the Also accepted check where given. The key is revealed only after the choice is committed. If a learner picks an accepted alternative, the feedback names the preferred one and explains why.

**Learner Activity:**

1. The learner reads a claim and the ten check names.
2. The learner commits to one check.
3. The sim shows the key and the "Why" text, and marks the choice correct or incorrect.
4. The learner moves to the next claim. After claim 10, a summary lists the results.

**Feedback:** Correct: "Correct: <check>. <Why>". Accepted alternative: "Accepted. <preferred check> is the more direct test here. <Why>". Incorrect: "Not quite. The check that exposes this is <check>. <Why>". The summary shows "x of 10" and says "Mastery reached" at 8 or more. "Ask the assistant again" is not on the list, and the sim says why in the introduction: "Asking again can repeat the same error."

**Starting State:** Claim 1 and the ten check names, with the question "Which check would catch this?"

**Chapter Anchors:** The ten checks and their names in this chapter; the pod and link values (0.092 N·m horizontal, 0.0797 N·m at 30°); the arm reach of 166.5 mm and the wrong 178.5 mm; the 5.83 ms echo and 0.975 m at 5 °C; the 9 V battery against the 7.2 V maximum.
```

## Related Resources

- [Chapter 5: Verifying AI Output](../../chapters/05-verifying-ai-output/index.md)
