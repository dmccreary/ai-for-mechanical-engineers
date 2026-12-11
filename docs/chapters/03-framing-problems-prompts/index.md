---
title: "Framing Engineering Problems and Writing Prompts"
description: "How to turn a vague task into a well-posed engineering problem with givens, unknowns, assumptions, requirements, and constraints, and then into a prompt that states the goal, units, and format so an assistant's answer can be checked."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 16:03:23"
version: 1.11
---

# Framing Engineering Problems and Writing Prompts

## Summary

This chapter turns a vague task into a well-posed engineering problem, with givens, unknowns, assumptions, requirements, and constraints, and then into a prompt that states the goal, units, and format. After it, students can write a prompt that gives an assistant what it needs and can judge their own engineering judgment against its answer.

## Concepts Covered

This chapter covers the following 19 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Engineering Assumption | 137 |
| Givens and Unknowns | 205 |
| Requirement | 81 |
| Problem Decomposition | 84 |
| Engineering Sketch | 107 |
| Constraint | 14 |
| Structured Problem Solving | 83 |
| Engineering Judgment | 14 |
| Prompt | 72 |
| Prompt Goal Statement | 21 |
| Output Format Request | 8 |
| Audience and Level Setting | 3 |
| Role Prompting | 3 |
| Givens in a Prompt | 13 |
| Constraints in a Prompt | 6 |
| Worked Example in a Prompt | 1 |
| Step-by-Step Request | 1 |
| Units in a Prompt | 1 |
| Assumptions in a Prompt | 7 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Engineering, Units, and Estimation](../01-engineering-units-estimation/index.md)
- [Chapter 2: How AI Assistants Work and Where They Fail](../02-how-ai-assistants-work/index.md)

---

!!! mascot-welcome "Frame It Before You Ask It"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    An assistant will happily solve whatever you hand it, including the wrong problem, so the best prompt you can write starts as a clear problem on paper. In this chapter you will turn a one-line task into a problem you can calculate by hand, and then into a prompt whose answer you can check against your own number. Trust, then measure!

Open the notebook of almost any student team and you will find a sentence like this one: "Make the arm lift the sensor pod." It sounds like a task. It is not yet a problem. How heavy is the pod? How far from the shoulder does it sit? What counts as "lift," and who decides that the arm is strong enough? Until someone answers those questions, nobody can calculate anything, and an AI assistant can only guess.

This chapter has two halves that depend on each other. The first half teaches you to turn a vague task into a **well-posed problem**, one that states what is known, what is wanted, and what is allowed, so that a calculation can settle it. The second half teaches you to write that problem down as a prompt. The order matters, because the assistant can only work with what you write down. Chapter 2 showed what happens when the frame has gaps: the assistant fills them with plausible guesses and does not tell you which guesses it made.

One example runs through the whole chapter. A two-link servo arm carries a small sensor pod at the end of its forearm, and the team must decide whether the shoulder servo can hold it. The numbers are illustrative. A real project would measure each one, and the servo's stall torque would come from its data sheet.

## Structured Problem Solving

**Structured problem solving** is a fixed sequence of steps that carries a vague task to a checked answer, so that no step is skipped because the problem felt easy. The sequence does not make you smarter. It makes your thinking visible, which lets you and other people find the step where an error started.

The table lists the steps in the order this chapter teaches them. Each step answers one question, and the answer is written down.

| Step | Question it answers | Taught in |
|---|---|---|
| 1. Restate the task | What are we asked to decide or find? | This section |
| 2. List givens and unknowns | What do we know, and what do we need? | Givens and Unknowns |
| 3. State assumptions | What are we pretending is true? | Engineering Assumption |
| 4. State requirements and constraints | What must the answer achieve, and what may we not change? | Requirement, Constraint |
| 5. Decompose | Can we split the task into pieces we can solve and check one at a time? | Problem Decomposition |
| 6. Sketch | What does the situation look like, with dimensions? | Engineering Sketch |
| 7. Calculate and check | What is the number, and does it survive units, estimation, and measurement? | Chapter 1 and Chapter 5 |
| 8. Judge | Is the number good enough to act on? | Engineering Judgment |

Real work loops back. A sketch often reveals a missing given, and a failed check often sends you back to an assumption. The sequence is a checklist you return to, not a straight road.

Structured problem solving is also the front half of the course loop of *predict, ask, check, measure, explain*. Steps 1 through 6 let you predict, because you cannot estimate a problem you have not stated. Step 7 is the check, and the prompts later in this chapter are how you ask.

The 3D Printing Course makes the same point about design work: a vague problem produces a vague solution, and solving the wrong problem elegantly is a common student mistake. Its section on [defining the problem](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-1-define-the-problem) shows a weak and a strong problem statement side by side. This chapter adds the numeric frame, which you need before a calculation or a prompt.

**Worked example.** Turn the sentence "Make the arm lift the sensor pod" into a problem card, which is a short written frame with one field per step.

**Step 1: Restate the task as a decision.** "Lift" is a verb for the arm, but the team's real question is whether the shoulder servo is strong enough. Restated: *decide whether the shoulder servo can hold the sensor pod with the arm stretched out.*

**Step 2: Ask the questions the task left open.** The team measures the pod on a kitchen scale (50 g) and the forearm with a ruler (150 mm from the shoulder axis to the pod). The data sheet lists a stall torque of 0.18 N·m.

**Step 3: Write the card.**

| Field | Entry |
|---|---|
| Task | Decide whether the shoulder servo can hold the sensor pod with the arm stretched out |
| Givens | Pod mass 50 g; forearm length 150 mm; stall torque 0.18 N·m (illustrative, from the data sheet) |
| Unknown | The torque the shoulder servo must supply with the arm horizontal |
| Assumptions | To be chosen in the next sections |
| Requirement | To be written in the next sections |
| Constraints | To be listed in the next sections |

The card has gaps, and that is the point. It shows exactly which fields still need work before the problem is ready to calculate. The next sections fill them one by one.

## Givens and Unknowns

**Givens and unknowns** are the two halves of the question every problem asks: what do we already have, and what do we want? A **given** is a value or fact stated about the situation. An **unknown** is a quantity the problem asks you to find. Chapter 1 sorted statements into these categories. This section teaches you to *extract* them from messy text and to test whether you have enough.

Real descriptions are messy. Givens hide in casual words, mix units, and sit beside facts that do not matter. Use three habits when you extract them.

- **Write each given as a quantity.** That means a symbol, a number, and a unit, such as \( m = 0.050 \) kg. Chapter 1 showed why a number without a unit is not yet a given.
- **Record where each value came from.** A value you measured, a value from a data sheet, and a value someone remembered have different reliability.
- **Look for givens in disguise.** "Held still" means the acceleration is zero. "At the end" means the distance is the full link length. Constants such as \( g = 9.81 \) m/s² are given too, even though no one states them.

An unknown must be a *quantity*, not a yes-or-no question. "Is the servo strong enough?" is a decision. The unknown behind it is "the torque the servo must supply," and the decision follows when you compare that quantity with a requirement.

You also need a test for having enough. For each unknown, ask: *Is there a relationship that links it to the givens?* For the pod, the relationship is \( \tau = m\,g\,d \) from Chapter 1. It links the unknown torque \( \tau \) to the mass \( m \), the constant \( g \), and the distance \( d \). If a symbol in the relationship has no value, you are missing a given. If you cannot find any relationship, you may be missing a physics idea, which is a good moment to ask for help.

**Worked example.** A teammate describes the arm in a chat message:

> "Our sensor pod weighs about 50 g, bolted on the end of a printed link that is 15 cm long. The servo is the one from the kit, rated 0.18 N·m stall I think. We're running it from the Pico's 3.3 V pin."

**Step 1: Pull out every value, convert it, and note its source.**

| Item | Symbol and value | Source | Status |
|---|---|---|---|
| Pod mass | \( m = 50\ \text{g} = 0.050\ \text{kg} \) | "about 50 g," from the teammate | Weigh it on a scale |
| Distance to the pod | \( d = 15\ \text{cm} = 0.150\ \text{m} \) | Teammate | Measure from the axis, not from the link's end |
| Stall torque | 0.18 N·m | "I think," from memory | Confirm on the data sheet |
| Gravity | \( g = 9.81\ \text{m/s}^2 \) | Constant | Known |

**Step 2: Name the unknown as a quantity.** The unknown is the shoulder torque \( \tau \) with the arm horizontal, in N·m.

**Step 3: Check that we have enough.** The relationship \( \tau = m\,g\,d \) needs \( m \), \( g \), and \( d \). All three are in the table, so the problem is solvable, once the 50 g and 15 cm are confirmed.

**Step 4: Flag what does not belong.** "Running it from the Pico's 3.3 V pin" is not a given for the torque problem. It is a power question, and it is a risky one. Servos use a separate supply that shares ground with the Pico, so write it down as an open item to resolve before wiring anything, not as a fact to build on.

The first three rows would normally go straight into a calculation. The fourth sentence is the kind of thing a quick reading, by a person or by an assistant, can carry along unnoticed.

## Engineering Assumption

An **engineering assumption** is a statement you take as true, without proof, so that a problem becomes simple enough to solve. Chapter 1 introduced assumptions as one of the four parts of a problem. Here we ask what makes one good, because every answer you compute is only as trustworthy as the assumptions underneath it.

An assumption is a trade. You gain an easier calculation and pay with an answer that is true only if the assumption is. A good assumption has three properties:

- **It is written down.** An unwritten assumption is a hidden given. It still shapes the answer, but nobody can check it.
- **It has a known direction of error.** You can say whether it makes the answer too big, too small, or unpredictable.
- **It has a test.** You can name a calculation or measurement that would show it is wrong.

Engineers use two kinds. A *simplifying* assumption removes a detail, such as "the link has no mass" or "the arm is held still." A *filling* assumption supplies a value you do not have, such as "the printed link weighs 25 g until we weigh it." Both kinds go on the card.

One rule of thumb protects you. If an assumption makes the demand on the design look *smaller*, it is the dangerous kind, because when it fails you will say yes when the answer is no. Prefer assumptions that make things look harder, or test the ones that make them look easier.

**Worked example.** The problem card from the last two sections assumes the link has no mass. Does the verdict survive when the link is given a realistic mass? The team's torque limit, which the next section writes up as a formal requirement, is 0.09 N·m, half the stall torque of 0.18 N·m.

**Step 1: Calculate with the assumption.** With the arm horizontal and a massless link, only the pod's weight matters:

\[ \tau_{\text{pod}} = 0.050\ \text{kg} \times 9.81\ \text{m/s}^2 \times 0.150\ \text{m} = 0.0736\ \text{N}\cdot\text{m} \]

That is 82% of the 0.09 N·m limit, so the design passes.

**Step 2: Replace the assumption with a filling value.** A printed link of the same 150 mm length weighs 25 g (illustrative). Assume the link is uniform, so its weight acts at its midpoint, 0.075 m from the axis. Its torque is

\[ \tau_{\text{link}} = 0.025\ \text{kg} \times 9.81\ \text{m/s}^2 \times 0.075\ \text{m} = 0.0184\ \text{N}\cdot\text{m} \]

**Step 3: Add and compare.**

\[ \tau = 0.0736 + 0.0184 = 0.092\ \text{N}\cdot\text{m} \]

That is above the 0.09 N·m limit. The verdict flipped from pass to fail, and the unsafe assumption was the one that made the design look easier.

**Step 4: Find the break-even point.** Set the total equal to the limit and solve for the link mass \( m_L \):

\[ 0.0736 + m_L \times 9.81 \times 0.075 = 0.09 \quad\Rightarrow\quad m_L = \frac{0.09 - 0.0736}{0.736} = 0.022\ \text{kg} \]

The massless-link assumption is safe only if the link weighs well under about 22 g. A kitchen scale can test that assumption in a minute.

The calculation also assumed the arm is horizontal. That assumption has a known direction of error, and it is the safe one: tilting the arm upward lowers the torque, as the sketch section shows. Taking the worst case on purpose is a good way to choose an assumption.

The simulation below lets you change the link mass and the arm angle and watch the verdict move.

#### Diagram: Assumption Sensitivity Explorer

<iframe src="../../sims/assumption-sensitivity-explorer/main.html" width="100%" height="652px" scrolling="no"></iframe>

[Run Assumption Sensitivity Explorer Fullscreen](../../sims/assumption-sensitivity-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Assumption Sensitivity Explorer</summary>
Type: microsim
**sim-id:** assumption-sensitivity-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** examine<br/>
**Learning Objective:** The learner will examine how the assumptions "the link has no mass" and "the arm is horizontal" change the required shoulder torque, by predicting the pass or fail verdict at a link mass of 25 g and then finding the largest link mass that still passes, within 3 g.

**Prerequisites:** engineering assumption, direction of error, torque, torque limit of 0.09 N·m, break-even link mass, worst-case angle (all defined in the section "Engineering Assumption" above).

**Evidence of Mastery:** The learner commits two predictions before any slider value is revealed. Prediction 1: the verdict (Pass or Fail) for a 25 g link with the arm horizontal. It is correct when it is Fail. Prediction 2: the largest link mass, in whole grams, that still passes with the arm horizontal. It is correct when it is within ±3 g of 22 g. Mastery is both predictions correct on the first commit. Moving the sliders afterwards is exploration and is not evidence.

**Misconceptions:** (1) Ignoring a small-looking mass is always harmless. (2) An assumption that makes the calculation easier cannot change the verdict. (3) A design that passes at one arm angle passes at every angle.

**Instructional Rationale:** Analyze-level examination needs the learner to see how one input changes an output. Predicting first, then moving the link-mass and angle controls, lets the learner compare their expectation with the model and discover that the assumption flips the verdict.

**Content:**

The model is the same one the chapter's worked example uses. Fixed values: pod mass 0.050 kg, link length 0.150 m with the pod at the tip, link weight acting at its midpoint (0.075 m from the axis), \( g = 9.81 \) m/s², torque limit 0.09 N·m (half of an illustrative stall torque of 0.18 N·m). All values are labeled "illustrative".

The learner can change two quantities:

| Quantity | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Link mass \( m_L \) | 0 | 60 | 5 | 0 | g |
| Arm angle above horizontal \( \theta \) | 0 | 90 | 15 | 0 | degrees |

Reference values at \( \theta = 0^\circ \), computed from the Rules and rounded to 0.001 N·m:

| Link mass (g) | Required torque (N·m) | Verdict against 0.09 N·m |
|---|---|---|
| 0 | 0.074 | Pass |
| 10 | 0.081 | Pass |
| 20 | 0.088 | Pass |
| 25 | 0.092 | Fail |
| 30 | 0.096 | Fail |
| 40 | 0.103 | Fail |
| 60 | 0.118 | Fail |

At 25 g the torque is 0.092 N·m. The break-even link mass at \( \theta = 0^\circ \) is 22.3 g, shown to the learner after the predictions as "about 22 g".

**Provenance:** All values come from the chapter's worked example in the section "Engineering Assumption". The 25 g link mass and the 0.18 N·m stall torque are illustrative, and the sim says so.

**Rules:** Required torque \( \tau = g\cos\theta\,(0.050 \times 0.150 + m_L \times 0.075) \) with \( m_L \) in kilograms, \( \tau \) in N·m. The verdict is Pass when \( \tau \le 0.09 \) and Fail when \( \tau > 0.09 \). The break-even link mass at angle \( \theta \) is the \( m_L \) at which \( \tau = 0.09 \), which is \( m_L = (0.09/(g\cos\theta) - 0.0075)/0.075 \). At \( \theta = 90^\circ \) the torque is 0 for every link mass and every verdict is Pass, and the break-even mass is shown as "no limit".

**Learner Activity:**

1. The learner sees the arm with the link mass at 0 g and the verdict Pass. Before the sliders are enabled, the learner commits Prediction 1 (Pass or Fail at 25 g, horizontal) and presses Commit.
2. The learner types Prediction 2, the largest passing link mass in whole grams, and presses Commit. The sim then reveals the break-even mass and the two verdicts.
3. The sliders unlock. The learner sets the link mass to 25 g, and the torque, the limit, and the verdict update at once. The learner should notice that the verdict is Fail by a small margin.
4. The learner raises the arm angle in 15-degree steps and watches the torque fall. The learner should notice that the horizontal pose is the worst case, so a design that passes there passes at every raised angle.

**Feedback:** Prediction 1, one attempt. Correct: "Fail: the torque is 0.092 N·m, above 0.09 N·m." Incorrect: "Not quite: with a 25 g link the torque is 0.092 N·m. A massless link hides 0.018 N·m." Prediction 2, one attempt. Correct: "Correct: the break-even link mass is about 22 g." Incorrect: "Not quite: the break-even link mass is about 22 g, where 0.0736 plus the link's torque reaches 0.09 N·m." Both reveals happen after the second commit. A line "Predictions correct: n of 2" is shown.

**Starting State:** The arm horizontal, the link mass at 0 g, the verdict Pass, and the question "If the link weighs 25 g, does the design still pass?"

**Chapter Anchors:** Pod 50 g, link 150 mm, link weight at 0.075 m, torque with massless link 0.0736 N·m, torque with a 25 g link 0.092 N·m, limit 0.09 N·m, break-even link mass about 22 g.
</details>

!!! mascot-thinking "Surprise Means Look Here"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    When an answer surprises you, read your assumption list before you redo the arithmetic. A surprise usually means one assumption was wrong, and the list tells you which one to test first.

## Requirement

A **requirement** is a measurable statement of what the solution must achieve, written so that a test can say pass or fail. "The arm should be strong enough" is a wish. "With a 50 g pod and the arm horizontal, the shoulder torque is at most 0.09 N·m" is a requirement, because you can calculate it, measure it, and compare it with the number.

Chapter 1 used the word constraint for any limit that the solution must meet. From here on we split that group in two, because the two parts behave differently when a check fails. A requirement describes the *result*. A constraint, taught in the next section, describes the *allowed choices*. Both stay on the problem card.

A testable requirement has four parts:

- **The quantity** being judged, such as shoulder torque.
- **The comparison and the number**, with a unit, such as "at most 0.09 N·m."
- **The conditions**, such as "arm horizontal, 50 g pod."
- **The test method**, which says how you will find out.

Requirements also come in two strengths. A *must-have* requirement rejects the design when it fails. A *nice-to-have* wish, often called a desire, improves the design when it is met but does not reject it. The 3D Printing Course explains this split and shows a well-formed specification table in its section on [design specifications](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-4-design-specifications). Here, treat every requirement on the card as a must-have unless you label it otherwise.

**Worked example.** The team wrote four wishes for the sensor-pod arm. Turn each into a requirement.

| Vague wish | Testable requirement | Test method |
|---|---|---|
| "It should be strong enough." | With a 50 g pod and the arm horizontal, the required shoulder torque is at most 0.09 N·m | Calculate, then hold a 50 g mass on the real arm and watch for sagging or servo heat |
| "It should be accurate." | The pod returns to the same position within ±5 mm over 10 trials | Mark the position, measure the 10 end positions with a ruler |
| "It should be quick." | The arm moves from rest to the held pose in at most 2 s | Time 10 moves with a stopwatch and use the longest |
| "It should be cheap." | Parts added to the kit cost at most 10 US dollars | Add up the receipts |

The numbers in the second, third, and fourth rows are the team's choices for this example, not rules of engineering.

**Step 1: Choose the quantity.** For "strong enough," the quantity is the required shoulder torque, which is the unknown from the problem card.

**Step 2: Choose the number, and say where it comes from.** The limit of 0.09 N·m is half of the 0.18 N·m stall torque, a margin of two. Stall torque is the most the servo can produce for a moment, and holding a load at the limit for a long time can overheat a servo, so the team keeps a margin. The margin is a team decision. Check the data sheet for what the maker says about continuous holding.

**Step 3: State the conditions.** The arm horizontal is the worst case for the pod, as the next sections show, so the requirement is written there.

**Step 4: Check that it can fail.** The pod-only torque is 0.0736 N·m, which is below the limit, and the 25 g link pushed it to 0.092 N·m, which is above. A requirement that no design could fail would test nothing. This one can fail, so it does its job.

## Constraint

A **constraint** is a limit on the choices or resources you may use to meet the requirements. Constraints come from the situation: the equipment you own, the money and time you have, the rules you must follow, and the safety limits you may not cross. A requirement says what the result must do. A constraint says what you are not free to change.

A quick test separates the two. Ask whether the statement describes the *outcome* or the *allowed choices*. "Shoulder torque at most 0.09 N·m" describes the outcome, so it is a requirement. "The lab has only this one servo model" describes a choice you cannot make, so it is a constraint.

Constraints matter because they fix the knobs. When a requirement fails, the useful question is *which parameter may we change?* The constraint list answers it.

| Kind of constraint | Example for the sensor-pod arm |
|---|---|
| Equipment | Only the lab's kit servo (stall torque 0.18 N·m) is available |
| Electrical safety | The servo runs from a separate supply that shares ground with the Pico, and never from a Pico pin |
| Material and process | The link is printed in PLA on the lab printer (heavier materials are not an option) |
| Time | The arm must work within the four-week project |

**Worked example.** The 25 g link failed the requirement. The servo is fixed by the equipment constraint, so the team must change the geometry. How long may a link be if only the pod's weight counts?

**Step 1: Start from the requirement.** The required torque \( m\,g\,d \) must not exceed 0.09 N·m.

**Step 2: Solve for the knob we may change, the distance \( d \).**

\[ d \le \frac{0.09\ \text{N}\cdot\text{m}}{0.050\ \text{kg} \times 9.81\ \text{m/s}^2} = \frac{0.09}{0.4905}\ \text{m} = 0.183\ \text{m} \]

**Step 3: State what that means.** With the servo fixed, the pod can sit at most about 183 mm from the shoulder axis, and only if the link has no mass. Any link mass reduces the allowed reach, which the earlier break-even calculation showed for 150 mm.

**Step 4: Choose a design inside the constraints.** One option is a shorter link, say 120 mm, which gives a pod-only torque of \( 0.4905 \times 0.120 = 0.059 \) N·m. Another is a lighter link. A bigger servo is off the table, because the constraint forbids it.

Notice that the answer came from the constraint list, not from the calculation alone. This is the reason to write constraints on the card, and the reason to put them in a prompt, as a later section shows.

### Checking the Frame

With all the fields defined, you can state when a problem is ready to calculate. A frame is **ready to decide** when its unknown is a named quantity, every given has a number and a unit, every assumption is written down and consistent with the unknown, and each requirement is testable. The next simulation gives you eight problem cards and asks whether each one is ready, and if not, which field is the problem.

#### Diagram: Problem Frame Readiness Judge

<iframe src="../../sims/problem-frame-readiness-judge/main.html" width="100%" height="592px" scrolling="no"></iframe>

[Run Problem Frame Readiness Judge Fullscreen](../../sims/problem-frame-readiness-judge/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Problem Frame Readiness Judge</summary>
Type: microsim
**sim-id:** problem-frame-readiness-judge<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of 8 problem cards is ready to decide, and name the faulty field of each card that is not, with at least 7 of the 8 judgments correct.

**Prerequisites:** given, unknown, engineering assumption, requirement, ready to decide, problem card (all defined in the sections "Structured Problem Solving" through "Checking the Frame" above).

**Evidence of Mastery:** For each of the 8 cards the learner commits one of five judgments: "Ready to decide", "Problem is in the givens", "Problem is in the unknown", "Problem is in the assumptions", or "Problem is in the requirement". A judgment is correct when it matches the Answer column in Content. Mastery is 7 of 8 correct on the first commit. Reading the reason after a judgment is feedback and not evidence.

**Misconceptions:** (1) A card with numbers is ready, whatever its units. (2) "Is it strong enough?" is a valid unknown. (3) A requirement with the word "strong" in it is testable. (4) Any assumption is acceptable as long as it is stated.

**Instructional Rationale:** Evaluate-level judgment needs a criterion applied to a case the learner has not seen. Eight cards that each differ in one field force the learner to apply the four-part "ready to decide" test and to say which field fails, instead of reciting the definitions.

**Content:**

Every card has four fields: Givens, Unknown, Assumptions, Requirement. The task on every card is the sensor-pod arm: "Decide whether the shoulder servo can hold the sensor pod with the arm stretched out." All values are labeled "illustrative". Cards are shown in this fixed order.

| # | Givens | Unknown | Assumptions | Requirement | Answer | Why (shown as feedback) |
|---|---|---|---|---|---|---|
| 1 | Pod mass 50 g; link length 150 mm; stall torque 0.18 N·m | Shoulder torque with the arm horizontal | Link has no mass; arm held still | Shoulder torque at most 0.09 N·m | Ready to decide | Every field is a quantity or a testable statement, with units and a number. |
| 2 | A small pod on a short link; a fairly strong servo | Shoulder torque with the arm horizontal | Link has no mass; arm held still | Shoulder torque at most 0.09 N·m | Problem is in the givens | The givens have no numbers or units, so the relationship \( \tau = m\,g\,d \) cannot be evaluated. |
| 3 | Pod mass 50 g; link length 150 mm; stall torque 0.18 N·m | Whether the arm works well | Link has no mass; arm held still | Shoulder torque at most 0.09 N·m | Problem is in the unknown | "Works well" is a judgment and not a quantity. The unknown is the torque. |
| 4 | Pod mass 50 g; link length 150 mm; stall torque 0.18 N·m | Shoulder torque with the arm horizontal | (none stated) | Shoulder torque at most 0.09 N·m | Problem is in the assumptions | With no assumptions written down, the calculation still uses some, and nobody can check them. |
| 5 | Pod mass 50 g; link length 150 mm; stall torque 0.18 N·m | Shoulder torque with the arm horizontal | Link has no mass; arm held still | The arm should be strong enough | Problem is in the requirement | "Strong enough" has no number, unit, or test, so no result can pass or fail it. |
| 6 | Pod mass 80 g; link length 100 mm; stall torque 0.18 N·m | Shoulder torque with the arm horizontal | Link has no mass; arm held still | Shoulder torque at most 0.09 N·m | Ready to decide | All fields are complete. The torque would be 0.080 × 9.81 × 0.100 = 0.078 N·m. |
| 7 | Pod mass 50; link length 150; stall torque 0.18 | Shoulder torque with the arm horizontal | Link has no mass; arm held still | Shoulder torque at most 0.09 N·m | Problem is in the givens | The numbers have no units, so grams could be read as kilograms and the answer would be off by a factor of 1000. |
| 8 | Pod mass 50 g; link length 150 mm; stall torque 0.18 N·m | The largest shoulder torque the pod can cause | The arm is held pointing straight up | Shoulder torque at most 0.09 N·m | Problem is in the assumptions | Pointing straight up makes the pod's torque zero, which hides the largest torque the unknown asks for. |

The answer key has 2 "Ready to decide", 2 "Problem is in the givens", 1 "Problem is in the unknown", 2 "Problem is in the assumptions", and 1 "Problem is in the requirement".

**Provenance:** The cards are written for this sim from the chapter's problem card. The values (50 g, 80 g, 150 mm, 100 mm, 0.18 N·m, 0.09 N·m) are the chapter's illustrative values, and the sim labels them "illustrative".

**Rules:** Each card has exactly one answer, as in the Answer column. A judgment is correct when it equals that column. The score counts correct first commits only. There is no partial credit.

**Learner Activity:**

1. The learner reads a card and its four fields, and chooses one of the five judgments.
2. The sim reveals whether the judgment is correct and shows the Why sentence for that card.
3. The learner moves to the next card. This repeats until all 8 are judged.
4. A summary shows the count correct out of 8 and lists each missed card with its correct answer and Why sentence.

**Feedback:** Eight cards, fixed order, one attempt each. Correct: "Correct: <answer>. <Why>". Incorrect: "Not quite: <answer>. <Why>". A running count "Correct: n of 8" is shown. The summary says "Mastery reached" when the count is 7 or more, and otherwise shows the four-part "ready to decide" test again with "Review the test and try again". Trying again restarts with all 8 cards.

**Starting State:** Card 1 with its four fields and the five judgments, and the question "Is this card ready to decide? If not, which field is the problem?"

**Chapter Anchors:** The "ready to decide" test has four parts (a named unknown quantity, givens with numbers and units, written and consistent assumptions, testable requirements). The card values are 50 g, 150 mm, 0.18 N·m, and 0.09 N·m, with the 80 g and 100 mm variant giving 0.078 N·m.
</details>

## Problem Decomposition

**Problem decomposition** is the practice of splitting a task into smaller subproblems that you can solve and check one at a time, and then putting the answers back together. Engineers decompose because a big question hides its own errors. A small question can be checked against a data sheet, compared with an estimate, or measured on the bench.

A good decomposition has two properties. Each piece is *small enough to check on its own*, and the pieces have clear *interfaces*: the output of one subproblem is the input of another, and you can say exactly what it is. The links between pieces form a *dependency order*. A subproblem that needs another's answer must wait for it, and two subproblems with no link between them can be done in any order, or by two people at the same time.

The task "Will the Pico-controlled arm hold the sensor pod at a set angle?" has too many parts to answer in one step. It mixes mechanics, data sheets, wiring, and code.

**Worked example.** Decompose the task and find the dependency order.

**Step 1: List the subproblems.** Each one should have a checkable answer.

| ID | Subproblem | Needs the answer from |
|---|---|---|
| S1 | Calculate the torque the shoulder needs to hold the pod and link with the arm horizontal | Nothing (uses the givens) |
| S2 | Read the servo data sheet for stall torque, supply voltage, and stall current | Nothing |
| S3 | Compare the calculated torque with the requirement of half the stall torque, and decide pass or fail | S1, S2 |
| S4 | Choose a separate servo supply that matches the data sheet voltage and shares ground with the Pico | S2 |
| S5 | Write and run the Pico program that moves the servo to the held angle | S3, S4 |
| S6 | Measure the torque the real arm holds and compare it with the calculated value | S1, S5 |

**Step 2: Assign each subproblem to a round.** A subproblem goes in round 1 if it needs nothing. Otherwise it goes one round after the latest round of anything it needs. S1 and S2 are round 1. S3 and S4 are round 2, because each needs a round 1 answer. S5 is round 3, because it needs S3 and S4. S6 is round 4, because it needs S5.

**Step 3: Read the plan.** Round 1 holds two independent tasks, so two teammates can work in parallel. If S3 fails, the team stops before writing any program, which saves the time of S5 and S6. The plan also shows where the course loop fits: S1 is the prediction, S6 is the measurement, and the comparison between them is the explanation.

Decomposition has a second payoff for this course. Each subproblem is small enough to ask an assistant about in one prompt, and small enough to check. One giant prompt that asks for the whole plan returns one giant answer that is hard to check, and an error early in the chain contaminates everything after it, as Chapter 2 showed with long chains of steps.

!!! mascot-thinking "Small Enough to Check"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Here is a test for "small enough": can you guess the size of the answer before anyone computes it? If you cannot, split the subproblem again.

The next simulation gives you the six subproblems and asks you to place each in its round.

#### Diagram: Decomposition Dependency Builder

<iframe src="../../sims/decomposition-dependency-builder/main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run Decomposition Dependency Builder Fullscreen](../../sims/decomposition-dependency-builder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Decomposition Dependency Builder</summary>
Type: microsim
**sim-id:** decomposition-dependency-builder<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** organize<br/>
**Learning Objective:** The learner will organize 6 subproblems of the sensor-pod arm task into four rounds by their dependencies, placing at least 5 of the 6 in the correct round.

**Prerequisites:** problem decomposition, subproblem, interface, dependency order, round (all defined in the section "Problem Decomposition" above).

**Evidence of Mastery:** For each of the 6 subproblems the learner commits a round number from 1 to 4 before the correct round is shown. A placement is correct when it equals the Round column in Content. Mastery is 5 of 6 correct on the first commit. Dragging a subproblem between rounds before committing is exploration and is not evidence.

**Misconceptions:** (1) Subproblems should be solved in the order they are written. (2) A subproblem that needs two answers can go in the same round as one of them. (3) Everything depends on everything.

**Instructional Rationale:** Analyze-level organization means finding the structure of how parts depend on each other. Placing items into rounds forces the learner to read each "needs" link and apply the round rule, which is the reasoning that decomposition teaches.

**Content:**

The task shown: "Will the Pico-controlled arm hold the sensor pod at a set angle?" The learner sees the six subproblems below with their "Needs" lists, and four rounds numbered 1 to 4.

| ID | Subproblem | Needs | Round | Why (shown as feedback) |
|---|---|---|---|---|
| S1 | Calculate the torque the shoulder needs to hold the pod and link with the arm horizontal | Nothing | 1 | It uses only the givens, so it can start at once. |
| S2 | Read the servo data sheet for stall torque, supply voltage, and stall current | Nothing | 1 | It needs no other answer, so it runs in the same round as S1. |
| S3 | Compare the calculated torque with the requirement of half the stall torque, and decide pass or fail | S1, S2 | 2 | It needs the torque from S1 and the stall torque from S2, both round 1. |
| S4 | Choose a separate servo supply that matches the data sheet voltage and shares ground with the Pico | S2 | 2 | It needs only the voltage and current from S2, so it is one round after S2. |
| S5 | Write and run the Pico program that moves the servo to the held angle | S3, S4 | 3 | It needs the pass decision from S3 and the supply and wiring from S4, both round 2. |
| S6 | Measure the torque the real arm holds and compare it with the calculated value | S1, S5 | 4 | It needs the calculated torque from S1 and the working arm from S5, which is round 3. |

**Provenance:** The six subproblems and their "Needs" lists come from the chapter's worked example in the section "Problem Decomposition".

**Rules:** The round of a subproblem is 1 if its Needs is "Nothing", and otherwise 1 plus the largest round among the subproblems it needs. The rounds in the table follow this rule. A placement is correct when it equals the Round column. After all six are committed, the sim shows that S1 and S2 can be done at the same time.

**Learner Activity:**

1. The learner reads S1 with its Needs list and places it in a round from 1 to 4, then presses Commit.
2. The sim shows whether the round is correct and the Why sentence, and the next subproblem appears. S1 to S6 are shown in order.
3. After the sixth, the sim draws the six subproblems in their rounds with arrows from each needed answer, and highlights the two that can run in parallel.
4. The learner can then move any subproblem to see which later ones lose their inputs, which shows why order matters.

**Feedback:** Six subproblems, fixed order, one attempt each. Correct: "Correct: round <n>. <Why>". Incorrect: "Not quite: round <n>. <Why>". A running count "Correct: n of 6" is shown. The summary says "Mastery reached" when the count is 5 or more, and otherwise restates the round rule with "Try again". Trying again restarts at S1.

**Starting State:** S1 and the four empty rounds, with the question "Which round can this subproblem first be solved in?"

**Chapter Anchors:** Six subproblems, four rounds, S1 and S2 in round 1, S3 and S4 in round 2, S5 in round 3, S6 in round 4.
</details>

## Engineering Sketch

An **engineering sketch** is a quick, labeled drawing of the physical situation made before any equation, showing the geometry, the directions of the forces, and the dimensions with their units. It is not art. A sketch that takes thirty seconds on scrap paper and shows the right things beats a tidy CAD model that shows the wrong ones.

A useful sketch answers four questions:

- **What is the geometry?** Draw the parts as simple shapes: a line for a link, a dot for the shoulder axis.
- **Which way do the forces act?** Draw the weight of the pod as an arrow pointing straight down.
- **Which dimensions matter, measured from where to where?** Label each with a value, a unit, and its two end points.
- **Where is the unknown?** Mark it, such as the shoulder torque at the axis.

The sketch earns its time by catching mistakes. In Chapter 1, the torque equation used the *horizontal* distance from the axis to the weight, not the length of the link. When the arm is level the two are equal, and that hides the difference. When the arm tilts up by an angle \( \theta \), the horizontal distance becomes the link length times \( \cos\theta \). A sketch with the arrow and the horizontal dimension drawn makes the right distance obvious. A calculation started without a sketch is how a student uses 0.150 m at every angle.

The 3D Printing Course covers the habit of sketching in design work in its section on [ideation and sketching](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-3-ideation-and-sketching). It treats sketches as a way to generate ideas. Here we use them to *state* a problem, the job a sketch does in front of a calculation.

**Worked example.** Describe the sketch for the sensor-pod arm and use it to compute the pod's torque at two angles. The link is 150 mm long, the pod is 50 g at its tip, and the link's weight is ignored for now.

**Step 1: Read the sketch as a list of labeled parts.**

| Sketch element | Label | Value |
|---|---|---|
| Shoulder axis | Point O | Origin of all distances |
| Link | From O to the pod | 0.150 m long, at angle \( \theta \) above horizontal |
| Pod's weight | Arrow straight down from the tip | \( m g = 0.050 \times 9.81 = 0.4905 \) N |
| Horizontal distance \( d \) | From O to the arrow's line | \( d = 0.150\cos\theta \) m |
| Unknown | Torque at O | \( \tau = m g d \) |

**Step 2: Use the sketch with the arm horizontal, \( \theta = 0^\circ \).** Then \( d = 0.150 \) m and

\[ \tau = 0.4905\ \text{N} \times 0.150\ \text{m} = 0.0736\ \text{N}\cdot\text{m} \]

**Step 3: Use the sketch with the arm raised, \( \theta = 30^\circ \).** Then \( d = 0.150 \times \cos 30^\circ = 0.150 \times 0.866 = 0.130 \) m, and

\[ \tau = 0.4905\ \text{N} \times 0.130\ \text{m} = 0.0637\ \text{N}\cdot\text{m} \]

**Step 4: Read what the sketch shows.** The torque is largest when the arm is horizontal and falls as the arm rises. That is why the requirement in this chapter is written for the horizontal pose, the worst case. The sketch gave you that fact before any numbers did.

!!! mascot-tip "Type Out Your Sketch"
    ![Gage giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Before you paste a sketch into a chat, type its labels as text: each dimension with its value, unit, and the two points it runs between. Typed labels are what you and the assistant can both check, and they work even when the assistant misreads the image.

The simulation below shows the arm at three angles and asks you to read the distance and compute the torque.

#### Diagram: Arm Sketch Distance Reader

<iframe src="../../sims/arm-sketch-distance-reader/main.html" width="100%" height="572px" scrolling="no"></iframe>

[Run Arm Sketch Distance Reader Fullscreen](../../sims/arm-sketch-distance-reader/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Arm Sketch Distance Reader</summary>
Type: microsim
**sim-id:** arm-sketch-distance-reader<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the horizontal distance and the pod torque from an engineering sketch of the arm at three angles, with at least 5 of the 6 answers within tolerance.

**Prerequisites:** engineering sketch, horizontal distance, torque \( \tau = m g d \), \( d = L\cos\theta \) (all defined in the section "Engineering Sketch" above; the torque relationship is from Chapter 1).

**Evidence of Mastery:** For each of three sketches the learner types two numbers before any answer is shown: the horizontal distance \( d \) from the shoulder axis to the pod's weight line, in meters, and the pod's torque, in N·m. An answer is correct when it is within the tolerance in Content. Mastery is 5 of 6 answers correct on the first commit. Looking at the sketch before typing is not evidence until an answer is committed.

**Misconceptions:** (1) The distance in the torque equation is the link length at every angle. (2) Torque depends on the angle in a way that has nothing to do with distance. (3) A raised arm needs more torque than a level one.

**Instructional Rationale:** An Apply-level calculation needs a case to apply the formula to. Reading the distance off a labeled sketch and then calculating forces the learner to use the sketch as a source of givens, which is its job.

**Content:**

Each sketch shows: the shoulder axis O; a straight link of length 0.150 m at the stated angle above horizontal; the pod (mass 0.050 kg) at the tip; a downward arrow for the pod's weight; and a horizontal dimension line from O to the arrow's line, left unlabeled for the learner. The link's own weight is ignored in these three sketches. Values use \( g = 9.81 \) m/s². All values are labeled "illustrative".

| Sketch | Angle \( \theta \) | Correct \( d \) (m) | Tolerance on \( d \) | Correct \( \tau \) (N·m) | Tolerance on \( \tau \) | Why (shown as feedback) |
|---|---|---|---|---|---|---|
| A | 0° | 0.150 | ±0.002 m | 0.074 | ±0.002 N·m | The link is horizontal, so \( d = 0.150 \) m and \( \tau = 0.4905 \times 0.150 = 0.0736 \) N·m. |
| B | 30° | 0.130 | ±0.002 m | 0.064 | ±0.002 N·m | \( d = 0.150 \cos 30^\circ = 0.1299 \) m, so \( \tau = 0.4905 \times 0.1299 = 0.0637 \) N·m. |
| C | 60° | 0.075 | ±0.002 m | 0.037 | ±0.002 N·m | \( d = 0.150 \cos 60^\circ = 0.075 \) m, so \( \tau = 0.4905 \times 0.075 = 0.0368 \) N·m. |

For each sketch, the likely wrong answer for \( d \) is 0.150 m (the link length) and the sim names it in the feedback.

**Provenance:** The values come from the chapter's worked example in the section "Engineering Sketch". The pod mass, link length, and angles are illustrative.

**Rules:** \( d = 0.150\cos\theta \) in meters and \( \tau = 0.050 \times 9.81 \times d \) in N·m. An answer is correct when its absolute difference from the correct value is at most the tolerance. The torque is checked against the correct \( d \) for that sketch, not against the learner's own \( d \), so one wrong distance does not cause a second wrong answer.

**Learner Activity:**

1. The learner sees sketch A with its dimension line unlabeled, types the horizontal distance \( d \), and types the torque, then presses Check.
2. The sim shows both answers as correct or incorrect and displays the Why sentence.
3. Sketches B and C follow in the same way.
4. A summary compares the three distances and torques. The learner should notice that the torque falls as the angle rises, although the link length never changes.

**Feedback:** Three sketches, fixed order (A, B, C), one attempt per answer. Correct: "Correct: <value>. <Why>". Incorrect for \( d \) equal to 0.150 at B or C: "Not quite: 0.150 m is the link length. The weight acts straight down, so use the horizontal distance." Other incorrect answers show the correct value and the Why sentence. A running count "Correct: n of 6" is shown. The summary says "Mastery reached" at 5 or more.

**Starting State:** Sketch A with the arm horizontal, an empty answer for \( d \), and the question "How far, horizontally, is the pod's weight from the shoulder axis?"

**Chapter Anchors:** Pod 50 g, link 150 mm, torques 0.0736 N·m at 0°, 0.0637 N·m at 30°, and 0.0368 N·m at 60°, with the horizontal distance \( d = 0.150\cos\theta \).
</details>

## Engineering Judgment

**Engineering judgment** is the ability to decide what a result means and what to do about it, using experience, physics, and the evidence you have, when the calculation alone does not settle the question. A calculation returns a number. Judgment decides whether the number is believable, whether it is far enough from the limit to trust, and what action follows.

Judgment is not a gut feeling. It is built from checks: the units and estimates of Chapter 1, the assumption list you wrote, and the uncertainty of each input. It also includes knowing what you do not know. This matters more with AI in the loop. An assistant can produce a number, but it cannot be held accountable for what happens when the arm drops the pod. As the section on professional responsibility in Chapter 1 put it, the accountability lands on you.

**Worked example.** The link torque calculation gave 0.092 N·m against a limit of 0.09 N·m. That is only 2% over. Is it a fail?

**Step 1: Ask how well we know each input.** The pod mass is measured on a scale, so we trust it. The link mass of 25 g was a filling assumption, and printed parts vary with infill and layer settings. Suppose it could be off by ±20%, which is a plausible, illustrative allowance.

**Step 2: Find the range of the answer.** A link mass of 20 g gives a link torque of \( 0.020 \times 9.81 \times 0.075 = 0.0147 \) N·m. A link mass of 30 g gives \( 0.030 \times 9.81 \times 0.075 = 0.0221 \) N·m. Adding the pod's 0.0736 N·m gives a total between 0.088 and 0.096 N·m.

**Step 3: Compare the range with the limit.** The range straddles the 0.09 N·m limit. The calculation cannot tell us which side the real arm is on.

**Step 4: Decide.** The calculation does not give a verdict, so judgment does. Treat the design as not yet acceptable, because failing here means a servo held near its limit and a real risk of overheating. Then change the situation so the answer is clear. Shorten the link or reduce its mass, weigh the real printed link, and recalculate. A 120 mm link, for example, has a pod-only torque of 0.059 N·m, well inside the limit.

Notice that judgment used a calculation, a measurement plan, and a safety attitude together. It did not replace any of them, and an assistant that simply says "PASS" at 0.092 N·m has left all of that out.

## From Problem to Prompt

You now have a framed problem: a card with givens, an unknown, assumptions, requirements, and constraints, a decomposition, and a sketch. The second half of the chapter turns that card into text an assistant can use. The skills are the same. What changes is the reader.

## Prompt

A **prompt** is the input you give an AI assistant, made of your message, anything you paste into it, and the earlier messages of the conversation that the assistant receives along with it. In Chapter 2's terms, the prompt is what lands in the [context window](../02-how-ai-assistants-work/index.md#context-window). It is the only information the model has about your situation.

!!! mascot-thinking "A Reader With No Bench"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The assistant cannot see your lab, your data sheet, or the sketch on your desk. A good prompt is your problem card, written for a reader who starts with nothing.

That has a practical consequence. Whatever your prompt leaves out, the assistant fills in from patterns in its training data, and because output is probabilistic, the fill-in can differ from one reply to the next. The assistant does not label its guesses. It also prefers common defaults. Chapter 2 noted that assistants lean toward common units, popular boards, and the most widely used approach, which may not be yours.

**Worked example.** Compare a weak prompt with the problem card.

Weak prompt:

```text
Will my servo lift my arm with a sensor on it?
```

**Step 1: List what the assistant must guess.**

| Missing information | What the assistant might assume |
|---|---|
| Which servo, and its stall torque | A common hobby servo, with a number from memory |
| Pod mass | 100 g, 200 g, or "a typical sensor" |
| Arm length | 200 mm, or a typical value |
| Arm angle and link mass | Horizontal or not, massless or not |
| What "lift" means | Raise slowly, hold, or lift quickly |
| The limit or margin | None, so no pass or fail |
| Units and format | Whatever its training text used most |

**Step 2: See how far two reasonable guesses diverge.** Suppose one reply assumes a 100 g pod at 200 mm. Its torque is

\[ 0.100\ \text{kg} \times 9.81\ \text{m/s}^2 \times 0.200\ \text{m} = 0.196\ \text{N}\cdot\text{m} \]

and our card gives 0.0736 N·m. The assumed answer is about 2.7 times ours, and it would "show" that the servo fails when the team's actual arm passes. The reply is not stupid. It answered a different problem.

**Step 3: Draw the conclusion.** The weak prompt does not fail because the assistant is bad. It fails because the question is under-framed. The remaining sections teach the parts of a prompt one at a time. The 10 parts, listed with the section that teaches each, are collected in a table in "Assembling the Prompt" at the end of this half.

The Learning MicroPython book has a short guide to [prompt basics for hardware code](https://dmccreary.github.io/learning-micropython/chapters/22-advanced-hardware-ai/#prompt-engineering-basics). It gives four rules for the Pico: name the hardware, name the pins, describe what should happen, and ask for an explanation. Those rules are a good start. This chapter adds what an engineer needs on top of them: units, assumptions, constraints, a format that is easy to check, and a way to compare the reply with your own estimate.

### Prompt Goal Statement

A **prompt goal statement** is a sentence at the start of a prompt that says exactly what you want the assistant to produce. It names the deliverable (a number, a table, an explanation, a program, a critique), the quantity or topic, and the condition. It is the one line you cannot leave out, because without it the assistant picks a goal for you.

Compare the verbs. "Tell me about torque" asks for an essay. "Explain why torque falls as the arm rises" asks for an explanation. "Calculate the shoulder torque for the card below and say whether it meets the requirement" asks for a number and a verdict. Each goal produces a different reply, and only the third can be checked against your estimate.

Write the goal in one sentence with one main verb, and keep a single goal per prompt. When you need three things, you probably have three subproblems, as the decomposition section showed.

**Worked example.** Rewrite a weak goal for the sensor-pod problem.

**Step 1: Start with the weak goal.** "Help me with the arm."

**Step 2: Name the deliverable.** A number and a verdict, not general help.

**Step 3: Name the quantity and the condition.** The shoulder torque, with the arm horizontal.

**Step 4: Write the result.** "Calculate the torque the shoulder servo must supply to hold a sensor pod with the arm horizontal, and say whether it meets my requirement." The goal now fits on one line, has one verb, and says what a correct reply looks like, which is a torque in N·m and a pass or fail.

### Givens in a Prompt

**Givens in a prompt** are the facts and values from your problem card that you state in the prompt, each with a number, a unit, and, where it matters, its source. They are the part of your problem card that the assistant cannot know and must not invent.

State every value the assistant needs and nothing it does not. A prompt padded with irrelevant detail hides the useful values, and Chapter 2 noted that models can use information in the middle of a long input less reliably than at the ends. Give each given on its own line or as a short list so that you can check it against your card.

Mark how sure you are. "Pod mass 50 g, weighed on a kitchen scale" and "stall torque 0.18 N·m, from memory, please flag if this looks wrong" tell the assistant which values to treat as solid and which to question. Never paste a number you invented and let it pass as measured.

**Worked example.** Write the givens for the card.

**Step 1: Copy the givens from the card, with sources.**

- Pod mass: 50 g, weighed on a scale.
- Forearm length: 150 mm from the shoulder axis to the pod, measured with a ruler, pod at the end.
- Servo stall torque: 0.18 N·m, from the data sheet, to be confirmed.

**Step 2: Remove what does not help.** The teammate's remark about the Pico's 3.3 V pin does not belong in a torque prompt. It would send the assistant to answer a power question you have not asked, and you will ask that question separately as the S4 subproblem.

**Step 3: Write the line.** "Givens: pod mass 50 g; link length 150 mm, with the pod at the end; servo stall torque 0.18 N·m (from the data sheet, which I will confirm)."

### Units in a Prompt

**Units in a prompt** are the unit system and unit rules you state, so the assistant interprets every number correctly and answers in the units you want. Name the system ("use SI units"), give a unit for every number you state, and ask for a unit in every result.

Without units, the assistant guesses, and a guess can be off by a large factor. Suppose the prompt says only "mass 50, length 150," and the assistant reads the 50 as kilograms and the 150 as millimeters. It calculates \( 50 \times 9.81 \times 0.150 = 73.6 \) N·m, which is 1000 times the correct 0.0736 N·m. The trap works the other way too. The correct answer is also 73.6 N·mm, so a bare "73.6" is right in one unit and 1000 times too large in the other. State the unit you want back: "Give the torque in N·m."

### Assumptions in a Prompt

**Assumptions in a prompt** are the simplifications you state on purpose so that the assistant works the problem you framed and not another one. They are the assumption list from your card, copied into the prompt. If you do not write them, the assistant still makes some, and it may not say which.

For the sensor-pod arm, the list is short: the link has no mass, the arm is held still, and the pod's weight acts at the end of the link. If you do want the assistant to propose assumptions, say so, and treat each one as a suggestion to check.

**Worked example.** Two replies to the same prompt, labeled illustrative and not output from any particular assistant.

- **Reply A:** "Result: 0.074 N·m, PASS."
- **Reply B:** "Result: 0.092 N·m, FAIL."

**Step 1: Compare with your own number.** Your hand calculation with the stated assumptions is 0.0736 N·m, so Reply A matches.

**Step 2: Investigate the difference.** Reply B differs by 0.018 N·m. Reading its steps shows that it added a 25 g link, an assumption the prompt never gave. Its arithmetic is correct, and its answer is more realistic than A's, but it solved a different problem than the one stated.

**Step 3: Decide what to do.** Neither reply is a mistake by itself. The prompt left a door open. The fix is to state "the link has no mass" or to state "the link has a mass of 25 g," depending on which problem you want answered.

!!! mascot-warning "Silent Assumptions"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    An assistant uses assumptions even when you give none, and it often does not say so. Add the line "List every assumption you used," then compare that list with yours; any difference explains a difference in the answer.

### Constraints in a Prompt

**Constraints in a prompt** are the requirements and limits from your card that you state so the assistant stays inside them. They cover both parts of the earlier split: the requirement the answer must meet and the constraints on what you may change.

Without constraints, the assistant solves the problem in the easiest way, which is often the way you cannot use. Ask it to make the pod arm strong enough with no limits, and it may suggest a larger servo, a gear train, or a metal link. Each is a fine idea that the equipment constraint rules out. State the limit once and the replies stay in the space you can build.

Write constraints as short, testable statements. "The required torque must be at most half the stall torque." "I cannot change the servo." "The link is printed in PLA on the lab printer." When the work involves the Pico, include the electrical rules, and name the board: "Board: Raspberry Pi Pico 2 W. The servo runs from a separate supply that matches its data sheet voltage, with its ground shared with the Pico. Never power the servo from a Pico pin."

**Worked example.** Add constraints to the torque prompt.

**Step 1: Copy the requirement.** "Requirement: the required torque must be at most half the stall torque."

**Step 2: Copy the equipment constraint.** "Constraint: I cannot change the servo."

**Step 3: Check what each one does.** The requirement tells the assistant what pass and fail mean, so it can return a verdict instead of a number alone. The constraint keeps it from solving a failure by recommending a bigger servo. In the earlier worked example, a failed check led the team to shorten the link, because the servo was fixed. The prompt now tells the assistant the same thing.

### Output Format Request

An **output format request** is a line that tells the assistant what shape the reply must take: a table, a numbered list, a fixed last line, a code block, or a length limit. A reply in a shape you chose is far faster to check, to compare with your hand calculation, and to paste into your notes.

Choose a format by asking what you will do with the reply. If you will compare a number, ask for a fixed last line. If you will check units, ask for a table of givens in SI units. If you will reuse it in a report, ask for the headings you want. Fixed words help. A reply that ends with "Result: <value> N·m, PASS or FAIL" can be scanned at a glance, and ten replies to ten variations can be compared in a minute.

**Worked example.** Add a format request to the torque prompt.

**Step 1: Decide what you need to check.** The unit conversions, each step, and the final number.

**Step 2: Write the request.** "Format: a table of the givens in SI units, then the numbered steps, then one last line that reads 'Result: <value> N·m, PASS or FAIL'."

**Step 3: Predict what you will see.** The table should show 0.050 kg and 0.150 m, the steps should name \( \tau = m\,g\,d \), and the last line should hold a number close to your 0.074 N·m. If the table shows 50 kg, the error is in the first rows, and you found it without reading a paragraph.

### Audience and Level Setting

**Audience and level setting** tells the assistant who the reply is for and how much background to assume, so it picks vocabulary and detail that fit the reader. A level setting is only a hint, but it measurably changes the answer: terms are defined or skipped, steps are spelled out or merged.

State the reader and the gaps: "I am a first-year engineering student who has not taken statics. Define any term you use." That sentence does two jobs. It asks for plain language, and it makes unfamiliar terms visible, so you can look them up and check them. Without it, the assistant may reach for words such as "moment arm" and "free-body diagram" with no definition.

You can also set the audience to someone else. A reply meant for a teammate who will build the arm, for a lab report, or for a client with no engineering background needs a different level each time.

**Worked example.** Set the level for the torque prompt.

**Step 1: Name the reader.** The reader is a first-year student who knows \( \tau = m\,g\,d \) from Chapter 1 but not statics.

**Step 2: Name the unfamiliar words you want defined.** Any word that is not in Chapter 1.

**Step 3: Write the line.** "Audience: a first-year engineering student who has not taken statics. Define any term you use." If the first reply is too simple or too long, change the line and ask again rather than arguing with the reply.

### Role Prompting

**Role prompting** asks the assistant to answer as a stated kind of person, such as a tutor, a reviewer, or a skeptical checker. A role shifts the tone, the focus, and the kind of checks the reply includes. It is a quick way to change *how* the assistant helps without changing the facts you gave it.

Three roles are useful in this course. A *tutor* explains each step patiently. A *reviewer* reads your problem card and looks for missing fields. A *skeptic* tries to find where an answer could be wrong. You can start a conversation with a tutor and later ask the same assistant to switch to reviewer for the same card.

**Worked example.** Use a reviewer role on the problem card.

**Step 1: Paste the card and name the role.** "Act as a skeptical reviewer. Here is my problem card. Find the weakest assumption and the most likely missing given."

**Step 2: Predict the reply.** You expect it to mention the link mass, since you found that gap yourself in the assumption section.

**Step 3: Read the reply as a claim.** If it names the link mass, the role found what you found. If it names something new, such as the servo's torque at different angles, check that against the data sheet before you accept it.

!!! mascot-warning "A Role Is Not a Credential"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    "Act as a senior engineer" changes the voice of a reply, not its accuracy, and a wrong number in a confident voice is still wrong. Check a role-played answer with the same estimate and units you would use on any other.

### Worked Example in a Prompt

A **worked example in a prompt** is a short solved case that you include to show the assistant the method and the layout you want. The assistant matches the pattern. Use a *different* case from your real one, with different numbers, and label it "example." If you reuse your real numbers, the assistant may copy the example's answer.

For the torque prompt, the Chapter 1 marker works well: "For a different case, a 20 g marker at 150 mm needs \( 0.020 \times 9.81 \times 0.150 = 0.029 \) N·m." It shows the formula, the unit conversions, and the rounding in one line.

### Step-by-Step Request

A **step-by-step request** asks the assistant to show its working in numbered steps and to name each formula before using it. It does not make the reasoning correct. It makes the reasoning *visible*, so you can find which step is wrong, which a bare final number never lets you do. Chapter 2 noted that long chains of reasoning have more places to fail, so ask for short steps and check each one.

### Assembling the Prompt

Put the parts together. The table collects the ten parts of a prompt, the question each answers, and the line it takes in the torque prompt.

| Part | Question it answers | Taught in |
|---|---|---|
| Role | How should the assistant help? | Role Prompting |
| Audience and level | Who is the reply for, and how much background? | Audience and Level Setting |
| Goal | What exactly should it produce? | Prompt Goal Statement |
| Givens | What values, with units and sources? | Givens in a Prompt |
| Assumptions | What may it pretend is true? | Assumptions in a Prompt |
| Constraints | What must it meet, and what may it not change? | Constraints in a Prompt |
| Units | In what units should it work and answer? | Units in a Prompt |
| Method | Should it show steps? | Step-by-Step Request |
| Example | What does a solved case look like? | Worked Example in a Prompt |
| Format | What shape should the reply take? | Output Format Request |

Here is the whole prompt for the sensor-pod problem.

```text
Role: Act as a patient mechanical engineering tutor.
Audience: I am a first-year engineering student who has not taken statics. Define any term you use.
Goal: Calculate the torque the shoulder servo must supply to hold a sensor pod with the arm horizontal, and say whether it meets my requirement.
Givens: pod mass 50 g; link length 150 mm, with the pod at the end; servo stall torque 0.18 N·m (from the data sheet, which I will confirm).
Assumptions: the link has no mass; the arm is held still; the weight of the pod acts at the end of the link.
Requirement: the required torque must be at most half the stall torque.
Constraint: I cannot change the servo.
Units: Use SI units. Convert grams to kilograms and millimeters to meters, and show the unit in every step.
Method: Work step by step. Name the formula before you use it.
Example: For a different case, a 20 g marker at 150 mm needs 0.020 kg × 9.81 m/s² × 0.150 m = 0.029 N·m.
Format: A table of the givens in SI units, then the numbered steps, then one last line that reads "Result: <value> N·m, PASS or FAIL".
```

!!! mascot-tip "Keep the Card as a Template"
    ![Gage giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Save your problem card as a text file whose field names match the prompt lines above. Next time you only change the numbers, and an empty field shows up before you press send.

**Worked example.** Run the course loop on this prompt.

**Step 1: Predict.** Before you send anything, you already have the hand calculation: \( 0.050 \times 9.81 \times 0.150 = 0.0736 \) N·m, which is 82% of the 0.09 N·m limit, so PASS.

**Step 2: Ask.** Send the prompt.

**Step 3: Check.** Read the table first. It should show 0.050 kg and 0.150 m. Read the steps for the formula and the units. Compare the last line with 0.0736. A reply of "0.0736 N·m, PASS" matches. A reply of "0.736 N·m, FAIL" is ten times too large, and the steps will show where the decimal moved. Ask the assistant to recheck only that step, and verify it yourself.

**Step 4: Measure.** On the bench, weigh the pod and the link, measure the length, and hold the pod on the real arm. [Chapter 5](../05-verifying-ai-output/index.md) covers a full routine for checking answers.

**Step 5: Explain.** If the real arm sags or the servo runs hot at a load the calculation allowed, trace the gap to an assumption: link mass, friction, or the servo's real torque.

The last simulation gives you eight altered prompts and asks which part of the prompt each one weakens.

#### Diagram: Prompt Element Diagnoser

<iframe src="../../sims/prompt-element-diagnoser/main.html" width="100%" height="567px" scrolling="no"></iframe>

[Run Prompt Element Diagnoser Fullscreen](../../sims/prompt-element-diagnoser/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Prompt Element Diagnoser</summary>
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
</details>

## Key Takeaways

- **Structured problem solving** is a written sequence: restate, list givens and unknowns, state assumptions, state requirements and constraints, decompose, sketch, calculate and check, then judge.
- **Givens and unknowns**: write each given as a symbol, number, unit, and source. The unknown is a quantity, never a yes-or-no question.
- An **engineering assumption** must be written down, have a known direction of error, and have a test. Be most careful with assumptions that make the design look easier.
- A **requirement** is measurable and testable. A **constraint** limits the choices you may make. A requirement describes the result, and a constraint tells you which knobs you may turn.
- **Problem decomposition** splits a task into subproblems small enough to estimate and check, with a dependency order.
- An **engineering sketch** shows geometry, force directions, dimensions, and the unknown. It catches errors such as using the link length where the horizontal distance belongs.
- **Engineering judgment** decides what a number means when it sits close to a limit, using the uncertainty of each input.
- A **prompt** is the only information the assistant has about your situation, so write your problem card into it.
- Give the assistant a **prompt goal statement**, **givens in a prompt**, **units in a prompt**, **assumptions in a prompt**, and **constraints in a prompt**.
- Shape the reply with an **output format request**, **audience and level setting**, and, where useful, **role prompting**, a **worked example in a prompt**, and a **step-by-step request**.
- Predict first with a hand calculation, then compare the reply with it.

!!! mascot-celebration "You Can Frame a Problem and Prompt It"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now turn a vague task such as "make the arm lift the pod" into a problem card with givens, unknowns, assumptions, requirements, and constraints, and then into a prompt whose answer you can check against your own 0.074 N·m. That is the skill every later chapter relies on.
