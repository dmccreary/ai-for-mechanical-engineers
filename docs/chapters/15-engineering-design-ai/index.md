---
title: "Engineering Design with AI"
description: "How to take a design from a need statement to a tested printed part: write measurable requirements, widen ideas with an assistant without letting it choose, defend a weighted decision matrix with a sensitivity check, select materials from checked data sheets, and verify what an assistant cannot know about geometry."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 18:23:46"
version: 1.11
---

# Engineering Design with AI

## Summary

This chapter follows the engineering design process from a need statement to a tested prototype. Students use AI for brainstorming without fixating on its ideas, compare options in a weighted decision matrix, select materials, consider manufacturability, and learn what AI cannot do with CAD geometry and 3D printing.

## Concepts Covered

This chapter covers the following 24 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Engineering Design Process | 52 |
| Need Statement | 32 |
| Manufacturing Process | 14 |
| Measurable Requirement | 14 |
| AI-Assisted Brainstorming | 17 |
| Material Property | 3 |
| Design for Manufacturability | 1 |
| Dimensional Tolerance | 1 |
| Idea Fixation | 1 |
| Concept Sketching | 15 |
| Trade Study | 5 |
| Decision Matrix | 2 |
| Computer-Aided Design | 4 |
| Prototype | 10 |
| Weight Sensitivity Check | 1 |
| Parametric Model | 1 |
| AI Geometry Limits | 1 |
| 3D Printing | 1 |
| Design Verification Test | 6 |
| Failure Mode Analysis | 2 |
| Design Iteration | 4 |
| Design Review | 1 |
| Materials Selection | 2 |
| Bill of Materials | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Engineering, Units, and Estimation](../01-engineering-units-estimation/index.md)
- [Chapter 2: How AI Assistants Work and Where They Fail](../02-how-ai-assistants-work/index.md)
- [Chapter 3: Framing Engineering Problems and Writing Prompts](../03-framing-problems-prompts/index.md)
- [Chapter 4: Context, Privacy, and Prompt Iteration](../04-context-privacy-iteration/index.md)
- [Chapter 5: Verifying AI Output](../05-verifying-ai-output/index.md)
- [Chapter 7: Python Fundamentals with Thonny](../07-python-fundamentals/index.md)
- [Chapter 9: Mechanics Models Checked with AI](../09-mechanics-models-ai/index.md)
- [Chapter 13: Measurement, Uncertainty, and Calibration](../13-measurement-uncertainty/index.md)

---

!!! mascot-welcome "From One Sentence to a Part You Can Hold"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Design is where an assistant is most tempting and most risky, because it will happily hand you a finished-looking answer to a question you never asked. In this chapter you will take a sensor-pod mount from one sentence to a tested printed part, using an assistant to widen your options while your own numbers make the choices. Trust, then measure!

A design problem starts the same way a calculation problem does, as a vague sentence. "Make the pod easy to swap" is not yet a design task. It does not say how fast, how stable, how heavy, or made from what. [Chapter 3](../03-framing-problems-prompts/index.md) taught you to turn a vague task into a framed problem. This chapter carries that frame through the rest of a design: ideas, a choice, a material, a model, a printed prototype, a test, and a revision.

One example runs through the whole chapter. The sensor pod from Chapter 3 is a 50 g module on the end of the two-link servo arm, 150 mm from the shoulder axis. The team wants a printed mount that lets them swap the pod for another one. Every number about the mount is illustrative and labeled that way. Every material number is typical, which means it is a rough, commonly quoted value that you must confirm on the data sheet of the actual spool before you rely on it.

## Engineering Design Process

The **engineering design process** is a repeating sequence of steps that turns a need into a tested design. The steps are: state the need, write measurable requirements, generate ideas, choose among them, pick a material and process, model the part, build a prototype, test it, and revise. The word *repeating* is the important one. A test result sends you back to an earlier step, so the process is a loop and not a straight line. The 3D Printing Course explains [why engineers need a process](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#why-engineers-need-a-process) and draws [the iteration cycle](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#the-iteration-cycle), and it has an [Iteration Cycle Simulator](https://dmccreary.github.io/3d-printing-course/sims/iteration-cycle-simulator/) you can run. This chapter adds the part that is ours: where an assistant helps in each step, and where it must not decide.

The table follows the pod mount through the stages. The last two columns say what an assistant can do and what stays with you.

| Stage | Pod-mount output | An assistant can | Only you can |
|---|---|---|---|
| 1. Need | One sentence about what the team needs | Critique your wording | Say what the team really needs |
| 2. Requirements | Six measurable requirements with tests | Draft a first list | Choose the numbers and defend them |
| 3. Ideas | Eight ways to attach the pod | Widen the list | Add ideas it missed |
| 4. Choice | Three concepts, one winner | Draft criteria and a table | Set weights, score, decide |
| 5. Material and process | PETG, printed on the lab printer | List candidates | Confirm values on a data sheet |
| 6. Model | A CAD model with named dimensions | Draft a dimension table | Check every dimension |
| 7. Prototype | A short test strip, then the full mount | Suggest what to test | Print it and handle it |
| 8. Test | Ten timed swaps, ten position checks | Draft a test plan | Run the test and read the data |
| 9. Revise and review | Version 2, a review record | Draft review questions | Approve or reject |

Notice that the right-hand column never says "AI decides." Every activity in a design falls into one of four roles, and the role tells you how much to trust the output.

- **AI drafts:** the assistant produces text you will screen, such as a list of ideas. Its output is a claim.
- **You decide:** a choice that depends on what the team values. No data can settle it, so it is yours.
- **Measure it:** a fact about the real part, such as its mass. Only an instrument can answer.
- **Check a data sheet:** a property value that the filament maker published. Look it up in the maker's document and do not ask for it from memory.

**Worked example.** Where does the loop go back to? A failed test does not always mean "fix the CAD." Three outcomes for the pod mount show the difference.

**Outcome 1: the position shifts too much.** The requirement says at most 1.0 mm and a trial shows 1.3 mm. The requirement is sound and the test was fair, so the error is in the model or the print. Go back to stage 6 and change a dimension.

**Outcome 2: the mount passes, but teammates cannot reach the thumb latch with the arm cover on.** Nothing in the requirements mentioned the cover. The list was incomplete, so go back to stage 2 and add a requirement, then check the old design against it.

**Outcome 3: the team decides to keep one pod fixed to the arm for the whole project.** Nobody needs a swap any more. The need itself has changed, so go back to stage 1, and you may stop designing the mount.

The rule is to return to the earliest stage that could be wrong, using the evidence from the test.

!!! mascot-thinking "A Loop Needs an Exit"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A loop with no stopping rule never ends, and a loop that stops by feeling ends too early. Write down before you start what "done" means: which requirements, tested how, passing by how much.

#### Diagram: Design Stage Role Sorter

<details markdown="1">
<summary>Design Stage Role Sorter</summary>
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
</details>

## Need Statement

A **need statement** is one or two sentences that say who needs what result and why, without naming a solution. It sits above the requirements. The need says what the design is for. The requirements, which come next, say how well it must do that job. The 3D Printing Course teaches [defining the problem](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-1-define-the-problem) in its first design step, and this section adds three tests you can apply to a draft.

- **Does it avoid naming a solution?** "A snap-fit clip" is a solution. "A way to swap the pod" is a need.
- **Could two very different designs satisfy it?** If only one design could, you have hidden a solution inside the need.
- **Could someone later write a test for it?** The need does not hold the numbers, but it must point at something measurable. "Better" points at nothing.

Why does this matter more with an assistant? An assistant answers the question you typed. If you type "design a snap-fit clip for the pod," it will design a snap-fit clip, and a good one, and the dovetail slide that would have worked better never appears. The need statement controls how wide the search is.

**Worked example.** The first draft from a teammate reads: "Design a 3D-printed snap-fit clip to hold the sensor pod."

**Step 1: Apply the three tests.** The draft names a solution (snap-fit clip) and a process (3D-printed), so it fails the first test. Only clips can satisfy it, so it fails the second. A test for "holds the pod" exists, so it passes the third.

**Step 2: Find the need under the solution.** Ask what the clip is for. The team swaps pods between lab sessions, and a pod that sits a little differently each time ruins the pod's calibration.

**Step 3: Write the need.** "The arm team needs to swap the sensor pod between sessions without disturbing the pod's calibrated position."

**Step 4: Re-test it.** It names no solution. A clip, a slide, a screw plate, or even a fixed second arm could satisfy it. Every key word ("swap," "disturbing," "calibrated position") can become a measurable requirement.

An assistant is useful at one point in this process, as a critic. Paste your draft and ask, "Which words in this need statement name a solution or cannot be tested?" Then check its answer against the three tests yourself, because it may flag good words or miss a hidden solution.

!!! mascot-thinking "A Need Is a Question, a Design Is an Answer"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    If you write the answer into the question, you will never learn whether a better answer existed. Keep the need wide enough that you could be surprised by the design.

#### Diagram: Need Statement Sorter

<details markdown="1">
<summary>Need Statement Sorter</summary>
Type: microsim
**sim-id:** need-statement-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish nine draft statements into Need statement, Solution in disguise, and Too vague to test, with at least 8 of 9 correct on the first attempt.

**Prerequisites:** need statement and its three tests (all defined in the section "Need Statement" above).

**Evidence of Mastery:** The learner assigns each of the nine statements to one of three bins. An assignment is correct when it matches the Correct bin column in Content. Mastery is 8 of 9 correct on the first attempt. Reading the reasons afterward is not evidence.

**Misconceptions:** (1) A statement that mentions a part or a process can still be a need. (2) A statement with no solution in it is automatically ready to design from. (3) A longer statement is more complete.

**Instructional Rationale:** Distinguishing the three kinds requires applying the chapter's three tests to similar-sounding sentences. A sorter with reasons shows which test each statement fails.

**Content:**

The three bins are Need statement (names no solution and can lead to a test), Solution in disguise (names a design or a part), and Too vague to test (names no solution but points at nothing measurable). The nine statements appear in this fixed order:

| # | Statement | Correct bin | Why (shown as feedback) |
|---|---|---|---|
| 1 | Design a 3D-printed snap-fit clip for the sensor pod. | Solution in disguise | It names a solution and a process, so only clips can satisfy it |
| 2 | The arm team needs to swap the sensor pod between sessions without disturbing its calibrated position. | Need statement | It names who, what result, and why, and many designs could satisfy it |
| 3 | Make the arm better. | Too vague to test | Nothing in it can become a test, because "better" has no measure |
| 4 | We need a magnet that holds the pod to the arm. | Solution in disguise | A magnet is a design choice, and it rules out every other way of holding |
| 5 | The team needs to know when the shoulder servo is getting too hot before it fails. | Need statement | It states a result and a reason, and sensors or a rule of thumb could both satisfy it |
| 6 | Add a temperature sensor and a fan to the shoulder servo. | Solution in disguise | It prescribes parts and skips the result the team actually wants |
| 7 | The arm should feel professional. | Too vague to test | No measurement is implied, and two people would disagree about what it means |
| 8 | A student needs to read the arm's joint angle without opening the shoulder housing. | Need statement | It gives who, what result, and a limit, and encoders, cameras, or marks could all work |
| 9 | The arm needs to be more robust. | Too vague to test | "Robust" could mean drop-proof, long-lived, or tolerant of bad wiring, and each needs a different test |

**Provenance:** The statements are written for this chapter. All are illustrative.

**Rules:** Each statement belongs to exactly one bin. The score counts correct first assignments out of 9.

**Learner Activity:**

1. The learner reads statement 1 and assigns it to a bin.
2. The sim shows correct or incorrect and the Why text, then moves to the next statement.
3. After statement 9, the sim shows the score and, for each wrong answer, the test (names no solution, many designs could satisfy it, points at something measurable) that the statement fails or passes. The learner should notice that sentences with a part name are not all solutions, and sentences with no part name are not all needs.

**Feedback:** One attempt per statement, fixed order. Correct: "Correct: <bin>. <Why>." Incorrect: "Not quite: this is <correct bin>. <Why>." The score "n of 9 correct on the first attempt" appears at the end. Mastery is 8 or more.

**Starting State:** Statement 1 is shown with the three bins and the question "Which kind of statement is this?"

**Chapter Anchors:** The three tests: names no solution, could two very different designs satisfy it, could someone write a test for it. The example need is "The arm team needs to swap the sensor pod between sessions without disturbing its calibrated position."
</details>

## Measurable Requirement

A **measurable requirement** is a requirement written with a quantity, a limit, a condition, and a test method, so that an instrument or a stopwatch can say pass or fail. Chapter 3 introduced requirements, so the new skill here is deriving them from a need and using an assistant to draft them without letting it pick the numbers. The 3D Printing Course shows a well-formed [design specification table](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-4-design-specifications).

A good draft from an assistant is a starting list of quantities to think about. Its numbers are guesses with no reason behind them, because it does not know your servo, your printer, or your deadline. Audit each draft line with two questions. Can I write the test? Can I say where the number came from?

**Worked example.** The assistant is given the need statement and replies with five requirements. The team audits each one.

| Assistant's draft line | Audit | Verdict |
|---|---|---|
| "The mount should be lightweight." | No quantity or test | Rewrite with a number |
| "The mount must withstand a 10 kg pull." | The pod is 50 g, so 10 kg has no source | Drop, or justify a load first |
| "The pod can be swapped in under 30 s." | Testable with a stopwatch, and the team accepts the number | Keep |
| "The mount should last 10 years." | Cannot be tested in one term | Replace with a shorter test |
| "The mount must hold the pod securely." | "Securely" has no measure | Rewrite as a position shift |

After the audit, the team's list is the one the rest of the chapter uses. Every number is a team choice, labeled illustrative.

| ID | Requirement | Test method |
|---|---|---|
| R1 | The printed parts plus screws have a combined mass of at most 8 g | Weigh them on a kitchen scale |
| R2 | The pod is swapped in at most 30 s | Time 10 swaps and use the longest |
| R3 | After each of 10 arm cycles (rest to held pose and back), the pod's position shifts by at most 1.0 mm | Measure against a fixed mark with calipers |
| R4 | Material for the mount costs at most 3 US dollars | Add up spool cost for the grams used and the screws |
| R5 | The mount still meets R3 after 1 hour at 50 °C | Hold it in a filament dryer or oven set to 50 °C, checked with a thermometer, then repeat the R3 test |
| R6 | The full mount prints in at most 60 min on the lab printer | Read the slicer's time estimate, then time the real print |

**Step 1: Source the mass limit.** Each gram at the pod position adds \( 0.001 \times 9.81 \times 0.150 = 0.00147 \) N·m to the shoulder, and Chapter 3 showed that the torque margin is thin (the pod alone takes 0.0736 N·m of a 0.09 N·m limit). R1 caps the mount at 8 g, or about 0.0118 N·m. This number is the team's choice and it can be challenged.

**Step 2: Check that each line can fail.** R1 fails if the mount weighs 9 g. R3 fails if one trial shows 1.2 mm. A requirement no design could fail tests nothing.

## AI-Assisted Brainstorming

**AI-assisted brainstorming** is using an assistant to produce a long, varied list of design ideas that you then sort, extend, and screen. The assistant is good at breadth because it has seen many designs described in text. It is weak at depth. It does not know your printer, and it does not know which ideas are practical in your lab.

The 3D Printing Course covers [ideation and sketching](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-3-ideation-and-sketching) and offers an [Ideation Sketch Canvas](https://dmccreary.github.io/3d-printing-course/sims/ideation-sketch-canvas/). The rule for the assistant is to use it to *widen the list*, never to pick from it. Picking depends on your requirements, and the picking tools come later in this chapter.

**Worked example.** The team pastes the need statement and R1 through R6, names the board and printer, and asks for eight different ways to attach and release the pod. The reply below was written for this book.

1. Snap-fit clip with two flexing arms.
2. Dovetail slide, with the pod sliding along a rail.
3. Two-screw plate.
4. Magnetic pad.
5. Hook-and-loop strap.
6. Spring-loaded clamp.
7. Bayonet twist-lock.
8. Friction-fit pocket.

**Step 1: Group by how each idea holds the pod.** Ideas 1 and 8 hold by friction or flex. Idea 2 holds by sliding geometry, 3 by fasteners, 4 by magnets, 5 by a strap, 6 by a spring, and 7 by a twist. Eight ideas contain only about six *principles*, and the list looks wider than it is.

**Step 2: Ask what the list never tries.** Everything on it attaches the pod to the arm tip. A different prompt, "give three ideas that do not attach the pod to the arm tip at all," might return a base-mounted pod with a cable, or a pod-and-link pair that swaps as one unit. Those ideas also meet the need statement.

**Step 3: Treat each idea as a claim.** The assistant said nothing about whether a magnet interferes with the pod's electronics, or whether a bayonet prints without supports. Both are open questions to settle in the next step, not facts.

### Idea Fixation

**Idea fixation** is the habit of staying with the first idea you saw, and developing it instead of searching further. A list from an assistant causes it easily, because the first item on a list looks like the leading candidate. The team in the example would drift toward idea 1, the snap-fit clip, unless it sorts the list into principles first and keeps asking what is missing.

## Concept Sketching

**Concept sketching** is drawing a quick, rough picture of each promising idea, with a few key dimensions and labels, to compare ideas before any CAD work. A sketch is for thinking. It does not have to be neat, and the aim is to find what you do not yet know. The 3D Printing Course's section on [ideation and sketching](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-3-ideation-and-sketching) covers the same ground.

An assistant cannot sketch for you in any useful sense. It can describe an idea in words or draw one in text, but a drawing you make forces you to decide where the pod sits, where the screws go, and how a part would come off the printer. You can use the assistant afterward to ask, "What might this sketch be missing?" Then check its list against the sketch.

**Worked example.** The team sketches the three ideas that look most different from each other, one page each, and finishes every sketch with a box titled "What I do not know yet."

| Concept | Key dimensions on the sketch | What I do not know yet |
|---|---|---|
| A: snap-fit clip | Pod width 25 mm, two arms about 12 mm long | How far the arms must flex, and whether printed arms survive many swaps |
| B: dovetail slide | Rail length 24 mm, clearance 0.30 mm | Whether a printed slide wobbles at the pod's weight |
| C: two-screw plate | Two M3 holes about 20 mm apart | How long two screws take to undo, and whether the plate is too heavy |

The pod width and the other sizes here are illustrative, and the team measures the real pod with calipers before modeling anything. The "do not know" boxes are the real output. Each one names a question that a later test must answer.

## Trade Study

A **trade study** is a written comparison of design alternatives against the same requirements, using data where it exists, that ends in a recorded decision and the reasons for it. "Trade" is the right word, because every concept gives up something to gain something else. The 3D Printing Course's [concept selection](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-5-concept-selection) step describes the same idea at a lighter level.

A trade study has five steps:

1. List the alternatives, including the ones you doubt.
2. Screen them against pass-or-fail gates taken from the requirements, and record the reason for every drop.
3. Score the survivors in a decision matrix.
4. Run a weight sensitivity check on the result.
5. Record the decision, the reasons, and what would change it.

The assistant can draft the list and the gate table. It must not make the drop decisions without your reasons, because a dropped idea is a decision about your project.

**Worked example.** The team screens its eight ideas against three gates: likely to meet R1 (mass), likely to meet R2 (swap time), and buildable from the lab's printer and stock without buying parts. The third gate is a constraint in the sense of Chapter 3, a limit on the team's choices. The judgments come from the sketches and are guesses to be tested, so each drop has a reason that can be revisited.

| # | Idea | Gate result | Reason |
|---|---|---|---|
| 1 | Snap-fit clip | Keep | Passes all three gates on the sketch |
| 2 | Dovetail slide | Keep | Passes all three gates on the sketch |
| 3 | Two-screw plate | Keep | Two screws are slow but should fit in 30 s |
| 4 | Magnetic pad | Drop for now | Needs magnets the lab does not stock, and an interference check on the pod |
| 5 | Hook-and-loop strap | Drop | The strap stretches, so R3 looks likely to fail |
| 6 | Spring clamp | Drop for now | Needs a spring the lab does not stock |
| 7 | Bayonet twist-lock | Drop | Internal overhangs and tight tuning would likely break R6 and take too long this term |
| 8 | Friction-fit pocket | Merge into 1 | Holds by the same flex-and-friction principle as the clip |

Three concepts survive. "Drop for now" means the idea can return if the project changes, for example if the lab buys magnets. A written reason lets a teammate disagree with a specific gate and not with a feeling.

## Decision Matrix

A **decision matrix** is a table with the concepts as columns, the criteria as rows, a weight on each criterion and a score for each concept on each criterion. The weighted total for a concept is the sum of weight times score over all criteria. The 3D Printing Course has a [Decision Matrix](https://dmccreary.github.io/3d-printing-course/sims/concept-selection-matrix/) MicroSim you can try.

A matrix turns a hard judgment into many small ones, and it makes each one visible. Its weak point is that the weights are opinions. A weight is *defended* when you can say which requirement it comes from. The team uses a 1 to 5 scale for both weights and scores, with 5 meaning critical or excellent.

| Criterion | Weight | Why this weight |
|---|---|---|
| Holds position | 5 | R3 is the core of the need, and failing it makes the mount useless |
| Swap speed | 4 | R2 is a requirement, but a slow swap is annoying and not fatal |
| Low mass | 3 | R1 is a hard limit, but all three concepts should pass it comfortably |
| Easy to print | 3 | R6 caps print time, and overhangs and fiddly features raise it |
| Low cost | 2 | R4 is easy to meet with any concept |

| Criterion | Weight | A snap-fit clip | B dovetail slide | C two-screw plate |
|---|---|---|---|---|
| Holds position | 5 | 2 | 4 | 5 |
| Swap speed | 4 | 5 | 4 | 1 |
| Low mass | 3 | 5 | 4 | 3 |
| Easy to print | 3 | 3 | 3 | 5 |
| Low cost | 2 | 4 | 4 | 3 |
| **Weighted total** | | **62** | **65** | **59** |

The scores are the team's illustrative judgments from the sketches. A total for A is \( 5\times2 + 4\times5 + 3\times5 + 3\times3 + 2\times4 = 10 + 20 + 15 + 9 + 8 = 62 \). Doing one total by hand shows you how the rest work. Doing all of them by hand invites arithmetic slips, and a short script is a better check.

The script below stores the weights and scores in lists. The function `totals` multiplies each weight by the matching score and adds the products for each concept. The function `leaders` returns every concept that has the highest total, so a tie shows up as a tie. The loop at the end changes one weight at a time and reports any change in the winner, and the next section explains why.

```python
# Weighted decision matrix with a one-at-a-time weight sensitivity check.
criteria = ["Holds position", "Swap speed", "Low mass",
            "Easy to print", "Low cost"]
weights = [5, 4, 3, 3, 2]            # 1 (minor) to 5 (critical)
scores = {                           # 1 (poor) to 5 (excellent)
    "A snap-fit clip":   [2, 5, 5, 3, 4],
    "B dovetail slide":  [4, 4, 4, 3, 4],
    "C two-screw plate": [5, 1, 3, 5, 3],
}

def totals(w):
    return {name: sum(wi * si for wi, si in zip(w, s))
            for name, s in scores.items()}

def leaders(w):
    t = totals(w)
    best = max(t.values())
    return sorted(name for name, total in t.items() if total == best)

base = leaders(weights)
print("Totals:", totals(weights))
print("Winner:", base)

for i, crit in enumerate(criteria):
    for new in range(1, 6):
        if new == weights[i]:
            continue
        w = weights.copy()
        w[i] = new
        if leaders(w) != base:
            print(f"{crit}: {weights[i]} -> {new} gives {leaders(w)}")
```

Running it prints:

```text
Totals: {'A snap-fit clip': 62, 'B dovetail slide': 65, 'C two-screw plate': 59}
Winner: ['B dovetail slide']
Holds position: 5 -> 1 gives ['A snap-fit clip']
Holds position: 5 -> 2 gives ['A snap-fit clip']
Holds position: 5 -> 3 gives ['A snap-fit clip']
Swap speed: 4 -> 1 gives ['C two-screw plate']
Swap speed: 4 -> 2 gives ['B dovetail slide', 'C two-screw plate']
```

The totals match the table, so the table and the script agree. If an assistant writes this script for you, run it and compare one total with your hand calculation before trusting anything else it prints.

!!! mascot-tip "Weights First, Scores Second"
    ![Gage giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Write the weights and the reason for each one before you fill in any scores, and do not look at the totals while you score. If you set weights after seeing the totals, you will tune them until your favorite wins.

## Weight Sensitivity Check

A **weight sensitivity check** changes the weights one at a time, within a range you can defend, and records whether the winner changes. If the winner survives, the decision rests on the data and not on one opinion. If a small change flips the winner, the matrix cannot separate the concepts, and you need a test or a better criterion.

The printed output above is the check for the pod mount. Reading it:

- **Changing any weight by one point, up or down, never changes the winner.** The loop would have printed a line for any such change.
- **Cutting "Holds position" from 5 to 3 or lower gives A the win.** The totals at 3 are A 58 and B 57. But "Holds position" is R3, the core requirement, and a weight of 3 cannot be defended.
- **Cutting "Swap speed" from 4 to 2 ties B with C at 57, and from 4 to 1 gives C the win.** A swap-speed weight that low would mean the team does not care about its own need statement.

The team records: "B wins. It would lose only if the team ranked holding position below speed, which R3 and the need contradict." That is a defended decision. A winner that flips under a one-point change would be a signal to prototype two concepts and test them.

#### Diagram: Decision Matrix Weight Explorer

<details markdown="1">
<summary>Decision Matrix Weight Explorer</summary>
Type: microsim
**sim-id:** decision-matrix-weight-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether the pod-mount matrix's winner is robust by predicting the base winner, predicting the effect of one-point and two-point weight changes, and choosing the statement that best defends the decision, with all 4 answers correct on the first commit.

**Prerequisites:** decision matrix, weight, score, weighted total, weight sensitivity check, defended weight (all defined in the sections "Decision Matrix" and "Weight Sensitivity Check" above).

**Evidence of Mastery:** The learner commits four answers before exploration unlocks, and each answer is correct when it matches the Correct answer in Content. Mastery is 4 of 4 correct on the first commit. Moving the weight controls afterward is exploration and is not evidence.

**Misconceptions:** (1) The highest total is the best design whatever the weights. (2) A matrix result is either solid or worthless. (3) A winner that changes under a large weight change is a fragile winner, even when that weight cannot be defended.

**Instructional Rationale:** Judging a decision needs the learner to predict what would change it and then compare the prediction with the computed result. Locking the predictions before the controls unlock stops the learner from simply reading the answer off the table.

**Content:**

Concepts: A snap-fit clip, B dovetail slide, C two-screw plate. Criteria, weights and scores (all illustrative, from the chapter):

| Criterion | Base weight | A | B | C |
|---|---|---|---|---|
| Holds position | 5 | 2 | 4 | 5 |
| Swap speed | 4 | 5 | 4 | 1 |
| Low mass | 3 | 5 | 4 | 3 |
| Easy to print | 3 | 3 | 3 | 5 |
| Low cost | 2 | 4 | 4 | 3 |

Base weighted totals: A 62, B 65, C 59. Scores are fixed. The learner changes only the five weights.

Each weight can be changed:

| Quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Weight of each criterion | 1 | 5 | 1 | base weight in the table | points |

The four questions, in this order:

| # | Question | Correct answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | Which concept has the highest weighted total with the base weights? | B dovetail slide | B totals 65, A 62, C 59 |
| 2 | If any one weight is raised or lowered by one point, can the winner change? | No | Every one-point change leaves B ahead, though by as little as 1 point when Holds position drops to 4 (B 61, A 60) |
| 3 | If Holds position is cut from 5 to 3, does the winner change? | Yes, to A | At weight 3 the totals are A 58, B 57, C 49 |
| 4 | Which statement best defends the decision? | B wins under every defensible set of weights; it loses only if Holds position falls to 3 or lower, which R3 contradicts | See Feedback |

Question 4 options:

| Option | Statement | Correct |
|---|---|---|
| a | B wins under every defensible set of weights. It loses only if Holds position falls to 3 or lower, which contradicts R3. | Yes |
| b | B wins, so the decision is final and needs no further record. | No |
| c | The result is unreliable because some weights can flip the winner. | No |

**Provenance:** All weights, scores and totals come from the chapter's section "Decision Matrix". The sensitivity results come from the script output in that section.

**Rules:** Total for concept X is the sum over the five criteria of weight times score. The winner is the concept with the highest total. If two or more concepts share the highest total, the sim reports a tie and names them. A weight change is flagged "changes the winner" when the set of leaders differs from the base set, which is B alone. Reference results for a single-weight change: Holds position at 4 gives A 60, B 61, C 54; Holds position at 3 gives A 58, B 57, C 49; Swap speed at 2 gives A 52, B 57, C 57, a tie between B and C; Swap speed at 1 gives A 47, B 53, C 56, so C wins.

**Learner Activity:**

1. The learner sees the matrix with the totals hidden and commits answers to questions 1 to 3 one at a time.
2. The learner chooses an option for question 4 and commits.
3. The totals are revealed and the weight controls unlock. The learner changes any weight and sees the totals and the winner update at once.
4. The learner finds the smallest cut in Holds position that flips the winner, and the cut in Swap speed that ties B with C. The learner should notice that only large cuts to the two highest weights change the winner.

**Feedback:** Four answers, one attempt each, committed before the weights unlock. Correct: "Correct: <Why>." Incorrect: "Not quite: <Why>." For question 4, an incorrect choice shows: option b is wrong because a decision needs its reasons recorded, and option c is wrong because some weights flipping the winner is expected and the question is whether they can be defended. The reveal happens after the fourth commit. The score "n of 4 correct on the first commit" is shown.

**Starting State:** The matrix with base weights, totals hidden, and the question "Which concept wins?"

**Chapter Anchors:** Totals A 62, B 65, C 59. Weights 5, 4, 3, 3, 2. No one-point change flips the winner. Cutting Holds position from 5 to 3 gives A 58, B 57. Cutting Swap speed from 4 to 2 ties B and C at 57, and to 1 gives C.
</details>

## Material Property

A **material property** is a measured number that describes how a material behaves under a stated test and condition, such as density, stiffness, strength, or the temperature at which it softens. The condition matters. A strength measured on a molded test bar is not the strength of your printed part, because printing adds layers, and layers are weaker than solid plastic in some directions. The 3D Printing Course explains the [mechanical properties that matter](https://dmccreary.github.io/3d-printing-course/chapters/06-materials-science/#mechanical-properties-that-matter) and how to read [a material data sheet](https://dmccreary.github.io/3d-printing-course/chapters/06-materials-science/#reading-a-material-data-sheet), and it has a [Material Data Sheet Explorer](https://dmccreary.github.io/3d-printing-course/sims/material-data-sheet-explorer/).

The table gives rough values for the two filaments the team considers. **These are typical values, only for choosing candidates. Confirm each one on the data sheet of the actual spool before you rely on it.**

| Property | PLA (typical) | PETG (typical) | Why it matters here |
|---|---|---|---|
| Density | about 1.24 g/cm³ | about 1.27 g/cm³ | Sets the mass of the mount (R1) |
| Softening temperature (near the glass transition) | about 60 °C | about 80 °C | Sets the margin for R5 |

**Worked example.** An assistant recommends: "Use PLA. It is stiffer and easier to print, and it softens well above 50 °C." The team checks the claim against R5, which needs the mount to keep working after an hour at 50 °C.

**Step 1: Compute the margin.** The temperature margin is the softening temperature minus the use temperature. PLA gives about \( 60 - 50 = 10 \) °C, and PETG gives about \( 80 - 50 = 30 \) °C.

**Step 2: Apply the team's rule.** A loaded part can soften below its glass transition, so the team wants at least 20 °C of margin. This is the team's choice. PLA fails it and PETG passes, so "well above 50 °C" was too generous for PLA.

**Step 3: Check the mass effect.** With a CAD solid volume of 3.5 cm³, PLA gives \( 3.5 \times 1.24 = 4.34 \) g and PETG gives \( 3.5 \times 1.27 = 4.45 \) g. The difference is about 0.1 g, which is small next to R1, so mass does not decide this.

**Step 4: Mark what is still a claim.** The 60 °C and 80 °C figures are typical values. The decision is "PETG, pending the data sheet and the R5 test." The oven test measures what the table only suggests.

!!! mascot-warning "Same Name, Different Number"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Two data sheets can list different values for the same property because the makers used different test methods or different standards. Before you compare two numbers, compare the test-method column, and when the methods differ, treat the comparison as unsettled.

## Materials Selection

**Materials selection** is choosing a material by matching the requirements of the design to the properties of candidate materials, then confirming the choice with a data sheet and a test. The steps are the ones you just saw: turn a requirement into a property (R5 into softening temperature), shortlist candidates from typical values, check the real data sheet, and test the finished part. An assistant can list candidates and name which properties matter, and the 3D Printing Course notes that AI material recommenders work like [structured expert systems](https://dmccreary.github.io/3d-printing-course/chapters/15-ai-and-machine-learning/#ai-material-recommender). The property values themselves come from the data sheet, and the final answer comes from your test.

## Manufacturing Process

A **manufacturing process** is a method for turning a design into a physical part, such as FDM 3D printing, CNC machining, laser cutting, or injection molding. Each process has its own strengths, setup costs, and geometry rules. Choosing the process is part of the design, because it decides what shapes you can make, what each part costs, and how many parts make sense.

The main trade is setup cost against cost per part. Printing needs almost no setup and costs about the same for the first part as for the hundredth. Injection molding needs an expensive mold, but each part afterward is cheap.

**Worked example.** Suppose the lab wants to build many mounts, and the costs below are illustrative.

| Process | Setup (tooling) | Cost per part |
|---|---|---|
| FDM printing | 0 USD | 3.00 USD |
| Injection molding | 4,000 USD | 0.20 USD |

**Step 1: Write the total cost for \( n \) parts.** Printing costs \( 3.00\,n \). Molding costs \( 4000 + 0.20\,n \).

**Step 2: Find the break-even quantity.** Set the two equal and solve: \( 3.00\,n = 4000 + 0.20\,n \), so \( n = 4000 / (3.00 - 0.20) = 1428.6 \). Molding is cheaper only above about 1,429 parts.

**Step 3: Check one point.** At 50 parts, printing costs 150 USD and molding costs \( 4000 + 10 = 4010 \) USD. Printing wins by a wide margin, which matches the break-even result.

For a single mount or a class set, the process choice is easy. The calculation matters when someone proposes tooling for a small run. An assistant can list the cost structure of each process, but the tooling and per-part numbers it quotes are not from your supplier, so do the break-even arithmetic with quotes you have.

### Design for Manufacturability

**Design for manufacturability** is shaping a design to match the strengths and limits of the process that will make it, so the part is easy to make correctly. For FDM printing the rules include overhang angles, minimum wall thickness, part orientation, and hole allowances. The 3D Printing Course teaches them under [design for additive manufacturing](https://dmccreary.github.io/3d-printing-course/chapters/11-dfam-and-metrology/#what-is-dfam-and-why-does-it-matter) and has a [DfAM Rules Explorer](https://dmccreary.github.io/3d-printing-course/sims/dfam-rules-explorer/). An assistant can check a model against a rule list in words, but only your slicer preview and your first print show what actually happens.

### Dimensional Tolerance

A **dimensional tolerance** is the amount a dimension is allowed to vary from its nominal value, written with a plus-or-minus sign, such as \( 10.00 \pm 0.20 \) mm. Do not confuse it with the uncertainty from Chapter 13. Uncertainty says how well you know a measured value. Tolerance says how much variation the design can accept. Printed holes usually come out smaller than their CAD size, so designers add an allowance, and the 3D Printing Course gives [starting allowances and a worked fit check](https://dmccreary.github.io/3d-printing-course/chapters/11-dfam-and-metrology/#wall-thickness-rules-and-hole-tolerances). Your own printer's values come from printing a test part and measuring it, which is what the prototype section does.

### 3D Printing

**3D printing**, in this book, means fused deposition modeling (FDM): a heated nozzle melts plastic filament and lays it down in thin layers to build a part from a digital model. It gives cheap, fast parts with no tooling, which makes it the natural process for prototypes. Its limits are visible layer lines, weaker bonding between layers, and printed dimensions that drift from the CAD. The 3D Printing Course covers [slicing and toolpaths](https://dmccreary.github.io/3d-printing-course/chapters/07-slicing-and-toolpaths/) and the [workshop safety](https://dmccreary.github.io/3d-printing-course/chapters/09-safety-ethics-sustainability/#workshop-safety-the-foundation-of-every-session) habits for a hot nozzle and heated bed, and you should read the latter before your first print.

## Computer-Aided Design

**Computer-aided design** (CAD) is using software to build a precise digital model of a part from sketches, dimensions, and features such as extrusions and holes. A CAD model gives you things a sketch cannot: exact dimensions, a computed volume, a check that parts do not collide, and a file for the slicer. The 3D Printing Course teaches [CAD and modeling](https://dmccreary.github.io/3d-printing-course/chapters/04-cad-and-modeling/) and has a [Sketch Constraint States](https://dmccreary.github.io/3d-printing-course/sims/sketch-constraint-explorer/) MicroSim, so this book does not teach modeling. We cover what is specific to AI: it can draft part of the model, and every number it gives must be checked.

An assistant is best used for a dimension table or a parametric script you can read, and not for a finished solid you cannot inspect. The 3D Printing Course describes [AI-assisted CAD](https://dmccreary.github.io/3d-printing-course/chapters/04-cad-and-modeling/#ai-assisted-cad) and notes that its results need cleanup and verification.

**Worked example.** The team models version 1 of the dovetail mount as two printed parts, a base block and a cradle. The CAD tool reports a combined solid volume of 3.5 cm³. The team tests that number before using it to estimate mass.

**Step 1: Make a hand estimate.** Treat the base as a block 30 mm by 24 mm by 3 mm, which is 2,160 mm³. Treat the cradle's rail section as a block 24 mm by 10 mm by 6 mm, which is 1,440 mm³. The sum is 3,600 mm³, or 3.6 cm³. A dovetail removes corners from its block, so the true volume should be a little *less* than 3.6 cm³.

**Step 2: Compare.** The CAD value is 3.5 cm³, which is 2.8% below the estimate, in the expected direction and by a plausible amount. Had it said 5.2 cm³, the model would contain something the team did not intend, and they would look before printing.

**Step 3: Estimate mass.** For PETG at about 1.27 g/cm³ (typical), \( m = 3.5 \times 1.27 = 4.4 \) g for the printed parts. The two screws weigh 1.0 g on the scale (illustrative). The total is 5.4 g, below R1's 8 g.

This is an upper bound, because a sliced part with less than 100% infill weighs less than a solid one. The scale gets the final word once the part exists.

### Parametric Model

A **parametric model** is a CAD model whose dimensions are named parameters, such as `clearance = 0.30` and `rail_length = 24`, so that changing one value rebuilds the whole part. It is the reason design iteration is cheap. Changing the rail length in version 2 is a single edit, as long as every feature depends on the parameter and not on a typed-in number. The 3D Printing Course explains [parametric modeling](https://dmccreary.github.io/3d-printing-course/chapters/04-cad-and-modeling/#parametric-modeling).

### AI Geometry Limits

**AI geometry limits** are the things a text-based assistant cannot reliably do with shape. It reads and writes text. It does not see your part, run an interference check, know your printer's tolerances, or confirm that a file is watertight. What it can do is write a parameter table or a script, do arithmetic with named values (check the arithmetic), explain a CAD error message, and suggest features to consider. Tools that generate a shape from text often return a mesh and not an editable parametric model, and the 3D Printing Course reports that they [struggle with precise dimensions](https://dmccreary.github.io/3d-printing-course/chapters/15-ai-and-machine-learning/#text-to-cad-generation). A mesh also has to be watertight to slice, which is the [manifold rule](https://dmccreary.github.io/3d-printing-course/chapters/05-file-formats-and-mesh/#manifold-geometry-the-watertight-rule).

!!! mascot-thinking "The Assistant Reads Descriptions, Not Parts"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A caliper can disagree with the part, so it can be wrong in a way you can see. A sentence about a part cannot disagree with anything. When an assistant says a part "fits," ask which measurement or check produced that word.

Give every claim in an assistant's dimension table one of three verdicts. It *matches the request*, which you check by comparing it with what you asked for. It is *wrong*, which you find by comparing it with a rule or a calculation. Or it *cannot be judged from text*, so it needs a CAD check, an instrument, or a printed test part. The auditor below applies the three verdicts to eight claims about version 1 of the mount.

#### Diagram: AI CAD Claim Auditor

<details markdown="1">
<summary>AI CAD Claim Auditor</summary>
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
</details>

## Prototype

A **prototype** is a physical or digital stand-in for the design, built to answer a specific question. Prototypes run from cardboard models to production-intent parts, and the 3D Printing Course describes the range in its [prototyping](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-6-prototyping) step. The key habit is to prototype the thing you are least sure about, which is the riskiest assumption, as cheaply as you can, and not the most impressive object.

For the pod mount the riskiest assumption is that a printed dovetail slides smoothly without being loose. That question concerns a small region of the part, so the first prototype is a short test strip with the rail and slot, not the whole mount.

**Worked example.** Compare two plans for finding a clearance that works. The print times are illustrative.

| Plan | Prints | Time each | Total |
|---|---|---|---|
| Print the full mount at each of three clearances | 3 full mounts | 45 min | 135 min |
| Print three test strips, then one full mount at the best clearance | 3 strips + 1 full mount | 10 min and 45 min | \( 3 \times 10 + 45 = 75 \) min |

The strip plan saves \( 135 - 75 = 60 \) min and teaches the same thing, because the clearance question lives in the strip. The team prints strips at nominal clearances of 0.20, 0.30, and 0.40 mm. By hand, the 0.20 mm strip binds, the 0.30 mm strip slides with a little play, and the 0.40 mm strip rattles. They choose 0.30 mm for version 1 and write the other two results in the notebook. The 3D Printing Course's [engineering notebook](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#the-engineering-notebook) section shows how to record this.

!!! mascot-warning "A Passing Prototype Answers Only Its Own Question"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A strip that slides says nothing about whether the full mount holds the pod still, and a mount that holds still on the bench says nothing about warm weather. Write on every prototype which question it can answer, and treat everything else as untested.

## Design Verification Test

A **design verification test** is a planned measurement that shows whether the built design meets one of its written requirements, with a pass rule fixed before the test is run. It answers "did we build the thing right?" against the requirements. The 3D Printing Course describes [testing and validation](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#testing-and-validation). This is where [Chapter 13](../13-measurement-uncertainty/index.md) and [Chapter 14](../14-logging-plotting-models/index.md) pay off, because a test without a prediction, a tolerance, and an instrument is only an opinion. An assistant can draft the test plan, and you decide the pass rule and run the test.

**Worked example.** Test R3 on version 1, which has 0.30 mm clearance and a 24 mm rail. The rule, written first, is that all 10 trial shifts must be at most 1.0 mm. A caliper good to about 0.02 mm (a typical figure, as in Chapter 13) is small next to the 0.1 mm differences that matter here.

| Trial | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Shift (mm), version 1 | 0.4 | 0.6 | 0.5 | 0.9 | 0.7 | 1.3 | 0.5 | 0.6 | 0.8 | 0.7 |

**Step 1: Compute the summary.** The mean is 0.70 mm and the largest shift is 1.3 mm.

**Step 2: Apply the rule.** The rule is about the worst case, so the largest value decides. Trial 6 gives 1.3 mm, which is above 1.0 mm, so R3 **fails**. The mean of 0.70 mm looks comfortable, which is why the rule was written on the maximum and not on the average.

**Step 3: Record the evidence.** Write the ten values, the rule, the verdict, and the likely cause. The cause is a hypothesis: the pod rocks on the rail, and a longer rail should reduce the rocking.

## Failure Mode Analysis

**Failure mode analysis** is listing the ways a design could fail, what each failure would do, and how you would detect it before release, and deciding which matter most. An assistant can draft the first list, and you should add failures that only someone who has used the part would know. The ranking is yours, because a failure that drops the pod onto the arm matters more than one that scratches the rail.

| Failure mode | Effect | How to detect it before release | Response |
|---|---|---|---|
| Cradle works loose during arm motion | Pod drops or shifts | R3 test over many cycles | Add a stop or lengthen the rail |
| Mount softens in a warm room | Rail deforms, pod shifts | R5 test at 50 °C | Keep PETG, and test the real spool |
| A layer splits along the rail | Rail snaps under load | Inspect printed parts, and test two orientations | Print the rail so layers do not run across it |

## Design Iteration

**Design iteration** is changing a design based on test evidence and testing it again, so that each version is better known than the last. The rule that makes it work is to change one thing at a time, so that a changed result can be traced to a changed cause. The 3D Printing Course's [iteration cycle](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#the-iteration-cycle) section shows the loop. You can also ask an assistant which single variable to try next, but treat its answer as a claim and make a prediction before you test it, as in Chapter 13.

**Worked example.** Version 1 failed R3. The change is the rail length, from 24 mm to 36 mm, and nothing else. The team predicts the rocking shift scales with the inverse of the rail length, so the largest shift should fall to about \( 1.3 \times 24 / 36 = 0.87 \) mm. That is a rough model and a falsifiable prediction.

| Trial | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Shift (mm), version 2 | 0.3 | 0.5 | 0.4 | 0.6 | 0.5 | 0.9 | 0.3 | 0.4 | 0.6 | 0.5 |

**Step 1: Check R3.** The largest shift is 0.9 mm, which is at most 1.0 mm, so R3 passes. The prediction of 0.87 mm was close but a little low, so the simple scaling model is rough.

**Step 2: Check what the change cost.** The CAD volume rises to 4.2 cm³, so the printed mass is \( 4.2 \times 1.27 = 5.3 \) g, and with 1.0 g of screws the mount is 6.3 g. R1 allows 8 g, so it still passes. The longest swap time is 21 s in this illustrative test, which is under R2's 30 s.

**Step 3: Record the margin.** R3 passes with only 0.1 mm to spare in ten trials. The team notes that the margin is thin and plans a longer run of trials before release. R5 still needs its oven test.

## Bill of Materials

A **bill of materials** (BOM) is a list of every part needed to build a design, with quantity, material or specification, and source. An assistant can draft one from your CAD assembly, but compare its counts with the assembly yourself, because a missing screw is the kind of error a confident list hides.

| Item | Quantity | Material or specification | Source |
|---|---|---|---|
| Base block | 1 | PETG, printed | Lab printer |
| Cradle | 1 | PETG, printed | Lab printer |
| M3 screw | 2 | Steel, length to be measured against the base thickness | Lab stock |

## Design Review

A **design review** is a meeting where people who did not design the part examine it against the requirements, the test evidence, and the risks, and decide whether it can go forward. Fresh eyes find what the designers have stopped seeing. An assistant can draft review questions, such as "What happens at the hottest expected room temperature?" and you can use them as a checklist, but the review is a conversation among people. The reviewers' decisions go in the notebook, with the evidence they saw.

!!! mascot-celebration "You Can Take a Design From Need to Tested Part"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now write a testable need statement, widen the idea list with an assistant without letting it choose, defend a decision matrix with a weight sensitivity check, and verify a printed part against a pass rule you wrote first. That is the full design loop with your judgment in charge.

## Key Takeaways

- The **engineering design process** is a loop. A test result sends you back to the earliest step that could be wrong.
- A **need statement** names who needs what result and why, without naming a solution, and leaves room for several designs.
- A **measurable requirement** has a quantity, a limit, a condition, and a test method. Audit every number an assistant drafts for a reason.
- Use **AI-assisted brainstorming** to widen the list of ideas, never to pick one, and sort the list by principle to resist **idea fixation**.
- A **trade study** screens alternatives with written reasons and then scores the survivors in a **decision matrix**. Write the weights before the scores and defend each one.
- A **weight sensitivity check** tells you whether the winner depends on one opinion. A winner that survives defensible weight changes is a decision, not a guess.
- Property numbers from memory are claims. Choose candidates from typical values, then confirm on a data sheet and measure.
- A text-based assistant cannot check fit, watertightness, or tolerance. Its dimension tables are claims to check against the request, a rule, a calculation, or an instrument.
- A **prototype** answers one question. A **design verification test** needs a pass rule fixed before the test, and **design iteration** changes one thing at a time.
