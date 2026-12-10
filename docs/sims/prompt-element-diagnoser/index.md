---
title: "Prompt Element Diagnoser"
description: "The learner will differentiate the ten parts of a prompt by naming which part is weakened or missing in each of 8 altered prompts, with at least 7 of the 8 correct."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# Prompt Element Diagnoser



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 3: Framing Engineering Problems and Writing Prompts](../../chapters/03-framing-problems-prompts/index.md).

```text
Type: microsim
**sim-id:** prompt-element-diagnoser<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>
**Learning Objective:** The learner will differentiate the ten parts of a prompt by naming which part is weakened or missing in each of 8 altered prompts, with at least 7 of the 8 correct.

**Prerequisites:** prompt, prompt goal statement, givens in a prompt, units in a prompt, assumptions in a prompt, constraints in a prompt, output format request, audience and level setting, role prompting, worked example in a prompt, step-by-step request (all defined in the section "Prompt" and its subsections above).

**Evidence of Mastery:** For each of the 8 altered prompts the learner commits one of ten part names before the answer is shown. A choice is correct when it matches the Part column in Content. Mastery is 7 of 8 correct on the first commit. Reading the "what the assistant must guess" text after a choice is feedback and not evidence.

**Misconceptions:** (1) Any detail added to a prompt improves it. (2) Units can be left to the assistant. (3) If the goal is clear, the other parts do not matter. (4) A requirement and a constraint are the same prompt part.

**Instructional Rationale:** Analyze-level differentiation means telling similar things apart by their function. Each altered prompt differs from the base prompt in exactly one line, so the learner must find the changed line and say what job it did, which is the skill of reading a prompt critically.

**Content:**

The base prompt (shown to the learner, unaltered, before the first item) is the 11-line prompt written out in the chapter section "Assembling the Prompt":

- Role: Act as a patient mechanical engineering tutor.
- Audience: I am a first-year engineering student who has not taken statics. Define any term you use.
- Goal: Calculate the torque the shoulder servo must supply to hold a sensor pod with the arm horizontal, and say whether it meets my requirement.
- Givens: pod mass 50 g; link length 150 mm, with the pod at the end; servo stall torque 0.18 N·m (from the data sheet, which I will confirm).
- Assumptions: the link has no mass; the arm is held still; the weight of the pod acts at the end of the link.
- Requirement: the required torque must be at most half the stall torque.
- Constraint: I cannot change the servo.
- Units: Use SI units. Convert grams to kilograms and millimeters to meters, and show the unit in every step.
- Method: Work step by step. Name the formula before you use it.
- Example: For a different case, a 20 g marker at 150 mm needs 0.020 kg × 9.81 m/s² × 0.150 m = 0.029 N·m.
- Format: A table of the givens in SI units, then the numbered steps, then one last line that reads "Result: <value> N·m, PASS or FAIL".

The ten part names offered as choices: Role Prompting, Audience and Level Setting, Prompt Goal Statement, Givens in a Prompt, Assumptions in a Prompt, Constraints in a Prompt, Units in a Prompt, Step-by-Step Request, Worked Example in a Prompt, Output Format Request. Requirement and Constraint lines both belong to "Constraints in a Prompt".

The 8 altered prompts, in this fixed order. Each is the base prompt with the one change shown, and all other lines unchanged.

| # | The change | Part | What the assistant must guess (shown as feedback) |
|---|---|---|---|
| 1 | Givens line replaced by "Givens: a small pod on a short link; the servo is fairly strong." | Givens in a Prompt | It must invent a mass, a length, and a stall torque, so its answer solves a different problem. |
| 2 | Units line replaced by "Units: whatever is convenient." | Units in a Prompt | It may answer in N·mm or lbf·in, or read 50 as kilograms, which gives 73.6 N·m instead of 0.074 N·m. |
| 3 | Goal line replaced by "Goal: tell me about torque on a robot arm." | Prompt Goal Statement | It must choose a deliverable, so it may write an essay and give no number to check. |
| 4 | Assumptions line removed. | Assumptions in a Prompt | It may add a link mass or a motion without saying so, which changes the answer from 0.074 N·m. |
| 5 | Constraint line "I cannot change the servo." removed. | Constraints in a Prompt | It may solve a failure by recommending a bigger servo, which the equipment does not allow. |
| 6 | Format line replaced by "Format: answer however you like." | Output Format Request | It may write a long paragraph with the number buried in it, which is slow to check. |
| 7 | Audience line replaced by "Audience: an experienced engineer; skip the basics." | Audience and Level Setting | It may use terms like "moment arm" with no definition, so a first-year reader cannot check them. |
| 8 | Method line replaced by "Method: give only the final answer." | Step-by-Step Request | It shows no working, so a wrong step cannot be found and only the last number can be checked. |

The Role and Example parts are never altered, so they appear only as wrong choices.

**Provenance:** The base prompt is the one in the chapter section "Assembling the Prompt". The values (50 g, 150 mm, 0.18 N·m, 20 g marker, 0.029 N·m) are the chapter's illustrative values and come from Chapter 1 and this chapter's worked examples. The sim labels them "illustrative".

**Rules:** Each altered prompt has exactly one answer, as in the Part column. A choice is correct when it equals that column. The score counts correct first commits only. There is no partial credit.

**Learner Activity:**

1. The learner reads the base prompt, then sees altered prompt 1 with the changed line highlighted as "changed".
2. The learner chooses one of the ten part names for the changed line and presses Commit.
3. The sim reveals whether the choice is correct and shows the "what the assistant must guess" sentence.
4. This repeats for prompts 2 to 8. A summary shows the count correct, and each missed item with its correct part name and feedback sentence.

**Feedback:** Eight altered prompts, fixed order, one attempt each. Correct: "Correct: <part>. <What the assistant must guess>". Incorrect: "Not quite: this is <part>. <What the assistant must guess>". A running count "Correct: n of 8" is shown. The summary says "Mastery reached" when the count is 7 or more, and otherwise lists the ten parts again with "Review these and try again". Trying again restarts at prompt 1.

**Starting State:** The base prompt with its eleven lines, and a button to begin with altered prompt 1.

**Chapter Anchors:** The prompt has ten parts (eleven lines, because requirement and constraint are two lines of one part). The base prompt text, the 20 g marker example (0.029 N·m), and the 73.6 N·m versus 0.074 N·m unit mistake match the chapter.
```

## Related Resources

- [Chapter 3: Framing Engineering Problems and Writing Prompts](../../chapters/03-framing-problems-prompts/index.md)
