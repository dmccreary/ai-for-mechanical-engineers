---
title: "Safeguard Adequacy Judge"
description: "The learner will assess whether the safeguards present in each of eight set-ups for an AI-commanded arm are adequate, and name the missing safeguard in each inadequate set-up, with at least 7 of 8 correct on the first attempt."
status: scaffold
library: html
bloom_level: Evaluate
---

# Safeguard Adequacy Judge



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 16: Robot Arms and Safe AI Control](../../chapters/16-robot-arms-safe-ai/index.md).

```text
Type: diagram
**sim-id:** safeguard-adequacy-judge<br/>
**Library:** html<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>
**Learning Objective:** The learner will assess whether the safeguards present in each of eight set-ups for an AI-commanded arm are adequate, and name the missing safeguard in each inadequate set-up, with at least 7 of 8 correct on the first attempt.

**Prerequisites:** AI agent, safety-critical decision, human in the loop, emergency stop, AI command validation, servo power supply, the supply label check, and the five safeguards (all defined in the sections above this block).

**Evidence of Mastery:** For each of eight set-ups the learner commits a verdict, "Adequate" or "Not adequate", and for a Not adequate verdict also names the one missing safeguard from the five. A set-up is answered correctly when the verdict matches the table and, for Not adequate, the named safeguard matches. Mastery is 7 of 8 correct on the first attempt. Reading the safeguard definitions is exploration, not evidence.

**Misconceptions:** (1) A passed check is a safeguard even if nobody read its output. (2) The AI's statement that a plan is safe counts as a check. (3) A software stop button is as good as a hardware stop. (4) A plug that fits means the supply matches. (5) A check that the AI can edit is still a check.

**Instructional Rationale:** An Evaluate-level objective asks the learner to judge against criteria and defend a verdict. Each set-up differs from the adequate one in exactly one place, so the learner must test every safeguard against the four criteria (works when the AI is wrong, tested, has a person or physical part behind it, covers what another misses) and find which one fails.

**Content:**

The five safeguards, in fixed order, each with the rule that decides whether it is present:

| # | Safeguard | Present only if |
|---|---|---|
| 1 | Code checks | A program the AI cannot change checks every command for joint limits, torque, step size and speed before it runs |
| 2 | Plan read by a person | A person read the dry-run printout of every step before approving |
| 3 | Hardware stop tested | The stop that cuts servo power was operated and its effect observed before any motion |
| 4 | Supply label checked | The label on the supply, the board and the servos agree, and the supply belongs to that arm |
| 5 | Person at the stop | A person with a hand within reach of the hardware stop is present during all motion |

A set-up is Adequate only when all five are present. Eight set-ups in fixed order:

| # | Set-up | Verdict | Missing safeguard | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | Pico-and-servo arm. The validator passed an AI plan. Two students read the dry-run aloud and approved. The 5 V label matches the SV-9 servos. The stop switch was operated with a meter showing 0 V. One student keeps a hand on the switch during motion. | Adequate | none | All five safeguards are present and each was done, not assumed. |
| 2 | Pico-and-servo arm. The assistant wrote "all moves are within safe limits", so the team did not run the validator. Everything else was done. | Not adequate | 1 Code checks | The assistant's sentence comes from the system that may be wrong, and it is not a check that runs outside the AI. |
| 3 | Pico-and-servo arm. The validator passed. The dry-run was printed, but nobody read it before pressing approve ("it passed"). Everything else was done. | Not adequate | 2 Plan read by a person | An unread printout is not a human check, and the approval was a reflex. |
| 4 | Pico-and-servo arm. The validator passed and the plan was read. The stop switch is wired but nobody operated it, and the team relies on the software stop button. Everything else was done. | Not adequate | 3 Hardware stop tested | A software stop freezes with the program, and an untested switch is only a hope. |
| 5 | Pico-and-servo arm. The team used a 12 V adapter from the drawer because its plug fits the socket. Everything else was done. | Not adequate | 4 Supply label checked | A plug that fits proves nothing about voltage, and 12 V is above the SV-9's 7.2 V absolute maximum. |
| 6 | Pico-and-servo arm. All checks were done, but the only student at the bench left to answer a question while the arm was moving. | Not adequate | 5 Person at the stop | During motion nobody could reach the stop. |
| 7 | Hiwonder arm demonstration run by the instructor. The arm is named on the sign-up, both labels read 12 V from that kit's adapter, the stop was checked, the lab's own limit checks ran on the plan, the team read the dry-run, and the instructor's hand is at the stop. | Adequate | none | All five are present for the named arm. |
| 8 | Pico-and-servo arm. A validator failed an AI plan, so the team told the assistant to "fix the validator so the plan passes", and it rewrote the checks. Everything else was done. | Not adequate | 1 Code checks | A check the AI can edit is not independent, so the enforcement no longer lives outside the agent. |

**Provenance:** The five safeguards and their order come from this chapter's Layers of Safety, Emergency Stop, Servo Power Supply, Human in the Loop and AI Command Validation sections. The SV-9 values (4.8 V to 6.0 V operating, 7.2 V absolute maximum) come from Chapter 5's illustrative data sheet. The Hiwonder voltage comes from the robot arm book's Hiwonder appendix. The set-ups are written for this sim and labeled "illustrative" on screen.

**Rules:** A set-up is Adequate if and only if all five safeguards are present. Each Not adequate set-up is missing exactly one safeguard. The verdict and the named safeguard must both be correct for the item to count. A safeguard counts as present only under the rule in its "Present only if" cell.

**Learner Activity:**

1. The learner reads set-up 1, with the five safeguards listed and the statements about each shown.
2. The learner chooses Adequate or Not adequate. If Not adequate, the learner also chooses the missing safeguard from the five and presses Check.
3. The sim shows whether the verdict and the safeguard are right, and the Why sentence, and marks the safeguard on the list.
4. The learner presses Next and repeats for set-ups 2 to 8.
5. After set-up 8, the sim lists the missed set-ups with their Why sentences. The learner should notice that every missing safeguard was "present" in a weaker form: claimed, installed, or unread.

**Feedback:** Eight set-ups, fixed order, two attempts each. Correct: "Correct: <verdict>, <safeguard or none>. <Why>". Incorrect on the first attempt: "Not quite. Hint: for each safeguard, ask whether it was done and checked, not just installed." The hint says whether the verdict or the safeguard is wrong without naming the answer. After the second wrong attempt the answer and the Why sentence are shown, and the set-up counts as missed. The score counts first-attempt correct set-ups only, shown as "Correct: n of 8". The summary says "Mastery reached" when the score is 7 or more, and otherwise says "Re-read the Layers of Safety section and try again".

**Starting State:** Set-up 1 with the five safeguards listed and no verdict chosen, and the question "Is it safe to let this arm move?"

**Chapter Anchors:** The chapter states the five safeguards (code checks, a plan read by a person, a hardware stop that was tested, a supply label that was checked, a person at the stop), that an AI's statement of safety is not a layer, the four judging questions, the SV-9's 7.2 V absolute maximum, and that a plug that fits proves nothing about voltage.
```

## Related Resources

- [Chapter 16: Robot Arms and Safe AI Control](../../chapters/16-robot-arms-safe-ai/index.md)
