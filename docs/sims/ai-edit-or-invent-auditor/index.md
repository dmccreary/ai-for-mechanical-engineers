---
title: "AI Edit or Invent Auditor"
description: "The learner will distinguish, for each of 8 AI-edited sentences, whether the edit changed only the wording or changed the content, and name the kind of content change, with at least 7 of 8 correct."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# AI Edit or Invent Auditor



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 17: Communicating Results and the Capstone Project](../../chapters/17-communication-capstone/index.md).

```text
Type: microsim
**sim-id:** ai-edit-or-invent-auditor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish, for each of 8 AI-edited sentences, whether the edit changed only the wording or changed the content, and name the kind of content change, with at least 7 of 8 correct.

**Prerequisites:** AI writing assistance, author voice and ownership, technical writing, and the notebook as the source of every number (all defined in the chapter above this block), and uncertainty written as a plus-or-minus value (Chapter 13).

**Evidence of Mastery:** For each of the 8 items the learner commits one of five options. A choice is correct when it matches the answer table in Content. Mastery is at least 7 of 8 correct. Each committed choice is evidence. Reading the notebook excerpt and the option definitions is exploration.

**Misconceptions:** (1) A smoother sentence is a safer sentence. (2) Rounding a number or dropping a plus-or-minus is harmless. (3) A citation the assistant adds is a favor. (4) If an edit sounds right, it is right.

**Instructional Rationale:** Analyze-level work asks the learner to separate the parts of a whole and decide how each relates to a standard. Every edit reads like polish, so the learner must compare it claim by claim against a fixed record, which is the habit the chapter teaches.

**Content:**

A notebook excerpt is visible on every item. It is illustrative, and the sim labels it so:

"Dec 3, 14:10. Pico 2 W, two-joint arm, SV-9 servos on the 5.0 V supply (label read 5 V). Shoulder 45°, elbow 45°. Predicted hand position: x = 70.7 mm, z = 170.7 mm. Measured from a photo with a ruler: x = 68 mm, z = 173 mm, each ± 2 mm. Gaps: x −2.7 mm, z +2.3 mm. Repeatability not tested. No source was used other than the forward kinematics of Chapter 16."

The five options, with the rule for each:

| Option | Choose it when |
|---|---|
| Wording only | The edit keeps every number, unit, uncertainty, and claim and changes only how it is said |
| Number or unit changed | A value or a unit differs from the notebook |
| Uncertainty dropped or softened | A plus-or-minus value is removed or replaced by a vague word |
| Cause, claim, or conclusion added | The edit states something the notebook does not support, or reverses a "not tested" |
| Source added | The edit adds a citation or reference that the notebook does not contain |

The eight items, in fixed order:

| # | Student sentence | AI-edited sentence | Correct option | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | The measured x was 68 mm and the predicted x was 70.7 mm. | Measured x was 68 mm against a predicted 70.7 mm. | Wording only | Both numbers, the units, and the meaning are unchanged. |
| 2 | The measured x was 68 ± 2 mm. | The measured x was 68 mm. | Uncertainty dropped or softened | The ± 2 mm is gone, so a reader cannot judge whether a 2.7 mm gap matters. |
| 3 | The gap in z was +2.3 mm. | The gap in z was +2.5 mm. | Number or unit changed | The notebook says +2.3 mm. A change that looks like rounding is still a change. |
| 4 | Both gaps are under 4 mm. | Both gaps are under 4 mm because of gear backlash. | Cause, claim, or conclusion added | No test of backlash is in the notebook, so the cause is invented. |
| 5 | The servo supply label read 5 V. | The servo supply label read 5 V, as recommended by Lee et al. (2021). | Source added | The notebook cites no source. The citation is made up for this item, and an assistant can produce a made-up citation. |
| 6 | x differs by −2.7 mm and z by +2.3 mm, and both are under 4 mm, so they agree. | The differences, −2.7 mm in x and +2.3 mm in z, are both under 4 mm, so prediction and measurement agree. | Wording only | Every number and the conclusion are unchanged. |
| 7 | Repeatability was not tested. | The arm repeats well. | Cause, claim, or conclusion added | The notebook says repeatability was not tested, and the edit reverses that. |
| 8 | z measured 173 ± 2 mm. | z measured roughly 173 mm. | Uncertainty dropped or softened | "Roughly" replaces the ± 2 mm and gives the reader no size to check. |

**Provenance:** The notebook excerpt and all eight pairs are written for this chapter and are illustrative. The numbers come from the chapter's worked examples and from Chapter 16's forward kinematics for shoulder 45° and elbow 45°. "Lee et al. (2021)" is a made-up citation and is labeled so on screen.

**Rules:** Eight items in fixed order. Each item has exactly one correct option from the five. An item is committed when the learner presses Check. Mastery is met when the number of correct items is >= 7. Items 1 and 6 are the only edits that change wording alone.

**Learner Activity:**

1. The learner reads the notebook excerpt, the student sentence, and the AI-edited sentence for item 1.
2. The learner chooses one of the five options and presses Check.
3. The sim shows whether the choice was correct, the correct option, and the Why text.
4. The learner presses Next and repeats for items 2 to 8.
5. After item 8 the sim shows the score and lists the missed items with their Why text. The learner should notice that 6 of the 8 edits changed content although every one reads smoothly.

**Feedback:** Eight items, fixed order, one attempt each. Correct: "Correct: <option>. <Why>". Incorrect: "Not quite. The answer is <option>. <Why>". The final score is "<n> of 8 correct" with the line "Mastery needs 7 of 8."

**Starting State:** The notebook excerpt, the five options, and item 1, with the question "Did the edit change only how it is said, or what is said?"

**Chapter Anchors:** The chapter states that an assistant may change how a sentence says something and only the notebook may change what it says. It uses the values predicted x = 70.7 mm and z = 170.7 mm, measured x = 68 ± 2 mm and z = 173 ± 2 mm, gaps −2.7 mm and +2.3 mm, and the 4 mm agreement limit.
```

## Related Resources

- [Chapter 17: Communicating Results and the Capstone Project](../../chapters/17-communication-capstone/index.md)
