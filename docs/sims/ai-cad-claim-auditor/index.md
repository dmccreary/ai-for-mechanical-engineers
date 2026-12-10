---
title: "AI CAD Claim Auditor"
description: "The learner will critique eight claims from an assistant's dimension table by sorting each into Matches the request, Wrong: fix it, or Cannot be judged from text, with at least 7 of 8 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# AI CAD Claim Auditor



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 15: Engineering Design with AI](../../chapters/15-engineering-design-ai/index.md).

```text
Type: microsim
**sim-id:** ai-cad-claim-auditor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** critique<br/>
**Learning Objective:** The learner will critique eight claims from an assistant's dimension table by sorting each into Matches the request, Wrong: fix it, or Cannot be judged from text, with at least 7 of 8 correct on the first attempt.

**Prerequisites:** AI geometry limits, parametric model, dimensional tolerance, material property, design for manufacturability (all defined in the chapter above).

**Evidence of Mastery:** The learner sorts each of the 8 claims into one bin. A sort is correct when it matches the Correct bin column in Content. Mastery is 7 of 8 correct on the first attempt. Reading the corrections afterward is not evidence.

**Misconceptions:** (1) A confident, precise-sounding dimension table is correct. (2) An assistant can confirm a fit or a watertight mesh from a description. (3) An assistant's arithmetic with units is reliable.

**Instructional Rationale:** Critiquing needs the learner to compare each claim with a source of truth, which is the request, a rule, a calculation, or an instrument. The sort makes the learner decide which kind of check each claim needs.

**Content:**

The request the team gave the assistant: base block 30 mm by 24 mm by 3 mm; rail length 24 mm; slide clearance 0.30 mm; two M3 screws pass through the base into the arm; wall at the rail neck at least 1.2 mm; printed in PETG at about 1.27 g/cm³ (typical); printer nozzle 0.4 mm; CAD solid volume 3.5 cm³. The three bins are Matches the request, Wrong: fix it, and Cannot be judged from text. The eight claims appear in this fixed order:

| # | Assistant's claim | Correct bin | Why (shown as feedback) |
|---|---|---|---|
| 1 | The base block is 30 mm by 24 mm by 3 mm. | Matches the request | Each dimension equals the requested value |
| 2 | The rail length parameter is 24 mm. | Matches the request | It equals the requested value |
| 3 | The slide clearance parameter is 0.30 mm. | Matches the request | It equals the requested value, though the printed gap must still be measured |
| 4 | The two screw holes are 2.5 mm in diameter so M3 screws pass through. | Wrong: fix it | 2.5 mm is about a tapping size for M3 threads, and a clearance hole needs roughly 3.2 to 3.4 mm (typical, so check a chart), plus an allowance because printed holes come out small |
| 5 | The wall at the rail neck is 0.6 mm thick. | Wrong: fix it | The request says at least 1.2 mm, and 0.6 mm is below two extrusion widths (0.8 mm) for a 0.4 mm nozzle, so it may not print |
| 6 | The mass is 3.5 cm³ times 1.27 g/cm³, which is 5.6 g. | Wrong: fix it | The product is 4.4 g, so the arithmetic is wrong |
| 7 | The mesh is watertight and ready to slice. | Cannot be judged from text | Only a mesh check in the CAD or slicer can test it |
| 8 | The cradle slides on the rail with no interference. | Cannot be judged from text | Only an interference check in CAD and a printed fit test can show it |

**Provenance:** The request values come from this chapter's sections "Computer-Aided Design" and "Decision Matrix". The 3.2 to 3.4 mm M3 clearance range is a typical value for the learner to confirm on a chart. The 0.8 mm minimum wall (two extrusion widths of a 0.4 mm nozzle) comes from the 3D Printing Course section on wall thickness. The claims are written for this chapter and are illustrative.

**Rules:** Each claim belongs to exactly one bin. The score counts correct first sorts out of 8. The mass check is \( 3.5 \times 1.27 = 4.445 \) g, shown as 4.4 g.

**Learner Activity:**

1. The learner reads the request, then reads claim 1 and sorts it into a bin.
2. The sim shows correct or incorrect and the Why text, then moves to the next claim.
3. After claim 8 the sim shows the score and a corrected dimension table in which claims 4, 5 and 6 are fixed and claims 7 and 8 are marked "check in CAD or print a test part". The learner should notice that the assistant was wrong on numbers it could check and silent about what it cannot see.

**Feedback:** One attempt per claim, fixed order. Correct: "Correct: <bin>. <Why>." Incorrect: "Not quite: this is <correct bin>. <Why>." The score "n of 8 correct on the first attempt" appears at the end. Mastery is 7 or more.

**Starting State:** The request and claim 1 are shown with the three bins and the question "Can this claim be checked against the request, a rule, or a calculation, or does it need an instrument?"

**Chapter Anchors:** The v1 request values (30 mm by 24 mm by 3 mm base, 24 mm rail, 0.30 mm clearance, 3.5 cm³ volume, 1.27 g/cm³ typical density), the 0.8 mm minimum wall for a 0.4 mm nozzle, and the mass of 4.4 g.
```

## Related Resources

- [Chapter 15: Engineering Design with AI](../../chapters/15-engineering-design-ai/index.md)
