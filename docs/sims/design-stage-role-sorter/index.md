---
title: "Design Stage Role Sorter"
description: "The learner will differentiate twelve design activities from the pod-mount project by assigning each to one of four roles (AI drafts, You decide, Measure it, Check a data sheet), with at least 10 of 12 assigned correctly on the first attempt."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# Design Stage Role Sorter



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 15: Engineering Design with AI](../../chapters/15-engineering-design-ai/index.md).

```text
Type: microsim
**sim-id:** design-stage-role-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>
**Learning Objective:** The learner will differentiate twelve design activities from the pod-mount project by assigning each to one of four roles (AI drafts, You decide, Measure it, Check a data sheet), with at least 10 of 12 assigned correctly on the first attempt.

**Prerequisites:** engineering design process, the four roles AI drafts, You decide, Measure it, and Check a data sheet (all defined in the section "Engineering Design Process" above).

**Evidence of Mastery:** The learner assigns each of the 12 activities to one role. An assignment is correct when it matches the Correct role column in Content. Mastery is 10 of 12 correct on the first attempt. Reading the explanations afterward is not evidence.

**Misconceptions:** (1) An assistant can settle a question of team values. (2) An assistant's recalled property value is as good as a data sheet. (3) A value that is easy to estimate does not need to be measured.

**Instructional Rationale:** Differentiating roles needs the learner to compare similar-looking activities and decide which kind of authority each one needs. A sorter with immediate reasons makes the learner commit to a role before seeing why.

**Content:**

The four roles are AI drafts, You decide, Measure it, and Check a data sheet. The twelve activities are shown one at a time in a fixed order:

| # | Activity | Correct role | Why (shown as feedback) |
|---|---|---|---|
| 1 | List eight possible ways to attach the pod to the arm tip | AI drafts | Widening a list is cheap to draft, and every idea is a claim you will screen |
| 2 | Choose which three ideas go into the decision matrix | You decide | The choice depends on what the team values and can build |
| 3 | Find the softening temperature of the actual PETG spool | Check a data sheet | The maker published it for that product, and a recalled value may be for another grade |
| 4 | Find how far the pod shifts after 10 arm moves | Measure it | It is a fact about the real mount, so only a caliper can answer |
| 5 | Write a first list of ways the mount could fail | AI drafts | A first list is a draft for you to extend and rank |
| 6 | Give the criterion "Holds position" a weight of 5 | You decide | A weight states what the team values, and data cannot set it |
| 7 | Find the printed gap between the rail and the cradle | Measure it | Printed gaps differ from the CAD value, so measure the part |
| 8 | Draft questions a design reviewer might ask | AI drafts | Questions are cheap to draft, and the reviewers still decide |
| 9 | Read the stated density of the filament | Check a data sheet | Density is a published property of the product |
| 10 | Approve the design for release to the team | You decide | Approval is accountability, and accountability stays with a person |
| 11 | Find the mass of the printed mount | Measure it | Printed mass differs from the CAD estimate, so weigh it |
| 12 | Find the nozzle temperature range the maker recommends | Check a data sheet | The maker publishes a printing range for each product |

**Provenance:** The activities come from this chapter's pod-mount example. The roles are defined in the section "Engineering Design Process". All values are illustrative.

**Rules:** Each activity has exactly one correct role. The score counts correct first assignments out of 12. An activity cannot be re-assigned after it is answered.

**Learner Activity:**

1. The learner reads activity 1 and assigns it to one of the four roles.
2. The sim immediately shows correct or incorrect and the Why text, then moves to the next activity.
3. After activity 12 the learner sees the score and a grouped list showing which activities fell in each role. The learner should notice that each role holds three activities and that no role is "AI decides."

**Feedback:** One attempt per activity, fixed order. Correct: "Correct: <role>. <Why>." Incorrect: "Not quite: this is <correct role>. <Why>." The score "n of 12 correct on the first attempt" appears at the end. Mastery is 10 or more.

**Starting State:** Activity 1 is shown with the four role options, and the question "Who or what should settle this activity?"

**Chapter Anchors:** Four roles named AI drafts, You decide, Measure it, Check a data sheet. The loop returns to the earliest stage that could be wrong. The pod mount has six measurable requirements, eight ideas, three concepts, and PETG as the material.
```

## Related Resources

- [Chapter 15: Engineering Design with AI](../../chapters/15-engineering-design-ai/index.md)
