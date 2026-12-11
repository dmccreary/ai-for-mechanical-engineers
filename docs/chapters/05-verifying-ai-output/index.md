---
title: "Verifying AI Output"
description: "How to treat an AI answer as a claim and test it: predict first, then check units, magnitude, sign, limiting cases, assumptions, independent methods, data sheets and references, find the first wrong step, match effort to stakes, and keep a verification log."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 16:25:40"
version: 1.11
---

# Verifying AI Output

## Summary

This chapter is the core of the course. It teaches the predict, ask, check loop and a set of checks (units, magnitude, sign, limiting cases, conservation, and independent methods), plus how to check sources and datasheets, find the first wrong step, and keep a verification log. After it, students can decide how much checking an answer deserves.

## Concepts Covered

This chapter covers the following 24 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| AI Output as a Claim | 170 |
| Predict-Ask-Check Loop | 13 |
| Unit Check | 20 |
| Magnitude Check | 24 |
| Sign and Direction Check | 1 |
| Hidden Assumption | 8 |
| Primary Source | 97 |
| Self-Consistency Check | 2 |
| Prediction Before Asking | 8 |
| Limiting Case Check | 18 |
| Independent Method Check | 5 |
| Missing Constraint | 1 |
| First Wrong Step | 1 |
| Source Reliability | 8 |
| Datasheet | 84 |
| Engineering Handbook | 3 |
| Cross-Assistant Check | 1 |
| Special Value Check | 3 |
| Conservation Law Check | 1 |
| Hand Calculation Spot Check | 1 |
| Reference Verification | 7 |
| Stakes-Based Verification | 3 |
| Verification Checklist | 6 |
| Verification Log | 3 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Engineering, Units, and Estimation](../01-engineering-units-estimation/index.md)
- [Chapter 2: How AI Assistants Work and Where They Fail](../02-how-ai-assistants-work/index.md)
- [Chapter 3: Framing Engineering Problems and Writing Prompts](../03-framing-problems-prompts/index.md)
- [Chapter 4: Context, Privacy, and Prompt Iteration](../04-context-privacy-iteration/index.md)

---

!!! mascot-welcome "Your Checking Toolbox"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    This is the chapter where the course loop earns its keep. By the end you will own a dozen quick checks, and you will know which one to reach for when an assistant hands you a confident number. Trust, then measure!

Chapter 4 ended with a reply that matched your hand estimate, and the advice was to stop rewording and go measure. Real replies seldom end that tidily. More often the answer is close but not equal, or you have no estimate to compare it with, or the reply holds five claims and gives no hint which one is shaky. This chapter is about what you do in that moment.

One example runs through the chapter, the sensor-pod arm from Chapters 3 and 4: a 50 g pod on a 150 mm printed link of 25 g, held by one servo at the shoulder. All numbers are illustrative, and every "assistant reply" quoted here was written for this book. None came from a particular product.

The chapter builds the checks in four groups. First comes the way of thinking that makes checking natural. Then come checks on numbers, checks on reasoning, checks on assumptions and method, and checks on sources. The last sections cover finding the step where a reply goes wrong, deciding how much checking a decision deserves, and putting it all into a routine with a written record.

## AI Output as a Claim

**AI output as a claim** is the habit of treating every statement an assistant produces as a proposal that has not yet been tested. A claim may well be true. It has just not earned the name *result*. In this book a **result** is a claim that has survived at least one check that could have shown it wrong.

Chapter 2 gave the reason. An assistant writes the text that fits, and its tone carries no information about whether the content is correct. So the evidence has to come from outside the reply. The table shows how a claim climbs from "read" to "relied on."

| Level | What has happened to the claim | Example with the pod torque | What you may do with it |
|---|---|---|---|
| 0. Unchecked | You read it | "The torque is 0.0736 N·m" | Treat as a lead. Do not put it in a report. |
| 1. Plausible | It passed your prediction or a magnitude check | It sits inside your bracket of 0.07 to 0.11 N·m | Use for a rough decision, and keep checking |
| 2. Corroborated | It agrees with an independent method or a primary source | A second calculation route and the data sheet agree | Use in a design calculation |
| 3. Measured | It agrees with a measurement on the real system | The held pod does not make the servo overheat | Use for a decision that matters |

Most of this chapter is about the move from level 0 to level 2, and the lab chapters later in the book supply level 3.

A reply is not one claim. It is a bundle, and each kind of claim is best tested a different way. Splitting the bundle is the first skill.

| Kind of claim | Example | Cheapest check that could catch it wrong |
|---|---|---|
| A number | "Torque is 0.0736 N·m" | Compare with your prediction |
| A unit or conversion | "60 rpm is 60 rad/s" | Carry the units through |
| A formula | "\( T = 2\pi\sqrt{g/L} \)" | Test it at a case where you know the answer |
| A fact or property | "6061-T6 has yield strength about 276 MPa" | Read the data sheet |
| A source | "Hartwell and Ng (2019) shows this" | Find the document yourself |
| An assumption | "Treat the link as massless" | Compare with your problem card |
| A verdict | "The requirement is met" | Check it against the number and the limit in the same reply |
| Code behavior | "This blinks the LED once per second" | Run it and read the output (Chapters 7 and 8) |

**Worked example.** You ask whether the shoulder servo can hold the pod, and the reply says: "The pod torque is 0.0736 N·m. The servo's stall torque is 0.18 N·m, so you are at 41% of stall and the design is safe." Split it into claims and decide how each can be tested.

**Step 1: List the claims.** (a) Pod torque is 0.0736 N·m. (b) Stall torque is 0.18 N·m. (c) The pod torque is 41% of stall. (d) The design is safe.

**Step 2: Test what you can in a minute.** For (a), \( 0.050 \times 9.81 \times 0.150 = 0.0736 \) N·m, so (a) passes. For (c), \( 0.0736 / 0.18 = 0.41 \), so the arithmetic passes.

**Step 3: Mark what you cannot test from the reply.** Claim (b) names no voltage and no document, so it needs a data sheet. Claim (d) is a verdict, and it uses only the pod. The link's 25 g has been left out, and Chapter 3 showed that it changes the answer.

**Step 4: State the status.** Two claims are arithmetic that checks out, one is a fact with no source, and one is a verdict resting on an unstated assumption. Nothing here is false yet, and nothing is a result yet.

!!! mascot-thinking "A Check Must Be Able to Fail"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Before you run a check, ask what outcome would make you reject the claim. Asking the same assistant "Are you sure?" cannot fail in a new way, so it is not a check.

## The Predict-Ask-Check Loop

The **predict-ask-check loop** is the first three steps of the course loop of predict, ask, check, measure, and explain. You write down what you expect, you ask the assistant, and you compare the reply with your expectation and test the parts that need testing. Chapter 4 used this loop to revise a prompt. Here it is the whole point, and the comparison has three possible outcomes.

- **Agree.** The reply falls inside your tolerance and uses only assumptions you accepted. The claim reaches level 1, and your next move is an independent check or a measurement.
- **Disagree.** The two numbers differ by more than your tolerance. Do not average them. One of three suspects is wrong: the reply, your prediction, or the problem statement you gave the assistant.
- **No prediction.** You have nothing to compare with, so every reply looks equally believable. This is the failure the next section prevents.

### Prediction Before Asking

**Prediction before asking** means writing your own estimate, with a tolerance, before you open the chat. The order matters because of anchoring. **Anchoring** is the pull of the first number you see: once you have read 0.094, your own guess drifts toward 0.094 without your noticing. An estimate written first cannot drift.

A usable prediction has two parts. The first is a number from a quick calculation, using the methods of Chapter 1 such as a Fermi estimate or rounding \( g \) to 10 m/s². The second is a tolerance, which you choose from how rough the estimate is. A rounded hand calculation is good to about 30%. A careful calculation with measured inputs can be held to 5%.

**Worked example.** A second pod of 80 g sits 120 mm from the shoulder axis. You want the pod torque.

**Step 1: Predict.** The weight is about \( 0.08 \times 10 = 0.8 \) N. Times 0.12 m gives about 0.096 N·m. Call it 0.1 N·m with a tolerance of 30%, so the bracket is 0.07 to 0.13 N·m.

**Step 2: Ask.** The assistant replies "The pod torque is 0.942 N·m."

**Step 3: Compare.** 0.942 is more than seven times the top of the bracket. The outcome is *disagree*, so run through the three suspects.

**Step 4: Test each suspect.** Your estimate: the exact calculation is \( 0.080 \times 9.81 \times 0.120 = 0.0942 \) N·m, so the prediction holds. The problem statement: you read your prompt and it says "80 g," so it is fine. That leaves the reply. Its number is ten times the exact value, which is what you get by using 0.8 kg in place of 0.080 kg.

**Step 5: Decide.** You discard the reply's number and keep your own. You do not yet know *why* the assistant slipped, and you do not need to. Finding the step where it went wrong is the topic of a later section.

!!! mascot-tip "Stamp It Before You Open the Chat"
    ![Gage giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Write the prediction in your notebook with the time, then open the chat. If you cannot write one, that is useful news. The problem is probably not framed yet, so go back to your problem card from Chapter 3.

## Checks on Numbers

The first group of checks needs no physics beyond what you already know. Each one compares a number with something you trust. They are fast, so run them on every reply.

### Unit Check

A **unit check** is carrying the unit of every quantity through each step of a reply and confirming that the final unit is the one the question asked for. Chapter 1 taught dimensional analysis for equations. The unit check applies the same discipline to the *numbers in a reply*, where the slips are usually prefixes and special units. The common ones are listed here.

| Slip | What it looks like | How it shows up |
|---|---|---|
| Revolutions per minute used as radians per second | "60 rpm" multiplied in directly | The answer is off by about 9.5 times |
| Degrees used as radians, or the reverse | An angle of 30 put into a formula that expects radians | A wrong trig value |
| Grams used as kilograms | "50 g" entered as 50 | An answer 1,000 times too large |
| Millimeters used as meters | "150 mm" entered as 150 | An answer 1,000 times too large |
| Force and mass confused | Newtons and kilograms mixed in one product | A final unit that is not the one asked for |

**Worked example.** An assistant says: "The servo's output power is torque times speed: \( 0.050\ \text{N}\cdot\text{m} \times 60\ \text{rpm} = 3.0\ \text{W} \)."

**Step 1: Carry the units.** The product has the unit N·m·rpm, which is torque times revolutions per minute. A watt is a joule per second, which is N·m per second. The unit does not match.

**Step 2: Convert to a matching unit.** One revolution is \( 2\pi \) radians and one minute is 60 s, so

\[ 60\ \text{rpm} = 60 \times \frac{2\pi\ \text{rad}}{60\ \text{s}} = 6.283\ \text{rad/s} \]

The radian is a ratio of two lengths, so it carries no dimension.

**Step 3: Recompute.** \( P = 0.050 \times 6.283 = 0.314 \) W.

**Step 4: Compare.** The reply's 3.0 W is about 9.5 times the correct 0.314 W. It simply multiplied 0.050 by 60. The sentence around the number looked perfectly sound.

!!! mascot-warning "Check the Angle Unit in Code"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Python's math.sin and math.cos expect radians, and an assistant often forgets. With a 30 as input you get -0.988 instead of 0.5. Convert with math.radians(30) before the call, and print one test value you know, such as the sine of 30 degrees.

### Magnitude Check

A **magnitude check** is comparing the size of an answer with your prediction and with a benchmark you trust, such as a physical limit, a known density, or a supply rating. Chapter 1 taught the order of magnitude. The magnitude check uses it as a test on one specific reply, and it adds a second kind of reference: limits that the answer must stay inside. Useful anchors for this course include the servo's stall torque, the 0.5 A that a USB 2.0 port supplies, and the densities of water (about 1 g/cm³) and steel (about 7.85 g/cm³).

**Worked example.** An assistant says: "A solid printed link, 150 mm long, 20 mm wide, and 5 mm thick, has a mass of 187 g."

**Step 1: Find the volume.** \( 150 \times 20 \times 5 = 15{,}000\ \text{mm}^3 = 15\ \text{cm}^3 \).

**Step 2: Find the density the reply implies.** \( 187\ \text{g} / 15\ \text{cm}^3 = 12.5\ \text{g/cm}^3 \).

**Step 3: Compare with anchors.** Steel is about 7.85 g/cm³ and lead is about 11.3 g/cm³. A plastic link cannot be denser than lead. Water would give 15 g, and plastics are a little denser than water.

**Step 4: Estimate and conclude.** A typical solid PLA density is about 1.24 g/cm³, a value to confirm against your filament's data sheet. That gives \( 15 \times 1.24 = 18.6 \) g, and a printed link with infill weighs less. The reply is off by a factor of ten, and the likely cause is a misplaced decimal point. The check took one multiplication and a memory of two densities.

### Sign and Direction Check

A **sign and direction check** asks whether an answer moves the right way when an input changes, and whether its sign agrees with the physical situation. It needs no number at all. It asks "should this go up or down?" and "should this push or pull?" before reading the value. Sign mistakes are common in angles, torques, and velocities because conventions differ, and an assistant often picks one without saying so.

**Worked example.** A reply says: "Tilting the arm to 30° above horizontal raises the shoulder torque from 0.092 N·m to 0.106 N·m." Raising the arm moves the weights closer to the shoulder's vertical line, so the lever arm shrinks and the torque should fall. The reply moved the wrong way. The right value is \( 0.092 \cos 30^\circ = 0.0797 \) N·m. The wrong number equals \( 0.092 / \cos 30^\circ \), so it divided where it should have multiplied.

### Hand Calculation Spot Check

A **hand calculation spot check** is recomputing one step of a reply yourself, with a calculator or a few lines of code, using the inputs the reply states. Choose the step that has the largest effect on the answer or the step that looks odd. The spot check verifies only that step. A pass tells you nothing about the steps you skipped, so treat it as a sample. Chapter 2 showed that arithmetic is where assistants slip while sounding sure. The cure is to let a calculator do the arithmetic.

**Worked example.** A reply gives the link's torque as "0.025 × 9.81 × 0.075 = 0.0214 N·m." Recomputing the product gives 0.0184 N·m. The reply is 16% too high, a slip small enough to pass a rough magnitude check. Only the spot check finds it.

## Checks on Reasoning

The next group tests a formula or an argument, not a single number. They matter most when an assistant gives you an equation you did not already know.

### Limiting Case Check

A **limiting case check** tests a formula by pushing one quantity to an extreme where the physical outcome is known, such as zero, very large, or equal to another quantity. You say in words what must happen, then substitute and see whether the formula agrees. A formula that fails at an extreme is wrong. A formula that passes is only consistent at the extremes, and a wrong constant such as a missing ½ can survive.

!!! mascot-encourage "Choosing the Test Is the Hard Part"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If limiting cases feel slippery at first, that is normal, and you already did something similar when you checked units in Chapter 1. Start with three questions about any formula: what happens when one input is zero, what happens when it is huge, and what must equal what.

**Worked example.** The HC-SR04 echo line puts out 5 V, and a Pico pin must never see it. A voltage divider cuts the voltage. The echo line connects through \( R_1 \) to a junction, and \( R_2 \) runs from the junction to ground. The Pico pin connects to the junction. An assistant gives the formula

\[ V_{\text{out}} = V_{\text{in}} \frac{R_1}{R_1 + R_2} \]

With \( V_{\text{in}} = 5\ \text{V} \), \( R_1 = 1\ \text{k}\Omega \), and \( R_2 = 2\ \text{k}\Omega \), it gives 1.67 V. That value is believable, the unit is volts, and the size is sensible. A magnitude check passes it.

**Step 1: Say what must happen.** If \( R_2 \) is replaced by a wire (0 Ω), the junction is tied to ground and \( V_{\text{out}} \) must be 0 V. If \( R_2 \) is removed (very large), no current flows, there is no drop across \( R_1 \), and \( V_{\text{out}} \) must rise to \( V_{\text{in}} \).

**Step 2: Substitute.** At \( R_2 = 0 \), the reply's formula gives \( 5 \times 1000/1000 = 5\ \text{V} \). It should be 0 V. At \( R_2 = 1\ \text{M}\Omega \), it gives \( 5 \times 1000 / 1{,}001{,}000 = 0.005\ \text{V} \). It should be about 5 V.

**Step 3: Conclude and repair.** The formula fails both limits, because it has the resistors swapped. The correct form is \( V_{\text{out}} = V_{\text{in}} R_2/(R_1+R_2) \). That gives \( 5 \times 2000/3000 = 3.33 \) V for these resistors, which is the value the divider is designed to deliver.

**Step 4: Measure.** Before the echo line goes anywhere near a Pico pin, feed the top of \( R_1 \) from the 5 V supply you use for the sensor, leave the junction unconnected, and read the junction with a multimeter. You expect about 3.3 V. Connect the junction to the pin only after the reading is right. The [3.3 V and 5 V logic](https://dmccreary.github.io/learning-micropython/chapters/04-microcontrollers-hardware/#33-v-vs-5-v-logic-levels) section of the Learning MicroPython book explains why the board needs it.

### Special Value Check

A **special value check** substitutes a value for which you know the exact answer, such as 0°, 60°, 90°, or two equal quantities, and checks that the formula returns it. It differs from the limiting case check in one way. A limiting case pushes toward an extreme, while a special value is any convenient point where the answer is exactly known, even in the middle of the range.

The test value has to separate right formulas from wrong ones. At 45° the sine and cosine are equal, so a swapped sine and cosine pass.

**Worked example.** From Chapter 3, the pod and the 25 g link together load the shoulder with 0.092 N·m when the arm is horizontal. An assistant gives the torque at an angle \( \theta \) above horizontal as

\[ \tau(\theta) = 0.092 \sin\theta\ \text{N}\cdot\text{m} \]

**Step 1: Test the horizontal arm.** At \( \theta = 0^\circ \), the horizontal torque must be 0.092 N·m. The formula gives 0. It fails.

**Step 2: Test a second special value.** At \( \theta = 60^\circ \), the lever arm is half its horizontal length, so the torque must be \( 0.092 \times 0.5 = 0.046 \) N·m. The formula gives \( 0.092 \times 0.866 = 0.080 \) N·m. It fails again.

**Step 3: Try the bad test value.** At \( \theta = 45^\circ \) the formula gives 0.065 N·m, and the correct form gives the same. A check at 45° alone would have missed the error.

**Step 4: Repair.** The correct form is \( \tau(\theta) = 0.092\cos\theta \). It gives 0.092 at 0°, 0.046 at 60°, and 0 at 90°. A pass at those three points is still only partial evidence, so the next step is an independent method or a measurement.

The simulation lets you practice both checks. For three pairs of formulas (the divider, the arm angle, and the pendulum period from Chapter 1), you choose the tests to run, watch both formulas answer, and keep the one that survives.

#### Diagram: Limiting Case Probe

<iframe src="../../sims/limiting-case-probe/main.html" width="100%" height="652px" scrolling="no"></iframe>

[Run Limiting Case Probe Fullscreen](../../sims/limiting-case-probe/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Limiting Case Probe</summary>
Type: microsim
**sim-id:** limiting-case-probe<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge which of two candidate formulas to keep in each of three scenarios, after choosing the limiting-case or special-value tests to run, with all three judgments correct.

**Prerequisites:** limiting case check, special value check, and the voltage divider, arm torque, and pendulum examples (all defined in the sections "Limiting Case Check" and "Special Value Check" above, and the pendulum period formula from Chapter 1).

**Evidence of Mastery:** In each scenario the learner runs at least one test, then commits to formula A or formula B. A commit is correct when it matches the key in Content. Mastery is 3 of 3 correct commits. Running tests is exploration. The commit is the evidence. The sim also records, for each scenario, whether the learner ran a test that separates the two formulas before committing.

**Misconceptions:** (1) A formula that gives a sensible-looking number is right. (2) Any test value is as good as any other. (3) A formula that passes one test is correct.

**Instructional Rationale:** Evaluate-level work needs a decision with a reason. Letting the learner choose the tests, and showing that some tests cannot tell the formulas apart, makes the skill the learner practices the choice of test and not only the reading of a result.

**Content:**

There are three scenarios, always in this order. Each shows two candidate formulas, A and B, labeled only "Formula A" and "Formula B". The learner may run any of four tests for the scenario, each as many times as wanted. A test shows what must happen physically, the value each formula gives, and whether each formula agrees.

Scenario 1: the echo-line voltage divider. The echo line connects through R1 to a junction, R2 runs from the junction to ground, and the Pico pin connects to the junction. Fixed values: V_in = 5.0 V and R1 = 1.0 kΩ.

- Formula A: V_out = V_in × R2 / (R1 + R2)
- Formula B: V_out = V_in × R1 / (R1 + R2)
- Key: keep A.

| Test | Expected physical result | Formula A | Formula B | Separates the formulas? |
|---|---|---|---|---|
| R2 = 0 Ω (junction tied to ground) | 0 V | 0 V, agrees | 5.0 V, disagrees | Yes |
| R2 = 1.0 MΩ (very large, almost open) | About 5.0 V | 4.995 V, agrees | 0.005 V, disagrees | Yes |
| R2 = R1 = 1.0 kΩ | 2.5 V, half of V_in by symmetry | 2.5 V, agrees | 2.5 V, agrees | No |
| V_in = 0 V | 0 V | 0 V, agrees | 0 V, agrees | No |

Scenario 2: shoulder torque against arm angle θ, measured above horizontal. The horizontal torque is 0.092 N·m (Chapter 3).

- Formula A: τ = 0.092 sin θ N·m
- Formula B: τ = 0.092 cos θ N·m
- Key: keep B.

| Test | Expected physical result | Formula A | Formula B | Separates the formulas? |
|---|---|---|---|---|
| θ = 0° (arm horizontal) | 0.092 N·m, the worst case | 0 N·m, disagrees | 0.092 N·m, agrees | Yes |
| θ = 90° (arm straight up) | 0 N·m, the weights are over the axis | 0.092 N·m, disagrees | 0 N·m, agrees | Yes |
| θ = 60° | 0.046 N·m, half the horizontal value | 0.080 N·m, disagrees | 0.046 N·m, agrees | Yes |
| θ = 45° | 0.065 N·m (0.092 × 0.707) | 0.065 N·m, agrees | 0.065 N·m, agrees | No |

Scenario 3: period T of a simple pendulum of length L, with g = 9.81 m/s².

- Formula A: T = 2π √(g / L)
- Formula B: T = 2π √(L / g)
- Key: keep B.

| Test | Expected physical result | Formula A | Formula B | Separates the formulas? |
|---|---|---|---|---|
| L = 1.00 m, then L = 4.00 m | Quadrupling the length doubles the period | 19.68 s, then 9.84 s (halves), disagrees | 2.01 s, then 4.01 s (doubles), agrees | Yes |
| L = 1.00 m, then L = 100 m | A longer pendulum has a longer period | 19.68 s, then 1.97 s (shorter), disagrees | 2.01 s, then 20.06 s (longer), agrees | Yes |
| L = 0.01 m (almost no length) | A very short period | 196.8 s, disagrees | 0.20 s, agrees | Yes |
| Bob mass doubled from 0.10 kg to 0.20 kg | The period does not change | Unchanged, agrees | Unchanged, agrees | No |

**Provenance:** The divider and arm formulas and values come from this chapter's sections "Limiting Case Check" and "Special Value Check". The pendulum formula comes from Chapter 1. Computed values are rounded to the digits shown. The values are illustrative for a teaching circuit, a teaching arm, and an ideal pendulum.

**Rules:** All computed values come from the formulas shown, with the fixed values listed. Values are shown to the digits listed in Content. The "Separates the formulas?" column is not shown until the learner commits. A commit is allowed only after at least one test has been run. If every test run so far has been a non-separating test, committing gives a message and does not commit.

**Learner Activity:**

1. The learner reads the scenario and the two formulas, then chooses one of four tests. The sim shows the expected physical result and each formula's value and agreement.
2. The learner may run more tests. Each result stays visible, with the tests run so far listed.
3. The learner chooses A or B and commits. If only non-separating tests were run, the sim says "Both formulas agree on the tests you ran. Try a test that could tell them apart," and does not commit.
4. After a commit, the sim reveals the key, the full table with the "Separates" column, and a one-sentence reason. The learner moves to the next scenario.
5. After the third scenario, a summary lists the commits and, for each scenario, whether a separating test had been run first.

**Feedback:** One attempt per scenario. Correct: "Correct: Formula <letter> is consistent at every test. A pass at some tests is still partial evidence." Incorrect: "Not quite: Formula <letter> failed the test <name>: it gave <value> where <expected> was needed." The sim reveals the key only after the commit. The summary shows the count correct out of 3, and "Mastery reached" at 3.

**Starting State:** Scenario 1 is shown with the two formulas and four untouched tests. The question on screen is "Which formula should you keep, and which test will show it?"

**Chapter Anchors:** The 5.0 V, 1.0 kΩ, and 2.0 kΩ divider (3.33 V correct, 1.67 V from the swapped formula); the horizontal torque of 0.092 N·m; the values 0.046 N·m at 60° and 0.065 N·m at 45°; the pendulum period formula \( T = 2\pi\sqrt{L/g} \) from Chapter 1.
</details>

### Conservation Law Check

A **conservation law check** tests whether a claim creates or destroys something that physics says is conserved, such as energy, momentum, mass, or electric charge. The most useful form for a mechanical engineer is an energy check: a machine cannot deliver more power than it takes in, so its efficiency must be at most 100%. Current into a junction must equal current out.

**Worked example.** From the unit check, the servo's mechanical output is 0.314 W at 0.050 N·m and 60 rpm. An assistant adds: "At that load the servo draws about 0.04 A from its 5.0 V supply." The electrical power is \( 5.0 \times 0.04 = 0.2 \) W. The ratio of out to in is \( 0.314 / 0.2 = 157\% \). That is impossible, so at least one of the two numbers is wrong. The check does not say which. It says where to look, and the multimeter can settle it, because a real servo under this load draws far more than 0.063 A (the minimum, which would be 100% efficient).

### Self-Consistency Check

A **self-consistency check** reads a reply against itself. Do the numbers in the steps match the numbers in the summary? Is the same quantity given the same value everywhere? Does the verdict follow from the numbers it cites? It needs no outside knowledge, so it is the cheapest check there is, and assistants fail it more often than you might expect. A reply that says "the total is 0.1104 N·m, under the 0.09 N·m limit, so the requirement is met" contradicts itself, because 0.1104 is larger than 0.09. When a reply fails this check, you know it is wrong before you know why.

## Checks on Assumptions and Method

The third group asks what the answer *depends on*, and whether a different route reaches the same place.

### Hidden Assumption

A **hidden assumption** is a condition an answer relies on that neither your prompt nor the reply states. Chapter 3 taught you to write assumptions on the problem card. The hidden kind is the one nobody wrote down. It usually arrives as a default the assistant chose silently: a temperature, a supply voltage, a unit system, which angle is measured from where, a material condition, a board model, or friction taken as zero.

To find hidden assumptions, ask the assistant to list every assumption it used, including every value it picked that you did not give. Then go through the list with your problem card. For each item, decide to confirm it, replace it with a measured value, or test how much the answer changes if it is wrong. Chapter 4 called the question-asking version of this move *ask before answering*.

**Worked example.** An assistant converts an HC-SR04 echo time of 5.83 ms into a distance with the speed of sound, and says "The object is 1.000 m away." The sensor measures the round trip, so the distance is half of the speed times the time.

**Step 1: Read the assumption off the number.** The result is reproduced by \( 343 \times 0.00583 / 2 = 1.000 \) m. The assistant used 343 m/s, which is the speed of sound in air at 20 °C. The reply never mentioned temperature.

**Step 2: Compare with your situation.** The sensor is in a cold garage at 5 °C. A common approximation for the speed of sound in air is \( c \approx 331.3 + 0.606\,T \) m/s, with \( T \) in °C. At 5 °C that gives 334.3 m/s.

**Step 3: Test the effect.** \( 334.3 \times 0.00583 / 2 = 0.975 \) m. The hidden assumption shifts the distance by 25 mm, about 2.5%.

**Step 4: Decide.** For detecting an object near 1 m, 25 mm is acceptable. For positioning a gripper to within 2 mm, it is not, and the temperature must go into the prompt, or into the code as a measured input. The [HC-SR04 section](https://dmccreary.github.io/learning-micropython/chapters/09-temp-distance-sensors/#hc-sr04-ultrasonic-distance-sensor) of the Learning MicroPython book gives the 343 m/s figure and the 58 µs per centimeter shortcut that uses it.

!!! mascot-tip "Circle Every Number You Did Not Give"
    ![Gage giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Print the reply and circle every number that does not appear in your prompt, such as a 343, a 25 g, or a 6 V. Each circled number is a hidden assumption, and you can check it in about a minute.

### Missing Constraint

A **missing constraint** is a limit on your choices that the reply fails to respect because you never gave it. Chapter 3 defined a constraint as a limit on the choices or resources you may use. A hidden assumption is something the answer takes as true. A missing constraint is something the answer is not allowed to do. For example, a reply to the failed pod requirement might say "use a servo with 0.35 N·m stall torque." The answer is physically right and no use to you, because the lab kit has one servo model and the prompt never said so. The cure is a constraint line in the prompt, and a check, when you read any recommendation, of whether it uses a choice you do not have.

### Independent Method Check

An **independent method check** reaches the same quantity by a different route, one that shares no step with the first. A different formula, a different physical principle, a scale drawing, or a measurement can each serve. Independence is the point. Asking the same assistant to redo the calculation with the same prompt repeats the same assumptions and may repeat the same slip.

**Worked example.** A two-link arm has a 100 mm link and an 80 mm link. The shoulder joint is at 30° above horizontal. The elbow joint is 45°, measured from the line of the first link. An assistant gives the straight-line distance from shoulder to hand as 178.5 mm.

**Step 1: Choose a different method.** The assistant probably added horizontal and vertical components. Use the law of cosines instead. With the elbow angle \( \theta_2 \) measured from the first link, the reach \( d \) is

\[ d = \sqrt{L_1^2 + L_2^2 + 2 L_1 L_2 \cos\theta_2} \]

**Step 2: Check the method itself.** At \( \theta_2 = 0^\circ \) the arm is straight, and the formula gives \( \sqrt{100^2 + 80^2 + 2 \times 100 \times 80} = 180 \) mm, which is \( L_1 + L_2 \). It passes a special value check.

**Step 3: Compute.** \( d = \sqrt{10{,}000 + 6{,}400 + 2 \times 100 \times 80 \times 0.7071} = \sqrt{27{,}714} = 166.5 \) mm. Notice that the shoulder angle does not appear. Reach depends only on the elbow.

**Step 4: Compare and investigate.** The two routes differ by 12 mm, so one has a problem. Rebuild the assistant's number with components, using the 45° as if it were measured from horizontal. The hand is at \( (100\cos 30^\circ + 80\cos 45^\circ,\ 100\sin 30^\circ + 80\sin 45^\circ) = (143.2,\ 106.6) \) mm, and \( \sqrt{143.2^2 + 106.6^2} = 178.5 \) mm. That is the assistant's number. The reply had treated the elbow angle as absolute, which is a hidden assumption about the angle convention.

**Step 5: Repair.** With the stated convention, the components are \( (100\cos 30^\circ + 80\cos 75^\circ,\ 100\sin 30^\circ + 80\sin 75^\circ) = (107.3,\ 127.3) \) mm, and the reach is 166.5 mm. Both methods now agree, and the final step is a ruler on the real arm.

### Cross-Assistant Check

A **cross-assistant check** is asking a second assistant, or a different version of the first, the same question and comparing replies. Chapter 4 introduced this as an assistant comparison. Its role in verification is narrow. Disagreement tells you which line to check first, and agreement is only weak evidence, since both assistants may have learned the same mistake. Never settle a disagreement by counting votes. Settle it with a calculation or a source.

## Checks on Sources

The last group of checks leaves the calculation and goes to the documents. Chapter 2 showed that an assistant can state a property value or a citation with no basis. This group teaches you where the real numbers live and how to read them.

### Primary Source

A **primary source** is the document or record produced by whoever made the measurement, built the product, or wrote the rule. For an engineer that means the manufacturer's data sheet for your exact part, a published standard, the original paper that reports an experiment, and your own measurement log. Everything else sits further from the facts, as the table shows.

| Level | What it is | Examples | How to use it |
|---|---|---|---|
| Primary | Made by the party that measured, built, or defined the thing | Data sheet for your part, a standard, the original paper, your own measurements | It settles the question |
| Secondary | Collects or explains primary sources | Engineering handbook, textbook, review article, a companion book in this course | Good for formulas and tables, and follow it back for a critical value |
| Unsourced | Repeats what it read, with no trail | Forum posts, videos, seller summaries, assistant replies | A lead to follow, not evidence |

Each retelling can drop a condition or change a digit. An assistant is built from retellings, so its reply sits at the bottom row of the table. That is why a good assistant answer ends with "check the data sheet," and a good engineer does.

**Worked example.** An assistant says: "The stall torque of the lab's SV-9 servo is 0.18 N·m." SV-9 is an invented model name used throughout this chapter. Trace the claim to its source.

**Step 1: Ask the assistant for its source.** Ask for the document title, the revision, and the page. Treat the answer as a lead. An assistant can name a data sheet that does not exist, as Chapter 2 showed.

**Step 2: Find the document yourself.** Read the model number printed on the servo, then search for the manufacturer's own page for that model. Prefer the maker's site over a reseller's.

**Step 3: Confirm that it is the right document.** Match the model number, the revision, and the date against what you hold.

**Step 4: Read the line, with its conditions.** The data sheet's table lists 0.15 N·m at a 4.8 V supply and 0.18 N·m at 6.0 V. The assistant's number is real, but it belongs to the 6.0 V row.

**Step 5: Record it.** Write the value, the condition, the document, and the date in your notebook.

A true number attached to the wrong condition is the most common way a real number misleads. The next section reads a data sheet closely.

### Datasheet

A **datasheet** (also written *data sheet*) is the document in which a manufacturer states what a part is, what it can do, and what it must never be asked to do. It is the primary source for almost every number you will need for a motor, a sensor, a filament, or a microcontroller. The 3D Printing Course explains how to [read a material data sheet](https://dmccreary.github.io/3d-printing-course/chapters/06-materials-science/#reading-a-material-data-sheet) and warns that two values that look alike may have been measured by different test methods. The same habits apply to a servo.

A data sheet reports three kinds of number, and they mean different things.

| Kind of number | Where it appears | What it means for your design |
|---|---|---|
| Absolute maximum rating | A table of limits, often marked "do not exceed" | The part can be damaged beyond it. Stay well inside. |
| Recommended operating range | A table of conditions for normal use | Design inside this range |
| Typical or characteristic value | A table with conditions in a column | What to expect on average. It is not a guarantee. Min and max columns are the guarantees. |

Every characteristic value has a **condition**, such as a supply voltage, a temperature, or a test method. A value with its condition removed is not a fact you can use. The title block also lists the revision and date, because makers update data sheets.

The table shows part of the illustrative SV-9 data sheet. SV-9 is not a real product, and the numbers are invented for this book.

| Parameter | Condition | Min | Typical | Max | Unit |
|---|---|---|---|---|---|
| Operating supply voltage | Recommended | 4.8 | | 6.0 | V |
| Absolute maximum supply voltage | Do not exceed | | | 7.2 | V |
| Stall torque | At 4.8 V | | 0.15 | | N·m |
| Stall torque | At 6.0 V | | 0.18 | | N·m |
| No-load speed | At 6.0 V | | 0.11 | | s per 60° |
| Operating temperature | Ambient | 0 | | 50 | °C |

**Worked example.** The lab runs the shoulder servo from a separate 5.0 V supply that shares ground with the Pico. Chapter 3's requirement limits the shoulder torque to half the stall torque. Which stall torque applies, and how does that change the verdict?

**Step 1: Check the supply against the ratings.** 5.0 V lies inside the recommended range of 4.8 to 6.0 V and below the absolute maximum of 7.2 V.

**Step 2: Choose the row that matches the condition.** Stall torque is listed at 4.8 V and 6.0 V, and the lab supply is 5.0 V. Use the lower row, 0.15 N·m. It is the conservative choice, because the table shows torque rising with voltage and 5.0 V is above 4.8 V. Interpolating between the two rows would give about 0.155 N·m, but that fills a gap the data sheet does not state.

**Step 3: Recompute the limit.** Half of 0.15 N·m is 0.075 N·m. In Chapter 3 the limit was 0.09 N·m, which came from the 0.18 N·m value at 6.0 V.

**Step 4: Compare.** The pod alone gives 0.0736 N·m, which is 98% of 0.075. The pod and the 25 g link give 0.092 N·m, which is 123% of 0.075. The design was already marginal at 6.0 V, and at the lab's supply it clearly fails.

**Step 5: Note the status of the number.** The 0.15 N·m figure is typical, not guaranteed, since the table has no minimum column for it. A careful engineer leaves margin, and the half-of-stall rule does exactly that.

!!! mascot-warning "Match the Part Number, Not the Name"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Look-alike servos and sensor modules often share a name while their ratings differ. Read the model number printed on your part and open the data sheet with that exact number. If the part has no number you can read, treat every rating as unknown and measure.

The simulation below gives you a data sheet and six questions, each with conditions to match.

#### Diagram: Datasheet Claim Reader

<iframe src="../../sims/datasheet-claim-reader/main.html" width="100%" height="652px" scrolling="no"></iframe>

[Run Datasheet Claim Reader Fullscreen](../../sims/datasheet-claim-reader/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Datasheet Claim Reader</summary>
Type: microsim
**sim-id:** datasheet-claim-reader<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** use<br/>
**Learning Objective:** The learner will use an illustrative servo data sheet to answer six questions by selecting the row that applies to the stated condition and then choosing the correct verdict, with at least 5 of 6 correct on the first attempt.

**Prerequisites:** datasheet, absolute maximum rating, recommended operating range, typical value, condition, stall torque (all defined in the sections "Primary Source" and "Datasheet" above).

**Evidence of Mastery:** For each question the learner selects one table row as evidence and chooses one of three answers. A question is correct when both the row and the answer match the key in Content. Mastery is 5 of 6 correct. Reading the table without committing is not evidence.

**Misconceptions:** (1) The largest number in the table is the one to design with. (2) A typical value is guaranteed. (3) A value is true without its condition. (4) Operating a part above its recommended range but below its damage point is acceptable.

**Instructional Rationale:** Apply-level skill needs practice on a realistic document with the answer committed before feedback. Each question is built so that the headline number is the wrong one, so the learner practices matching the condition instead of grabbing a value.

**Content:**

The data sheet shown is the illustrative SV-9 sheet. It is labeled "illustrative, not a real product," and its rows are numbered:

| Row | Parameter | Condition | Min | Typical | Max | Unit |
|---|---|---|---|---|---|---|
| 1 | Operating supply voltage | Recommended | 4.8 | | 6.0 | V |
| 2 | Absolute maximum supply voltage | Do not exceed | | | 7.2 | V |
| 3 | Stall torque | At 4.8 V | | 0.15 | | N·m |
| 4 | Stall torque | At 6.0 V | | 0.18 | | N·m |
| 5 | No-load speed | At 6.0 V | | 0.11 | | s per 60° |
| 6 | Operating temperature | Ambient | 0 | | 50 | °C |

Six questions, in fixed order, each with three answers shown in a fixed order:

| # | Question | Answers | Correct answer | Row | Why (shown as feedback) |
|---|---|---|---|---|---|
| 1 | The lab supply is 5.0 V. Is it a suitable supply? | (a) Yes, it is inside the recommended range. (b) No, it is below the recommended range. (c) No, it is above the absolute maximum. | (a) | 1 | 4.8 V ≤ 5.0 V ≤ 6.0 V, so the supply is inside the recommended range |
| 2 | A student proposes a 9 V battery. What does the data sheet say? | (a) Acceptable, since a servo is rugged. (b) Acceptable if the servo is not stalled. (c) Not acceptable, because 9 V exceeds the 7.2 V absolute maximum. | (c) | 2 | 9 V is above 7.2 V, which is the level at which damage is possible |
| 3 | Which stall torque do you design with at the 5.0 V lab supply? | (a) 0.18 N·m, the largest value. (b) 0.15 N·m, the row at 4.8 V. (c) 0.165 N·m, the average of the rows. | (b) | 3 | The 4.8 V row is the published point at or below the supply, and the 0.18 N·m value belongs to 6.0 V |
| 4 | Is the 0.15 N·m a guaranteed minimum? | (a) Yes, it is in the table. (b) No, it is a typical value, and the table gives no minimum. (c) Yes, because it is at 4.8 V. | (b) | 3 | The value is in the Typical column, and a typical value is not a guarantee |
| 5 | How long does a 60° move take at 6.0 V with the arm carrying the pod? | (a) 0.11 s. (b) Longer than 0.11 s, because the value is for no load. (c) 0.11 s, because speed does not depend on load. | (b) | 5 | The speed is a no-load value, and a load slows the servo |
| 6 | The servo sits in an enclosure that reaches 55 °C. Is that inside the specification? | (a) Yes. (b) Yes, if the servo is not moving. (c) No, the ambient maximum is 50 °C. | (c) | 6 | 55 °C is above the 50 °C maximum, and the table gives no exception for a stationary servo |

**Provenance:** The data sheet is invented for this book and labeled "illustrative." Its values appear in the chapter's section "Datasheet." The questions are constructed.

**Rules:** A question is correct only if the selected row equals the Row column and the chosen answer equals the Correct answer column. One attempt per question. Rows 3 and 4 are different rows, and selecting the wrong one counts as incorrect even if the answer text is right.

**Learner Activity:**

1. The learner reads question 1, selects the table row that answers it, and chooses one of three answers.
2. The learner presses Check. The sim marks the row and the answer separately and shows the "Why" text.
3. The learner moves through the six questions in order.
4. A summary lists the six results and the rows the learner selected against the correct rows.

**Feedback:** One attempt per question. Correct: "Correct: row <n> answers this. <Why>". Row right and answer wrong: "The right row, but check the condition: <Why>". Row wrong: "Look again at the condition in the question. <Why>". The summary says "Mastery reached" at 5 or more.

**Starting State:** The data sheet and question 1, with no row selected.

**Chapter Anchors:** The SV-9 values: 4.8 V to 6.0 V operating, 7.2 V absolute maximum, 0.15 N·m at 4.8 V, 0.18 N·m at 6.0 V, and the 5.0 V lab supply. The 9 V battery appears in the chapter's drill. The pod torque of 0.0736 N·m appears in the chapter's worked example for the data sheet.
</details>

### Engineering Handbook

An **engineering handbook** is a reference book that collects formulas, tables, and standard data compiled and edited by specialists. *Machinery's Handbook* and *Marks' Standard Handbook for Mechanical Engineers* are two long-standing examples, and a university library usually lets you read them. A handbook is a secondary source. It is not as close to the facts as a data sheet, but a careful editor has checked it, so it is the right place to confirm an established formula.

Use a handbook for three jobs. It confirms a formula that an assistant gave you, it shows which loading case a formula belongs to, and it supplies standard sizes and tables. Always check the edition and read the diagram that goes with the formula, because the same letters mean different things in different cases.

**Worked example.** A printed bracket is a cantilever: a bar 150 mm long, 20 mm wide, and 5 mm thick, fixed at one end, with a 5 N load at the free end. The material is a plastic with a stiffness \( E \) of 3.0 GPa, an illustrative value to confirm against your filament's data sheet. An assistant says the tip deflection is 0.56 mm.

**Step 1: Compute the section property.** For a rectangle bent about the thin direction, \( I = b h^3 / 12 = 20 \times 5^3 / 12 = 208.3\ \text{mm}^4 = 2.083 \times 10^{-10}\ \text{m}^4 \). The stiffness term is \( EI = 3.0 \times 10^{9} \times 2.083 \times 10^{-10} = 0.625\ \text{N}\cdot\text{m}^2 \).

**Step 2: Find the formula in a handbook's beam table.** The row for a cantilever with a load at the free end gives \( \delta = P L^3 / (3 E I) \).

**Step 3: Compute.** \( \delta = 5 \times 0.150^3 / (3 \times 0.625) = 0.016875 / 1.875 = 0.0090\ \text{m} = 9.0\ \text{mm} \).

**Step 4: Find the assistant's case.** The value 0.56 mm comes from \( P L^3 / (48 E I) \), the formula for a beam *supported at both ends* with a load in the middle. The ratio of the two formulas is 16. The assistant used the right kind of formula for a different problem.

**Step 5: Check by feel.** A 9 mm sag for a 5 N tip load on a 150 mm plastic bar is plausible, and a bar that stiff, with a 0.56 mm sag, would be surprising. A handbook table and one diagram resolved it.

### Source Reliability

**Source reliability** is how far you can trust a source for a specific claim. It is not a property of a website's name. It depends on the claim, because the same source can be excellent for one thing and useless for another. Judge a source with four questions.

- **Accountability.** Does a named person or organization stand behind it, and could they be held to the statement?
- **Closeness.** Did the author measure, build, or define the thing, or is this a retelling?
- **Conditions and version.** Does it give the conditions, the revision, and the date?
- **Traceability.** Can you follow the claim back to a primary source?

A source with a commercial interest is not automatically wrong, but it needs more care. A seller wants to sell, so a seller's summary should be matched to the maker's document.

**Worked example.** Four sources give the maximum supply voltage of the SV-9 servo.

| Source | Says | Accountable | Close | Conditions and version | Traceable |
|---|---|---|---|---|---|
| A. Manufacturer's data sheet, current revision | Absolute maximum 7.2 V | Yes | Yes | Yes | Yes, it is the origin |
| B. Distributor's listing | "Voltage 4.8 to 7.2 V", links to the data sheet and names the revision | Yes | No, a copy | Yes | Yes |
| C. Comment under a video | "Ran mine at 8 V for a week, no problem" | No | Partly, a personal report | No | No |
| D. Assistant reply | "Most hobby servos tolerate about 7.4 V" | No | No | No | No |

**Step 1: Rank.** Source A settles the question. Source B counts once you confirm that its numbers match A, because it is a copy that names its origin. Sources C and D are leads.

**Step 2: Explain what C and D are worth.** C is a survivor story. A servo that lasted a week at 8 V says nothing about its life, and it may be a different model. D is a generic statement. If you followed it, you would exceed the 7.2 V limit by 0.2 V.

**Step 3: Act.** Use 7.2 V as the limit, and for design stay inside the recommended 4.8 to 6.0 V range.

The simulation below lets you sort twelve sources in three scenarios by how far each can be trusted for its claim.

#### Diagram: Source Trail Ranker

<iframe src="../../sims/source-trail-ranker/main.html" width="100%" height="607px" scrolling="no"></iframe>

[Run Source Trail Ranker Fullscreen](../../sims/source-trail-ranker/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Source Trail Ranker</summary>
Type: microsim
**sim-id:** source-trail-ranker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** assess<br/>
**Learning Objective:** The learner will assess twelve sources across three scenarios by placing each in one of three bins (settles it, confirm first, lead only), with at least 10 of 12 placed correctly on the first attempt.

**Prerequisites:** primary source, datasheet, engineering handbook, source reliability and its four questions: accountability, closeness, conditions and version, traceability (all defined in the sections "Primary Source" through "Source Reliability" above).

**Evidence of Mastery:** For each source the learner places it in a bin before the key is revealed. A placement is correct when it matches the Bin column in Content. Mastery is 10 of 12 correct. Reading the explanations is not evidence.

**Misconceptions:** (1) An assistant that names a source has given you a source. (2) A professional-looking seller page is as good as the maker's document. (3) A personal success story proves a rating.

**Instructional Rationale:** Evaluate-level judgment needs the learner to rank trust in a stated claim, with a reason, in a setting where the sources look alike. The bin labels describe what the learner may do with a source, so a placement is also a decision about action.

**Content:**

The three bins and their meaning:

- Settles it: you may use the source's value for this claim.
- Confirm first: you may use it after checking it against a primary source or a measurement.
- Lead only: use it to find where to look, not as evidence.

Scenario 1, the claim is "the maximum supply voltage of the lab's SV-9 servo" (illustrative part):

| # | Source shown | Bin | Why (shown as feedback) |
|---|---|---|---|
| 1 | The manufacturer's SV-9 data sheet, current revision, absolute maximum table | Settles it | The maker's own document states the limit with its conditions |
| 2 | A distributor's listing that copies the voltage range and names the data sheet revision | Confirm first | It is a copy with a trail, so match it to the data sheet |
| 3 | A video comment: "I ran mine at 8 V for a week" | Lead only | An anecdote on an unnamed unit says nothing about the rating |
| 4 | An assistant reply giving 7.2 V with no document named | Lead only | The value may be right, but nothing lets you trace it |

Scenario 2, the claim is "the tip deflection formula for a cantilever with an end load":

| # | Source shown | Bin | Why (shown as feedback) |
|---|---|---|---|
| 5 | A mechanical engineering handbook's beam table, current edition, with the loading diagram | Settles it | An edited reference shows the case, and the formula is established mechanics |
| 6 | Lecture slides with the formula, no author named, no diagram | Confirm first | Likely right but unaccountable, so match it to a handbook |
| 7 | A forum answer that gives a formula without naming its loading case | Lead only | The case is missing, and the same letters could mean a different beam |
| 8 | An assistant reply giving a formula with no source | Lead only | It may be the formula for a different loading case |

Scenario 3, the claim is "the voltage on the echo pin of the lab's HC-SR04 module when it is powered at 5 V":

| # | Source shown | Bin | Why (shown as feedback) |
|---|---|---|---|
| 9 | Your own multimeter reading of the echo pin with the Pico disconnected | Settles it | It is a measurement on your own module |
| 10 | A seller's data sheet copy that does not name the maker of the module | Confirm first | Modules sold under one name can differ, so match it to a measurement |
| 11 | The Learning MicroPython book's section on 3.3 V and 5 V logic | Confirm first | A trustworthy secondary source, not a measurement of your module |
| 12 | An assistant reply saying "about 5 V" | Lead only | It is a guess about a generic module |

The key has 3 "Settles it", 4 "Confirm first", and 5 "Lead only". Whatever the bins say, the lab rule holds: a 5 V signal never goes to a Pico pin without the divider.

**Provenance:** The sources are constructed for this chapter and labeled "illustrative." The values (7.2 V and the divider guidance) match the chapter's examples.

**Rules:** Each source is a card that the learner places into a bin. A scenario is complete when all four of its cards are placed. Placements can be changed until the learner presses Check for that scenario. After Check, that scenario is locked.

**Learner Activity:**

1. The learner reads the claim for a scenario and the four source cards.
2. The learner places each card in one bin and presses Check.
3. The sim shows the key and the "Why" for each card, and marks correct and incorrect placements.
4. The learner repeats for scenarios 2 and 3. A final summary lists the count correct and the cards misplaced.

**Feedback:** One check per scenario. Correct: "Correct: <bin>. <Why>". Incorrect: "Not quite: this belongs under <bin>. <Why>". The summary shows "x of 12" and says "Mastery reached" at 10 or more.

**Starting State:** Scenario 1 with its claim and four unplaced cards, and the question "How far can each source take you on this claim?"

**Chapter Anchors:** The 7.2 V maximum from the illustrative SV-9 data sheet, the four questions of source reliability, and the rule that a 5 V signal never goes to a Pico pin without a divider.
</details>

### Reference Verification

**Reference verification** is the routine for checking a citation that an assistant gave you before you rely on it or list it. Chapter 2 taught that an invented reference looks exactly like a real one. The routine has four tests, in this order, and you stop at the first one that fails.

1. **Exists.** Search the exact title, and the DOI if one is given, in a library catalog or a scholarly search, and open the record.
2. **Matches.** The authors, year, journal, volume, and pages in the record equal those in the reply.
3. **Says.** Open the paper or at least its abstract, and find the passage that supports the claim. A real paper can be cited for something it never says.
4. **Fits.** The paper's conditions, such as material, scale, and year, match yours.

**Worked example.** An assistant gives the reference from Chapter 2, "Hartwell and Ng (2019), Torque Estimation in Servo Arms," and says it shows that, for a fixed load, servo torque scales with the square of arm length. Run the tests.

**Step 1: Exists.** A search of the exact title and of the journal's name finds no record. The reference fails the first test, so there is nothing to cite and no reason to go on. Ask the assistant for a source if you wish, but you must find the document yourself.

**Step 2: A harder case.** Suppose a different reply cites a paper that *does* exist. The record exists, but its authors differ from the reply's, and its topic is thermal cameras. Test 2 fails. The reply built a plausible reference by combining a real title with the wrong details, so do not cite it as given.

**Step 3: Test the claim itself.** A short calculation also contradicts the claim, since the torque of a fixed load grows with the first power of distance, \( \tau = m g d \). A search can be skipped when physics already refutes the statement.

**Step 4: Write what you found.** Record each test and its outcome in the verification log, described later in the chapter.

## Finding the Error

### First Wrong Step

The **first wrong step** is the earliest step in a multi-step reply whose result does not follow from its own inputs. Finding it matters because later steps inherit the error. A wrong value early on can be passed along through steps that are perfectly correct arithmetic, and the final line looks tidy and wrong.

Two rules find it. First, test each step from the numbers *it* states, not from whether the final answer looks right. Second, check that each step's inputs equal the previous step's outputs, because handoffs are where values change. With a short reply, go in order. With a long one, test the middle step, then move toward the side where the error lives.

**Worked example.** A reply to the first pod problem gives four steps. Step 1: "50 g = 0.5 kg." Step 2: "Weight is 0.5 × 9.81 = 4.905 N." Step 3: "Torque is 4.905 × 0.150 = 0.736 N·m." Step 4: "0.736 N·m exceeds the 0.09 N·m limit, so the servo cannot hold the pod." Steps 2, 3, and 4 each follow from the step before. Only step 1 fails its own check, because 50 g is 0.050 kg. It is the first wrong step. A magnitude check on the final line would show only that something was wrong, and the step-by-step test shows where. Repair step 1 and recompute, and the pod torque is 0.0736 N·m, ten times smaller, below the limit.

## Deciding How Much to Check

### Stakes-Based Verification

**Stakes-based verification** is matching the amount of checking to the cost of being wrong. Checking everything to the limit would leave no time to work. Checking nothing is how a wrong number reaches a part. Rate a decision on three factors.

- **Severity.** 1 is an inconvenience, 2 is lost time, money, or a grade, and 3 is injury, a safety hazard, or damage to shared equipment.
- **Reversibility.** 1 means you can undo it in minutes, 2 means you can undo it with effort, and 3 means it cannot be undone.
- **Exposure.** 1 means only you, 2 means your team, and 3 means other people, such as anyone near a moving machine.

Take the highest of the three scores. That score is the verification level. This is a rule of thumb for deciding, not a law, but it forces you to ask the three questions every time.

| Level | Checks to run | Who else looks |
|---|---|---|
| 1 | A prediction, a unit check, and a magnitude check | No one |
| 2 | The full checklist items that apply, one independent method or a primary source, and a log entry | A teammate reads the log |
| 3 | Everything in level 2, plus a measurement, plus the lab's own procedure for the equipment | An instructor or lab technician, before anything moves |

An assistant's answer is never the only basis for a level 3 decision.

**Worked example.** Rate three decisions the team faces this week.

| Decision | Severity | Reversibility | Exposure | Level |
|---|---|---|---|---|
| Rename a variable in a script, with the assistant's help | 1 | 1 | 1 | 1 |
| Put the shoulder torque margin into the design report | 2 | 2 | 2 | 2 |
| Run an assistant-written motion command on a shared lab arm | 3 | 3 | 3 | 3 |

**Step 1: Level 1 decision.** If the new name breaks the script, the error message says so and you change it back. A quick run is enough.

**Step 2: Level 2 decision.** A wrong margin costs the team a grade, and the report is read by others. Use the full checklist, a data sheet value, and a log entry.

**Step 3: Level 3 decision.** The lab owns two shared arms. Before any command, state which arm it is, the Feetech-servo kit or the Hiwonder kit, and read the label on the supply that goes with that arm. Never mix supplies. For example, a 12 V adapter on the Feetech kit's leader arm can destroy its servos, as the robot arm book explains in its section on [the power difference that can destroy a servo](https://dmccreary.github.io/robot-arm/appendices/hiwonder/#power-the-difference-that-can-destroy-a-servo). Then complete the lab's sign-up, and do the emergency-stop check described in the book's [emergency stop](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#emergency-stop) section, before any command that moves the arm. An assistant may draft the command. The lab's procedure and your instructor decide whether it runs.

!!! mascot-thinking "Stakes Change the Question"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    At level 1 the question is "Could this be wrong enough to matter?" At level 3 it is "What would I have to see before I let this move?" The second question changes what counts as an acceptable check, because a calculation alone is never enough there.

## A Routine You Can Repeat

### Verification Checklist

A **verification checklist** is a short ordered list of checks that you run on every reply, from cheapest to most costly, so that nothing is skipped because the answer looked right. Two terms that the list uses need a definition first. An **assumption list** is the assistant's own list of every assumption and every chosen value in its reply, which you request and compare with your problem card. A **source lookup** is finding the primary source or a handbook entry for a fact, property, or citation yourself, and reading the line that applies.

1. **Predict.** Write a number and a tolerance before you ask.
2. **Split the claims.** List the numbers, formulas, facts, sources, and verdicts in the reply.
3. **Unit check** every number, and **sign and direction check** every change.
4. **Magnitude check** against your prediction and a physical limit.
5. **Self-consistency check.** Do the steps and the verdict agree?
6. **Formula tests.** Run a limiting case check, a special value check, and a conservation law check on any formula you did not already know.
7. **Assumption list.** Ask for it, and compare it with your problem card for hidden assumptions and missing constraints.
8. **Independent method.** Run an independent method check, or at least a hand calculation spot check of the largest step.
9. **Source lookup.** Verify each fact, property, and citation against a primary source.
10. **Decide and record.** Set the level by the stakes, write the log entry, and then measure.

You will rarely run all ten. Level 1 uses items 1, 3, and 4. The rest are added as the stakes rise.

**Worked example.** Run the checklist on this reply to the pod problem. Your prompt gave the pod (50 g), the link (25 g), 150 mm, a horizontal arm, the SV-9 servo on a 5.0 V supply, and the requirement of half the stall torque, which the prompt gave as 0.18 N·m. You predicted 0.092 N·m in Chapter 3. The reply, illustrative like all of them, said:

> Step 1: Pod torque = 0.050 × 9.81 × 0.150 = 0.0736 N·m.
> Step 2: Link torque = 0.025 × 9.81 × 0.150 = 0.0368 N·m.
> Step 3: Total = 0.1104 N·m.
> Step 4: Half the stall torque is 0.09 N·m. The total is under the limit, so the requirement is met.

**Items 1 and 2.** The prediction is 0.092 N·m with a 5% tolerance, which gives 0.087 to 0.097. The reply has numbers, a unit, and a verdict.

**Items 3 and 4.** Every torque is in N·m. The total, 0.1104, is 20% above the prediction and outside the tolerance, so the outcome is *disagree*.

**Item 5.** The total is 0.1104, and the limit is 0.09. The verdict says "under the limit." The reply contradicts itself, so it is wrong no matter what the other numbers are.

**Item 7.** The reply lists no assumptions, but reading step 2 shows one. It placed the link's weight at the end of the link, 0.150 m out, an assumption you never gave and one that is wrong for a uniform link, whose weight acts at the midpoint.

**First wrong step.** Step 1 passes. Step 2 fails its own check, because the link's torque is \( 0.025 \times 9.81 \times 0.075 = 0.0184 \) N·m. Step 3 follows from step 2, and step 4 does not follow from step 3.

**Item 9.** The data sheet's stall torque is 0.18 N·m at 6.0 V and 0.15 N·m at 4.8 V. The lab supply is 5.0 V, so the limit is \( 0.15 / 2 = 0.075 \) N·m.

**Item 10.** Your prompt carried the 0.18 N·m value forward from Chapter 3. The corrected total is \( 0.0736 + 0.0184 = 0.092 \) N·m, which agrees with the prediction. It is 123% of the 0.075 N·m limit, so the requirement is not met. The reply's final verdict was the wrong way round, and 0.18 N·m was the wrong row for the lab supply. The stakes are level 2 for a design report, so the next steps are the log entry and then a measurement, and no arm moves.

The simulation below gives you ten claims, each wrong in a different way, and asks which check would expose each one.

#### Diagram: Check Selector Drill

<iframe src="../../sims/check-selector-drill/main.html" width="100%" height="532px" scrolling="no"></iframe>

[Run Check Selector Drill Fullscreen](../../sims/check-selector-drill/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Check Selector Drill</summary>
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
</details>

### Verification Log

A **verification log** is a dated written record of what you checked, how you checked it, what you found, and what you decided. It is an engineering notebook applied to AI output. A log matters for three reasons. It lets you or a teammate repeat a check six weeks later. It shows which checks you actually ran, so you do not overstate your confidence. And it is the record of where each fact in a report came from, which Chapter 6 will use when it explains integrity. The 3D Printing Course describes the habits of a good [engineering notebook](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#the-engineering-notebook), including dating every entry and crossing out mistakes instead of erasing them.

A log entry has six parts: the date, the question and the assistant (name the model version if you can, plus the board and part for hardware), the claim, the check, the result, and the decision. Keep the reply itself or a pointer to it.

**Worked example.** Here is the log for the pod torque reply from the checklist worked example. The date is illustrative.

| Date | Claim | Check | Result | Decision |
|---|---|---|---|---|
| Oct 14 | Total torque 0.1104 N·m, "requirement met" (Pico 2 W project, SV-9 on 5.0 V) | Prediction (0.092 ± 5%) | Reply is 20% high, outside tolerance | Reject the number |
| Oct 14 | Same reply, verdict | Self-consistency | 0.1104 is above 0.09, but the reply says "under" | Reject the verdict |
| Oct 14 | Link torque 0.0368 N·m (step 2) | First wrong step, hand spot check | Used 0.150 m, should be 0.075 m. Correct value is 0.0184 N·m | Corrected total is 0.092 N·m |
| Oct 14 | Stall torque 0.18 N·m | Source lookup, SV-9 data sheet, current revision | 0.15 N·m at 4.8 V, 0.18 N·m at 6.0 V, lab supply is 5.0 V | Use 0.15, so the limit is 0.075 N·m. The requirement is not met. Next: shorten the link, then measure. |

**Step 1: Read it as a stranger would.** Each row says what was claimed, what was done, and what happened. A teammate can repeat any row.

**Step 2: Notice what is not in it.** There is no row claiming the corrected 0.092 N·m has been measured. It has not been, and the log says so by omission. The next entry will be the measurement.

**Step 3: Use it.** The final report can say "The torque requirement is not met at 5.0 V, from the SV-9 data sheet (revision noted in the log) and a hand calculation." Every part of that sentence has a log row behind it.

## Key Takeaways

- **AI output as a claim** means a reply is a bundle of claims, and none is a result until a check that could fail has failed to reject it.
- The **predict-ask-check loop** has three outcomes: agree, disagree, and no prediction. **Prediction before asking** writes a number and a tolerance first, so anchoring cannot move your estimate.
- A **unit check** carries units through every step, including rpm, degrees, and prefixes. A **magnitude check** compares the size with your prediction and a physical limit. A **sign and direction check** asks which way the answer should move.
- A **hand calculation spot check** recomputes the biggest or oddest step. A **self-consistency check** reads the reply against itself.
- A **limiting case check** pushes an input to an extreme. A **special value check** uses a point with a known answer, and the point must be able to separate right from wrong. A **conservation law check** tests energy and similar quantities.
- A **hidden assumption** is a condition the answer needs and nobody stated. Ask for the assumption list. A **missing constraint** is a limit you forgot to give.
- An **independent method check** shares no step with the first route. A **cross-assistant check** is a pointer, and agreement is weak evidence.
- A **primary source** is the party that measured, built, or defined the thing. A **datasheet** gives ratings, ranges, and conditions, and typical values are not guarantees. An **engineering handbook** confirms an established formula and its loading case.
- **Source reliability** asks about accountability, closeness, conditions and version, and traceability. **Reference verification** asks whether the citation exists, matches, says it, and fits.
- The **first wrong step** is the earliest step that fails its own inputs. Later steps may be fine arithmetic on a wrong value.
- **Stakes-based verification** sets the effort by the highest of severity, reversibility, and exposure. An assistant's answer is never the only basis for a level 3 decision.
- A **verification checklist** runs the checks from cheapest to costliest, and a **verification log** records what you checked and decided.

!!! mascot-celebration "You Can Test a Confident Answer"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now take a confident assistant answer and test it with units, a magnitude check, a limiting case, an independent method, and a data sheet, then find the first wrong step and record all of it in a verification log. That is the skill the whole course rests on, and you practiced it on a real pod torque, a real divider, and a real data sheet.
