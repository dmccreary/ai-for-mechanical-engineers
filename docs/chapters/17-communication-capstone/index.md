---
title: "Communicating Results and the Capstone Project"
description: "Keep an engineering notebook and AI use log, write lab and verification reports with honest figures and captions, use AI to edit but never to invent results, then plan, check, build, and demonstrate a four-week team capstone."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 18:46:59"
version: 1.11
---

# Communicating Results and the Capstone Project

## Summary

This chapter covers the engineering notebook, the AI use log, lab and verification reports, figures, presentations, and team agreements about AI. It then guides the team capstone, from proposal through demonstration, with an AI use log and a verification report.

## Concepts Covered

This chapter covers the following 14 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Engineering Notebook | 14 |
| AI Use Log | 2 |
| Technical Writing | 11 |
| Team Collaboration | 5 |
| AI Writing Assistance | 2 |
| Team AI Agreement | 1 |
| Author Voice and Ownership | 1 |
| Figure and Caption | 3 |
| Lab Report | 3 |
| Technical Presentation | 2 |
| Verification Report | 2 |
| Capstone Project | 3 |
| Capstone Proposal | 2 |
| Capstone Demonstration | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 2: How AI Assistants Work and Where They Fail](../02-how-ai-assistants-work/index.md)
- [Chapter 3: Framing Engineering Problems and Writing Prompts](../03-framing-problems-prompts/index.md)
- [Chapter 5: Verifying AI Output](../05-verifying-ai-output/index.md)
- [Chapter 14: Logging, Plotting, and Comparing Predictions](../14-logging-plotting-models/index.md)
- [Chapter 15: Engineering Design with AI](../15-engineering-design-ai/index.md)

!!! mascot-welcome "A Result Nobody Can Trace Is Just a Rumor"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    In this chapter you learn to write down your work so a stranger can repeat it, to let an assistant polish your sentences without touching your numbers, and to run a four-week team project that ends in a device you can demonstrate. It is the last chapter, so everything you have built so far gets used. Trust, then measure!

Every chapter so far produced evidence: a hand position, a gap between model and data, a verdict on a safeguard. Evidence that stays in your head or in a chat window helps no teammate, no instructor, and not even you in six weeks. This chapter covers recording it, writing it up, presenting it, and then working in a team on the capstone project.

Two examples run through the chapter: the two-joint arm from Chapter 16, with its hand predicted at \( x = 70.7 \) mm and \( z = 170.7 \) mm for shoulder 45° and elbow 45°, and a pendulum rig that measures \( g \). Every measured number is illustrative, checked with Python or by hand, and not a record from a real device. Your own data replace them.

## Recording What You Did

### Engineering Notebook

An **engineering notebook** is a dated, running record of what you predicted, did, measured, and decided, written while you work and not rebuilt afterward. Every later document draws on it. The 3D Printing Course's section on [the engineering notebook](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#the-engineering-notebook) gives the physical habits: date every page, write for a reader months away, initial paste-ins, and cross out a mistake with one line instead of erasing it. A digital notebook works if every entry is timestamped and none is overwritten. Follow your instructor's rule on which to keep.

This course adds four habits for AI-assisted work:

- Write each prediction in the notebook, with the time, before you take the measurement it predicts.
- Name the exact board, part, and supply on the page, as you do in prompts.
- Record raw numbers with units and the instrument's resolution, not only conclusions.
- Write the AI use log entry number beside any line an assistant affected.

!!! mascot-tip "Photograph Before You Power Up"
    ![Gage with a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Before the first power-up, take one photo that shows the supply label, the wiring, and a ruler in frame. It records three things you would otherwise describe from memory, and you can paste it straight onto the page.

**Worked example.** Both entries below describe the same bench test of the arm at shoulder 45° and elbow 45°.

| | Weak entry | Strong entry |
|---|---|---|
| Header | "Tested arm" | "Dec 3, 14:10. Pico 2 W, two-joint arm, SV-9 servos on the 5.0 V supply (label checked)." |
| Prediction | none | "Written 14:05: hand at x = 70.7 mm, z = 170.7 mm (forward kinematics, Chapter 16)." |
| Data | "off by a bit" | "Photo with ruler in frame: x = 68 mm, z = 173 mm, each ± 2 mm (ruler marks every 1 mm)." |
| Gap | none | "x: −2.7 mm. z: +2.3 mm. Each is under 4 mm, twice the ± 2 mm, so they agree (Chapter 13's rule)." |
| AI | "fixed it with AI" | "Asked an assistant to check my servo duty formula (log entry 12). Recomputed by hand and agreed." |
| Open items | none | "Not tested: repeatability. Next: five trials." |

A stranger can repeat the strong entry and cannot repeat the weak one. The strong entry also says what was not tested, so no one later reads "agree" as "repeatable".

### AI Use Log

An **AI use log** is the dated record of each time you used an assistant on course work, with the assistant and version, the request (naming the board for hardware), what you used, how you checked it, and what you decided. [Chapter 6](../06-learning-with-ai-integrity/index.md#ai-use-disclosure) defined these six parts, and the [verification log](../05-verifying-ai-output/index.md#verification-log) of Chapter 5 lives inside it. What is new here is the links between records. The notebook and the report's AI statement point to log entries by number, so a reader can walk from a sentence back to the prompt that touched it, and in the capstone the team keeps one log in which every entry names its author.

## Writing It Up

### Technical Writing

**Technical writing** is writing whose job is to let a reader check, repeat, or act on your work. Style comes second. A reader of your report should find the result early, see its value, unit, and uncertainty, and tell what was predicted, what was measured, and what was assumed. Six habits do most of the work:

- Lead with the result, then give the support.
- Replace each vague word with a number, a unit, and an uncertainty.
- Write *predicted* or *measured* every time, never "the value".
- Use one name per thing. If it is the "shoulder servo" once, it is not the "upper motor" later.
- Define a symbol where you first use it.
- Write only a hedge you can justify, such as "not tested" or "suspected, not confirmed".

**Worked example.** A draft reads, "The arm was pretty accurate. The AI said the servo should be fine, and the results matched well."

**Step 1: Mark what a reader cannot check.** "Pretty accurate," "should be fine," and "matched well" have no numbers, and "the AI said" is not evidence about the arm. The strong notebook entry above has the facts.

**Step 2: Rewrite.** "At shoulder 45° and elbow 45°, the measured hand position was \( x = 68 \pm 2 \) mm and \( z = 173 \pm 2 \) mm. The predicted position is \( x = 70.7 \) mm and \( z = 170.7 \) mm. Each gap is under 4 mm, so the prediction holds within the measurement uncertainty."

**Step 3: Trace every number.** Each value in the rewrite matches a notebook line. A sentence you cannot trace to a line should be cut or tested.

### AI Writing Assistance

**AI writing assistance** is using an assistant to improve how your own draft reads without changing what it claims. Where your course allows it, an assistant can fix grammar, shorten sentences, suggest a clearer order, and check that you use one term for one thing. It must not supply a number, a result, a cause, or a reference that you did not get from your own work. The rule is that an assistant may change how a sentence says something, and only your notebook may change what it says.

A safe prompt names the board, pastes the draft, and sets limits: "I am reporting a test on a Raspberry Pi Pico 2 W. Edit the paragraph below for clarity. Do not change any number, unit, symbol, or claim, and list every change you make." Then check: copy the numbers from the draft and from the edit into two lists, or use a text-comparison tool, and confirm they match.

!!! mascot-warning "The Edits That Sound Better"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    An assistant imitates polished reports, so it may turn "± 2 mm" into "roughly", round 2.3 to 2.5, or add a citation you never gave it. Put your original wording back, add "make no other change" to the prompt, and note the catch in your AI use log.

### Author Voice and Ownership

**Author voice and ownership** mean that a report reads as your own thinking and that you can answer for every sentence in it. The test is simple. Close the chat window and explain any sentence to a teammate, including why each number is what it is. A paragraph that sounds more sure than you are is a warning sign, because you would be repeating a voice that is not yours. Keep your own word choice when an edit offers a smoother but vaguer phrase. Ownership is [accountability for AI output](../06-learning-with-ai-integrity/index.md#accountability-for-ai-output) applied to writing: your name is on the report, and an assistant's help does not move the responsibility.

The specification below practices the line between editing and inventing.

#### Diagram: AI Edit or Invent Auditor

<details markdown="1">
<summary>AI Edit or Invent Auditor</summary>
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
</details>

### Figure and Caption

A **figure and caption** together carry part of your evidence. The figure is a plot, photograph, or drawing, and the caption is the text beneath it that lets a reader use it without hunting through the report. [Chapter 14](../14-logging-plotting-models/index.md#axis-labels-and-units) covered drawing an honest plot, with labeled axes and [error bars](../14-logging-plotting-models/index.md#error-bars) that say what they show. The caption adds what the picture cannot say. A good one has five parts:

1. A number and one line saying what is plotted against what.
2. The conditions: board, instrument, number of samples, and setup.
3. What the markers, lines, and bars mean, with the source of the uncertainty.
4. What was left out, and why.
5. What to notice, in one sentence.

Number figures in order and cite each one in the text. *Learning Python* shows how to [save a figure](https://dmccreary.github.io/learning-python/chapters/32-data-visualization-matplotlib/#saving-figures-with-savefig) as an image file, and a photograph needs a ruler or other scale object in the frame.

**Worked example.** This caption is for Chapter 14's mug-cooling plot, using only facts from that chapter.

> **Figure 2.** Mug water temperature against time, measured with a DS18B20 probe on a Raspberry Pi Pico 2 W (markers, error bars ± 0.5 °C, the typical accuracy from the data sheet) and predicted from Newton's law of cooling (line: 20.0 °C room, 80.0 °C start, excess temperature halving every 600 s). Twelve of 13 readings are plotted. The 85.0 °C reading at 1800 s is omitted as a suspected sensor fault, and the raw file keeps it. Every plotted point after the start lies above the prediction, with an RMS gap of 4.82 °C.

The first sentence gives parts 1 to 3, the exclusion gives part 4, and the last sentence gives part 5. A reader who sees only this figure knows the board, the instrument, the model, the exclusion, and the finding.

### Lab Report

A **lab report** is the written account of one experiment, in a fixed order so that a reader can find and check each part. This course's order puts the prediction before the data, as the loop does.

| Section | What it holds | Where it comes from |
|---|---|---|
| Title block | Title, names, date, board and parts | Notebook header |
| Question and prediction | What you set out to learn, and the [falsifiable prediction](../13-measurement-uncertainty/index.md#falsifiable-prediction) with its tolerance | Notebook, written before measuring |
| Method | Setup, instruments and resolution, supply label check, steps, safety measures | Notebook and wiring photo |
| Results | Data table with units and uncertainty, figures with captions | Data files |
| Analysis | Gap compared with uncertainty, error sources tested one at a time, what remains unexplained | Notebook |
| Conclusion | Whether the prediction held, and what was not tested | Analysis |
| AI assistance | Disclosure and citations, with log entry numbers | AI use log |
| Appendix | Raw data file names and code | Files |

**Worked example.** Turn the strong notebook entry into the Results, Analysis, Conclusion, and AI sections.

**Step 1: Results hold data, not interpretation.**

| Quantity | Predicted (mm) | Measured (mm) | Gap (mm) |
|---|---|---|---|
| x | 70.7 | 68 ± 2 | −2.7 |
| z | 170.7 | 173 ± 2 | +2.3 |

**Step 2: Analysis says what the table means.** "Each gap is under twice the ± 2 mm uncertainty, so by the rule in [Chapter 13](../13-measurement-uncertainty/index.md#quoting-a-result-with-its-uncertainty) the prediction and measurement agree. One trial was taken, so repeatability is not tested."

**Step 3: Conclusion adds nothing new, and the AI statement is specific.** "The prediction held for one pose within 4 mm. Other poses and repeatability were not tested. An assistant checked my servo duty formula (log entry 12), and I recomputed it by hand. It wrote no sentence in this report."

### Verification Report

A **verification report** is the project-level document that lists every requirement with its test, a pass rule fixed before the test, the evidence, and an honest verdict of Pass, Fail, or Not tested. It extends the lab report to the whole design and collects the [design verification tests](../15-engineering-design-ai/index.md#design-verification-test) against the [measurable requirements](../15-engineering-design-ai/index.md#measurable-requirement) of Chapter 15. Four rules keep it honest. Write each pass rule before the test. State a failure plainly. Mark an untried requirement Not tested. Point every verdict to a data file or notebook page, and say when and why any requirement changed. The table shows the form, with illustrative entries.

| ID | Requirement and pass rule (written in the proposal) | Evidence | Result | Verdict |
|---|---|---|---|---|
| V1 | Hand within 5 mm of the predicted position at 45°, 45°. Pass if the largest gap in 5 trials is at most 5 mm | arm_trials.csv | Largest gap 4.1 mm | Pass |
| V2 | Hardware stop cuts servo power. Pass if the meter reads at most 0.1 V with the switch open | Notebook p. 9 | 0.0 V | Pass |
| V3 | Repeatable. Pass if the spread of the 5 gaps is at most 2.0 mm | arm_trials.csv | Spread 3.1 mm | Fail. Suspected backlash, not yet tested |
| V4 | Runs 30 minutes without a reset | None | Not run | Not tested |

!!! mascot-thinking "A Fail With Evidence Is an Asset"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A reader who finds one unsupported Pass starts doubting every other row. A Fail with its data tells the next team where to look. You have treated AI answers this way since Chapter 5, and now your own work gets the same treatment.

The specification below practices judging rows of a report.

#### Diagram: Verification Report Auditor

<details markdown="1">
<summary>Verification Report Auditor</summary>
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
</details>

### Technical Presentation

A **technical presentation** is a short spoken talk that shows your question, prediction, evidence, and conclusion so that listeners can judge the result in minutes. It follows the report's order with far fewer words. Give each slide a title that states a claim, such as "Prediction and measurement agree within 4 mm", and carry one message on it. Show each figure large and say its caption aloud. Include one slide on what failed or was not tested, and one on AI use: what it helped with, and one thing it got wrong that you caught. Every number on a slide must come from your report. An assistant can help with an outline, wording, and practice questions ("what would a skeptical listener ask?"), and never supplies a number. Rehearse with a timer against your instructor's time limit.

## Working as a Team

### Team Collaboration

**Team collaboration** is dividing the work so the team finishes together and no one's mistake goes unseen. Three practices make it work. First, every task has a named owner. Second, nobody checks their own work: wiring is checked by someone who did not wire it, and code by someone who did not write the prompt. Third, the records are shared. Keep one folder with files named by date and version, one team AI use log whose entries name their authors, and one list of decisions with the date, the choice, and the reason. When parts meet, such as code running on the finished wiring, test the join together with a person at the stop.

**Worked example.** A team of three has 6 hours each per week for the four weeks. The hours are illustrative, and your team uses its own.

**Step 1: Compute the budget.** \( 3 \times 6 \times 4 = 72 \) person-hours.

**Step 2: Allocate and assign checkers.**

| Phase | Hours | Share | Owner | Checked by |
|---|---|---|---|---|
| Proposal, safety review, plan | 8 | 11% | Student A | Student B |
| Build and wire | 20 | 28% | Student A | Student B |
| Code | 14 | 19% | Student B | Student C |
| Test and measure | 18 | 25% | Student C | Student A |
| Report and presentation | 12 | 17% | All, one section each | The next student |
| Total | 72 | 100% | | |

**Step 3: Check the plan itself.** The hours add to \( 8 + 20 + 14 + 18 + 12 = 72 \), and no row has the same owner and checker. Student A owns the wiring but never checks it.

**Step 4: Protect the writing.** Plans rarely survive testing, so mark the 12 hours for the report as untouchable. Late testing should cost a feature, not the report.

### Team AI Agreement

A **team AI agreement** is a short written agreement, made in week 1 and kept with the proposal, on how the team will use assistants. It covers:

- Which tasks may use AI (explaining, drafting code to be read, editing wording) and which may not (inventing data, deciding what a result means, approving a motion).
- That everyone logs every use in the shared AI use log, under their own name.
- That nothing private or restricted is pasted into an assistant, following [Chapter 4](../04-context-privacy-iteration/index.md).
- Who reads and tests AI-written code before it runs, which must be someone other than the person who wrote the prompt.
- That when an assistant and a measurement disagree, the measurement wins and the disagreement goes in the log.
- That the instructor's [course AI policy](../06-learning-with-ai-integrity/index.md#course-ai-policy) overrides anything in the agreement.

Every member initials it, so the rules are settled before a deadline makes shortcuts tempting.

## The Four-Week Capstone

### Capstone Project

A **capstone project** is a team project, here four weeks long, in which you design, build, test, and present a small mechatronic device. It uses the whole loop on one device, with an assistant used and checked, a measurement with uncertainty, and an honest verification report. Pick one of the six example projects below from the [course description](../../course-description.md), or propose one of similar size with a number you can predict and a number you can measure.

| Project | Prediction to test | Measured against | Hazard to plan for |
|---|---|---|---|
| Kitchen scale from a load cell | Calibrated reading is a straight line in mass | Known masses | Overloading the load cell; check its rated load on the data sheet |
| Pendulum rig for gravitational acceleration | Period follows \( T = 2\pi\sqrt{L/g} \) | Timed swings and a measured length | A swinging mass; a support that must hold |
| Cooling-curve logger | Newton's law of cooling for a mug of water | A reference thermometer | Hot water; keep electronics dry |
| Two-joint arm placing a marker | Forward and inverse kinematics from Chapter 16 | A ruler on a target sheet | Servo supply, pinch points, joint limits, stop |
| Ball-sorting or gate mechanism | Sensor threshold sorts correctly | Counted correct sorts in a set number of trials | Pinch point; HC-SR04 echo through a voltage divider |
| Vibration monitor for an unbalanced fan | Vibration grows with imbalance, at the fan's rotation rate | A known added mass | Spinning blades; guard it and get instructor approval |

The core work uses a Pico, sensors or servos, and a breadboard, and you name the board in every prompt and report. The lab's two full arms are only for teams whose project needs more joints, under the rules in the safety review below. The schedule is a suggestion for your instructor to adapt.

| Week | Goal | Records due |
|---|---|---|
| 1 | Choose the project, get the proposal approved, sign the team AI agreement, finish the safety review before any power-up | Proposal, agreement |
| 2 | Build and wire, take the first measurement against a prediction | Notebook, AI use log |
| 3 | Change one thing at a time, run the verification tests, document failures | Draft verification table |
| 4 | Final measurements, report, presentation, demonstration | Verification report, report, presentation |

**Worked example.** A team plans the pendulum rig and works through the analysis before building. The script below runs on a computer in Thonny with ordinary Python and touches no hardware. It turns 20 timed swings into a period \( T \), computes \( g = 4\pi^2 L / T^2 \), and combines the length and timing uncertainties, with the relative uncertainty of \( T \) counted twice because \( T \) is squared. It compares \( g \) with the standard value 9.81 m/s² and applies the first-order large-angle correction to the period, \( 1 + \theta_0^2/16 \) with \( \theta_0 \) in radians. Every input is illustrative.

```python
import math

# Illustrative pendulum data. Replace every number with your own measurement.
length_m = 1.000            # pivot to center of bob
u_length_m = 0.002
swings = 20
time_s = 40.40              # time for 20 full swings
u_time_s = 0.03
release_deg = 15.0

period_s = time_s / swings
u_period_s = u_time_s / swings
g = 4 * math.pi**2 * length_m / period_s**2

rel_u = math.sqrt((u_length_m / length_m) ** 2 + (2 * u_period_s / period_s) ** 2)
u_g = g * rel_u

theta = math.radians(release_deg)
factor = 1 + theta**2 / 16          # first-order large-angle correction to the period
g_corrected = g * factor**2

print(f"T = {period_s:.4f} s")
print(f"g = {g:.3f} +/- {u_g:.3f} m/s^2")
print(f"gap from 9.81 = {g - 9.81:+.3f} m/s^2 ({(g - 9.81) / u_g:+.1f} u)")
print(f"large-angle correction factor = {factor:.5f}")
print(f"g corrected = {g_corrected:.3f} m/s^2, gap from 9.81 = {g_corrected - 9.81:+.3f}")
```

It prints:

```text
T = 2.0200 s
g = 9.675 +/- 0.024 m/s^2
gap from 9.81 = -0.135 m/s^2 (-5.6 u)
large-angle correction factor = 1.00428
g corrected = 9.758 m/s^2, gap from 9.81 = -0.052
```

**Step 1: Test the prediction.** The gap of \( -0.135 \) m/s² is 5.6 times the uncertainty, far beyond twice, so the measurement and 9.81 m/s² disagree. Local gravity differs from 9.81 m/s² by only a few hundredths, too little to explain this gap.

**Step 2: Test one suspect.** A 15° release makes the true period about 0.43% longer than the small-angle formula assumes, which raises the estimate to 9.758 m/s². The gap shrinks to \( -0.052 \) m/s², about 2.2 times the uncertainty.

**Step 3: Name what remains.** A small gap is still unexplained. The next test changes one thing, such as re-measuring the length to the center of the bob. A team that stops here has a measurement, a tested suspect, and an honest open question, which is what a verification report needs.

!!! mascot-encourage "Cut a Feature, Not a Check"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Most teams plan too much for four weeks, and that is normal. You already built and checked a two-joint arm in Chapter 16, so you know how long a careful step takes. When time runs short, drop a feature and keep every check, because a small device with a complete verification report beats a big one nobody can trust.

### Capstone Proposal

A **capstone proposal** is a one-page plan, approved by your instructor before you build, that fixes the project's question and its tests while changing them is still free. It holds:

1. The [need statement](../15-engineering-design-ai/index.md#need-statement) and the project you chose.
2. Three to six [measurable requirements](../15-engineering-design-ai/index.md#measurable-requirement), each with a test method and a pass rule.
3. The falsifiable prediction, with its tolerance and the result that would prove it wrong.
4. The board, parts, power supply, and a pin and wiring plan.
5. The hazards and the completed safety review below.
6. The four-week plan, with owners and checkers.
7. The AI plan, and the signed team AI agreement.

Because the pass rules are written here and dated, the verification report cannot quietly move them later.

### Safety Review Before Anything Moves

Complete this review before first power-up, and repeat the changed parts before any new kind of motion. Record each check in the notebook with the time and the name of the person who did it. Your instructor decides who signs off.

1. Name the board, parts, and supply, and confirm their labels agree, as in [Chapter 16](../16-robot-arms-safe-ai/index.md#servo-power-supply).
2. Wire with the power off. Servos and motors take their own supply with a shared ground, no 5 V signal reaches a GPIO pin, and an HC-SR04 echo goes through a voltage divider ([Chapter 11's electrical safety check](../11-electricity-circuit-safety/index.md#electrical-safety-check)).
3. Test the hardware stop by the meter method in [Chapter 16](../16-robot-arms-safe-ai/index.md#emergency-stop).
4. List the physical hazards and remove or guard each one: pinch points, swinging or falling masses, spinning parts, hot water.
5. Read every line of AI-written code before it runs, and for anything that moves, run [AI command validation](../16-robot-arms-safe-ai/index.md#ai-command-validation) first. An assistant never approves a motion.
6. Put a person at the stop for all motion.

If your project needs a full arm, name which one: the Feetech-servo SO-ARM101 kit or the Hiwonder SO-ARM101 kit. Before any command that moves it, complete your instructor's sign-up procedure, read that arm's supply label, never mix the two supplies, and check that arm's emergency stop. Chapter 16's [section on full arms](../16-robot-arms-safe-ai/index.md#using-a-full-arm-for-a-demonstration) gives the steps, and the robot arm book covers the [two kits side by side](https://dmccreary.github.io/robot-arm/appendices/hiwonder/#the-two-kits-side-by-side) and the [safe power-up sequence](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#safe-power-up-sequence). Do not assume that Pico code or stock arm software runs on the Hiwonder arm until your instructor says it is verified.

### Capstone Demonstration

A **capstone demonstration** is the live run of your device for the class or instructor, with the prediction shown before the measurement. Do the safety review and the stop check first, in front of your instructor if they ask. Show the prediction, run the device, read the measured value and its uncertainty aloud, and compare. Then show one failed or untested item from your verification report, and take the question "How would we check that?" as an invitation. Keep a recorded data run as a backup, and label it as recorded if you must use it. Never type AI-generated commands into a moving device during a demonstration. The code that runs must have been read and tested earlier, and a person stays at the stop.

### A Suggested Rubric Template

This table is a suggested template, not an official or required grading scale. Your instructor chooses the real criteria, weights, and gates.

| Criterion | Suggested weight |
|---|---|
| Proposal: need, measurable requirements, falsifiable prediction | 15 |
| Safety review and process: checks recorded before motion, team roles and checks | 15 |
| Measurement and uncertainty: values with units and uncertainty, gap compared with uncertainty | 20 |
| Verification report: honest verdicts, failures and Not tested rows reported | 20 |
| AI use log and disclosure: complete entries, checks recorded | 10 |
| Report, figures, captions, and presentation | 15 |
| Demonstration | 5 |
| Total | 100 |

An instructor might also set a gate outside the points: a team with no completed safety review does not power up.

!!! mascot-celebration "You Can Communicate Work Others Can Trust"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now keep a notebook and AI use log that a stranger could follow, write a lab report and a verification report where every number traces to a measurement, and take a team from proposal through safety review to a demonstration. An assistant can polish your sentences, and every result in them is still yours.

## Key Takeaways

- An **engineering notebook** is dated and written as you work. Write the prediction before the measurement, name the board and supply, and record raw numbers with units.
- The **AI use log** and the notebook point to each other by entry number, so any sentence can be traced to the prompt that touched it.
- **Technical writing** leads with the result, uses numbers with units and uncertainty, says *predicted* or *measured*, and gives every number a notebook line.
- **AI writing assistance** may change how a sentence says something. Only your notebook may change what it says, so compare the numbers after every edit.
- **Author voice and ownership** means you can explain any sentence with the chat closed.
- A **figure and caption** give the board, instrument, samples, meaning of bars, exclusions, and the finding.
- A **lab report** puts the prediction before the data and the AI statement last. A **verification report** lists every requirement with a pass rule fixed first, and marks failures and untested items plainly.
- A **technical presentation** states claims in slide titles, includes what failed, and takes every number from the report.
- **Team collaboration** gives each task an owner and a different checker. A **team AI agreement** settles the AI rules in week 1.
- The **capstone project** runs four weeks around a prediction you can test. The **capstone proposal** fixes the tests first, a safety review comes before anything moves, and the **capstone demonstration** shows the prediction before the measurement.
- Any rubric in this chapter is a suggested template. Your instructor sets the real one.

## Where the Loop Goes From Here

You began this book with an assistant that sounded sure of itself, and you finish able to say what you predicted, what you asked, how you checked the reply, what you measured, and why the two differ. A new sensor, a new board, or a new assistant changes the details and leaves the habit alone: predict, ask, check, measure, explain. Trust, then measure!
