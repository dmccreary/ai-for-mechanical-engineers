---
title: "Verification Report Auditor"
description: "The learner will judge whether each of 8 rows of a verification report is acceptable, and name the one defect in each unacceptable row, with at least 7 of 8 correct."
status: scaffold
library: html
bloom_level: Evaluate
---

# Verification Report Auditor



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 17: Communicating Results and the Capstone Project](../../chapters/17-communication-capstone/index.md).

```text
Type: diagram
**sim-id:** verification-report-auditor<br/>
**Library:** html<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of 8 rows of a verification report is acceptable, and name the one defect in each unacceptable row, with at least 7 of 8 correct.

**Prerequisites:** Verification report, measurable requirement, pass rule, falsifiable prediction, and the verdicts Pass, Fail, and Not tested (all defined in the chapter above this block or in Chapters 13 and 15).

**Evidence of Mastery:** For each row the learner commits one of six options: Acceptable, or the name of the one defect. A choice is correct when it matches the answer table in Content. Mastery is at least 7 of 8 correct. Each committed choice is evidence. Reading the option definitions is exploration.

**Misconceptions:** (1) A report with all Passes is a strong report. (2) A pass rule may be adjusted to fit the data if the new rule is reasonable. (3) A summary from an assistant counts as evidence. (4) "Close enough" is a Pass. (5) A requirement that was not tested can be assumed to pass.

**Instructional Rationale:** Evaluate-level work asks the learner to judge against criteria and defend the verdict. Each defective row differs from an acceptable row in exactly one criterion, so the learner must test the row against every criterion in turn.

**Content:**

The criteria for an acceptable row, which the sim shows on screen: the pass rule has a number and was fixed before the test; the evidence is a named data file or notebook page; the result is a measured value; the verdict follows from comparing the result with the rule.

The six options, with the rule for each:

| Option | Choose it when |
|---|---|
| Acceptable | The row meets all four criteria |
| Pass rule written or changed after the test | The rule was set or moved after the result was known |
| Not tested but marked Pass | There is no evidence or no result, and the verdict is Pass |
| Failure reported as a pass | The result does not meet the rule, and the verdict is Pass or "close enough" |
| Evidence cannot be traced | The evidence is something other than a data file or a notebook page |
| Requirement cannot fail | The requirement or pass rule has no number, tolerance, or test |

The eight rows, in fixed order. Every row is illustrative:

| # | Row shown to the learner | Correct option | Why (shown as feedback) |
|---|---|---|---|
| 1 | R1. Hand within 5 mm of the predicted position at 45°, 45°. Rule, in the approved proposal: largest gap in 5 trials at most 5 mm. Evidence: arm_trials.csv and notebook p. 14. Result: largest gap 4.1 mm. Verdict: Pass. | Acceptable | The rule has a number and came first, the evidence is named, and 4.1 mm is at most 5 mm. |
| 2 | R2. Hardware stop cuts servo power. Rule, in the proposal: meter at the servo supply pins reads at most 0.1 V with the switch open. Evidence: notebook p. 9. Result: 0.0 V. Verdict: Pass. | Acceptable | All four criteria are met, and 0.0 V is at most 0.1 V. |
| 3 | R3. Repeatable. Rule, in the proposal: spread of the 5 gaps at most 2.0 mm. Evidence: arm_trials.csv. Result: spread 3.1 mm. Verdict: "Pass (close enough)". | Failure reported as a pass | 3.1 mm is larger than 2.0 mm, so the verdict must be Fail. |
| 4 | R4. Runs 30 minutes without a reset. Rule, in the proposal: no reset in 30 minutes. Evidence: none. Result: not run. Verdict: Pass. | Not tested but marked Pass | With no run there is no result, so the verdict must be Not tested. |
| 5 | R5. Shoulder torque at most 0.095 N·m. Rule written Dec 12, after the calculation gave 0.092 N·m. The proposal said at most 0.075 N·m. Evidence: notebook p. 11. Result: 0.092 N·m. Verdict: Pass. | Pass rule written or changed after the test | The limit moved to fit the result. Against the original 0.075 N·m rule the verdict is Fail. |
| 6 | R6. The mount holds the pod securely. Rule: holds securely. Evidence: notebook p. 12. Result: held fine. Verdict: Pass. | Requirement cannot fail | "Securely" has no number or test, so no result could have failed it. |
| 7 | R7. At shoulder 60°, elbow 30°, each gap is less than twice the ± uncertainty. Rule, in the proposal. Evidence: the assistant's summary of the run. Result: "agrees". Verdict: Pass. | Evidence cannot be traced | An assistant's summary is not a data file or a notebook page, and "agrees" shows no gaps to check. |
| 8 | R8. Supply label matches the servo label and reads 5 V and at least 2 A. Rule, in the proposal. Evidence: notebook p. 7 with a label photo. Result: supply 5 V and 2 A, servo label 4.8 V to 6.0 V. Verdict: Pass. | Acceptable | The rule is checkable and came first, the photo is traceable, and the values meet the rule. |

**Provenance:** All eight rows are written for this chapter and are labeled "illustrative" on screen. The torque limit 0.075 N·m and the servo label range 4.8 V to 6.0 V come from Chapter 5's illustrative SV-9 data sheet. The 0.092 N·m value comes from Chapter 5's corrected total. The agreement rule comes from Chapter 13.

**Rules:** Eight rows in fixed order. Each row has exactly one correct option from the six, and three rows (1, 2, and 8) are Acceptable. An item is committed when the learner presses Check. Mastery is met when the number of correct items is >= 7.

**Learner Activity:**

1. The learner reads the four criteria and row 1.
2. The learner chooses Acceptable or one defect and presses Check.
3. The sim shows whether the choice was correct, the correct option, and the Why text.
4. The learner presses Next and repeats for rows 2 to 8.
5. After row 8 the sim shows the score and lists the missed rows with their Why text. The learner should notice that five of the eight rows are defective and that every one of the five says Pass.

**Feedback:** Eight rows, fixed order, one attempt each. Correct: "Correct: <option>. <Why>". Incorrect: "Not quite. The answer is <option>. <Why>". The final score is "<n> of 8 correct" with the line "Mastery needs 7 of 8."

**Starting State:** The four criteria and row 1, with the question "Would you sign this row?"

**Chapter Anchors:** The chapter states the four honesty rules (pass rule before the test, failures stated plainly, untried requirements marked Not tested, every verdict pointed to a data file or notebook page) and the three verdicts Pass, Fail, and Not tested.
```

## Related Resources

- [Chapter 17: Communicating Results and the Capstone Project](../../chapters/17-communication-capstone/index.md)
