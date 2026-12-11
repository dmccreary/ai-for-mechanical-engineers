---
title: "Learning with AI and Academic Integrity"
description: "How to use an AI assistant as a tutor that builds your own skill instead of an answer machine that replaces it, how to keep that skill honest with unaided checks, and how to disclose, cite, and take responsibility for AI help."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 16:34:55"
version: 1.11
---

# Learning with AI and Academic Integrity

## Summary

This chapter shows how to use AI as a tutor without letting it do the thinking: attempt first, use hints, explain back, test yourself, and know when not to use AI. It also sets the course rules for academic integrity, disclosure, citation, and accountability for what a student submits.

## Concepts Covered

This chapter covers the following 20 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Learning with AI | 21 |
| Productive Struggle | 4 |
| Cognitive Offloading | 4 |
| Explain-Back Technique | 2 |
| Academic Integrity | 4 |
| Attempt-First Rule | 3 |
| Analogy Request | 2 |
| Misconception Diagnosis | 1 |
| When Not to Use AI | 1 |
| AI Use Disclosure | 2 |
| Course AI Policy | 1 |
| Socratic Tutoring Prompt | 2 |
| Hint Ladder | 1 |
| Analogy Breakdown | 1 |
| AI-Generated Practice Problems | 4 |
| Accountability for AI Output | 3 |
| Retrieval Practice | 3 |
| AI Citation | 1 |
| Unaided Competence Check | 2 |
| Study Plan with AI | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Engineering, Units, and Estimation](../01-engineering-units-estimation/index.md)
- [Chapter 2: How AI Assistants Work and Where They Fail](../02-how-ai-assistants-work/index.md)
- [Chapter 3: Framing Engineering Problems and Writing Prompts](../03-framing-problems-prompts/index.md)
- [Chapter 4: Context, Privacy, and Prompt Iteration](../04-context-privacy-iteration/index.md)
- [Chapter 5: Verifying AI Output](../05-verifying-ai-output/index.md)

!!! mascot-welcome "Keep Your Own Calipers Sharp"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    A pair of calipers that measured by itself would be useless the day the battery died, and an assistant that does your thinking is the same kind of tool. This chapter shows you how to use one so you come out stronger, and how to be honest about the help so people trust your work. You will leave with a tutoring prompt, a hint ladder, an AI use log, and a weekly check that you can still do the work alone. Trust, then measure!

Chapter 5 taught you to doubt the assistant's answer. This chapter turns the doubt toward a harder target, which is you. An assistant can give you a correct answer in seconds, and that is exactly the danger: a correct answer you did not produce teaches you nothing, and the exam, the interview, and the job site will not have the assistant in the room.

There is a second question as well. When you hand in work, the reader assumes it shows what you can do. If an assistant did part of it, the reader needs to know which part, or the work says something false about you. The first half of the chapter is about learning, and the second half is about honesty. They are one subject, because both ask whether your work is really yours and really understood.

The chapter has four parts. The first explains the difference between learning with an assistant and being carried by one. The second gives you tutoring techniques that keep you thinking. The third gives you study habits that show whether it worked. The fourth sets this course's rules for disclosure, citation, and accountability.

## Learning with AI

**Learning with AI** means using an assistant in ways that raise what you can do on your own. The test is not whether the answer on the screen is right. The test is what you can do tomorrow with the assistant closed.

This gives two kinds of use, and the same chat window can host both. **Tutor use** is any use in which you stay the one who thinks: the assistant asks questions, gives hints, explains an idea, quizzes you, or finds a mistake in work you wrote. **Answer-machine use** is any use in which the assistant produces the work you were supposed to produce, and you copy it. Nothing about the text tells you which kind you are doing. What differs is who did the thinking.

**Worked example.** Two students get the same task: find the torque about the shoulder axis from a 40 g marker held 250 mm from the axis. The outcomes below are illustrative.

**Step 1: Student A uses the assistant as an answer machine.** A types the task and copies the reply, "0.0981 N·m." The number is right, because \( 0.040 \times 9.81 \times 0.250 = 0.0981 \) N·m.

**Step 2: Student B uses it as a tutor.** B first writes an estimate, \( 0.04 \times 10 \times 0.25 = 0.10 \) N·m, then asks the assistant to find the first wrong step in a written setup. B's answer, 0.0981 N·m, is within 2% of the estimate.

**Step 3: Run the test that counts.** The next day, with no assistant, both get a new task: a 30 g marker at 300 mm. The answer is \( 0.030 \times 9.81 \times 0.300 = 0.0883 \) N·m. Student A cannot start. Student B writes an estimate of 0.09 N·m and then 0.0883 N·m.

**Step 4: Judge.** On day one the two students had the same correct number. On day two only one of them owned the skill. Learning is measured by the unaided result, so the rest of this chapter is a set of ways to make that result better.

### Cognitive Offloading

**Cognitive offloading** is handing a mental task to an outside tool so that you do not have to do it in your head. A notebook offloads memory, a calculator offloads arithmetic, and an assistant can offload almost anything. Offloading is not bad in itself, because engineers offload arithmetic and look-ups every day. It becomes a problem when the task you hand off is the skill you are here to build, or when you hand off something you could not check.

A short ledger makes the decision concrete.

**Worked example.** For one week, a student lists four tasks they might hand to an assistant.

| Task | Skill it trains | Can I do it unaided now? | Decision |
|---|---|---|---|
| Multiply \( 0.040 \times 9.81 \times 0.250 \) | Arithmetic | Yes, and I can estimate 0.10 first | Offload to a calculator, keep the estimate |
| Choose "torque = force × perpendicular distance" for a new problem | Setting up the physics | Not yet | Keep it. Attempt first, then ask |
| Convert 3,600 rpm to rad/s | The conversion chain from Chapter 1 | Mostly | Do it by hand this week, then offload |
| Write the conclusion of a lab report | Explaining results | No | Keep it. Ask the assistant to critique the draft |

**Step 1: Check the one row you can verify.** Converting by hand, \( 3600\ \text{rev/min} \div 60 = 60\ \text{rev/s} \), and \( 60 \times 2\pi = 377 \) rad/s. If the assistant says anything else, you will notice.

**Step 2: Apply the rule.** Offload a task only when you can do it yourself and can tell when the tool gets it wrong. The first and third rows meet that rule or nearly do. The second and fourth do not, so they stay with you.

!!! mascot-thinking "Offloading Is a Loan"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Every skill you hand off before you own it is borrowed against a day with no assistant, such as an exam or a field visit with no signal. The Unaided Competence Check later in this chapter is how you read your balance.

### Productive Struggle

**Productive struggle** is effortful work on a problem that sits just beyond what you can do easily, while you can still say what you have tried and what blocks you. It builds skill because the effort of finding the next step is the practice. Struggle stops being productive when you cannot say what the question means or when you repeat the same failed step. That second kind is plain frustration, and it calls for help.

Two questions separate them. Can I state what I tried? Can I state what blocks me? Two yeses mean you are probably learning.

**Worked example.** Two students work on the same problem: the torque of a uniform 60 g link, 300 mm long, about its shoulder end.

**Step 1: Student X estimates first.** The weight acts at the midpoint, 0.150 m out, so \( 0.06 \times 10 \times 0.15 = 0.09 \) N·m.

**Step 2: X computes and gets a surprise.** X multiplies \( 60 \times 9.81 \times 0.150 \) and gets 88.3. That is a thousand times the estimate, so something is wrong.

**Step 3: X answers the two questions.** "I tried the formula with grams. I am stuck on why 88.3 is so far from 0.09." Both answers are specific, so this is productive. A few more minutes reveal the slip: the mass must be in kilograms. \( 0.060 \times 9.81 \times 0.150 = 0.0883 \) N·m, within 2% of the estimate.

**Step 4: Student Y is stuck differently.** Y says, "I do not know what perpendicular distance means." Y cannot say what was tried, and ten more minutes of staring will not supply a missing definition. The right move is an explanation, which is the subject of the tutoring section below.

!!! mascot-encourage "Stuck Is Not Failing"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Ten minutes of feeling stuck is normal, and it is the same feeling you had before your first Fermi estimate finally clicked. Set a timer for ten minutes, and when it rings write one line, "I tried ___ and I am stuck on ___," before you ask for any help.

### Attempt-First Rule

The **attempt-first rule** says that you make your own attempt before you ask an assistant for help, and you show that attempt in your prompt. An attempt has up to three parts. The first is a prediction with a number and a tolerance, which [Chapter 5](../05-verifying-ai-output/index.md#prediction-before-asking) called prediction before asking. The second is your setup: the givens, the unknown, and the equation you chose, in the form [Chapter 3](../03-framing-problems-prompts/index.md#givens-and-unknowns) taught. The third is your steps, even if they are wrong.

The rule helps in three ways. It gives the assistant something specific to respond to, so the reply is about your gap and not about the average student's gap. It stops anchoring, because your estimate is on paper before you see the reply. And it shows you where you stand, since a blank attempt is itself information. The one exception is a topic you have never met. If you cannot write even a setup, read the section or ask for a plain explanation first, and then attempt.

**Worked example.** A 70 g pod sits 140 mm from the shoulder axis, and you want the torque of its weight.

**Step 1: Make the attempt.** You write \( W = 0.07 \times 10 = 0.7 \) N and then "torque = 0.7 × 140 = 98." The 98 has no unit, and a unit slip is hiding in it.

**Step 2: Show it.** Your prompt says, "Here is my attempt: 0.7 N times 140 gives 98. Is it right? Point out the first problem and do not solve the whole thing." This is not the one-word request "Torque of a 70 g pod at 140 mm."

**Step 3: Read the targeted reply.** The assistant can say, "Your force and method are right. The 98 is in N·mm, because you multiplied newtons by millimeters. Convert to N·m." That fixes the slip you made and nothing else.

**Step 4: Check.** The exact value is \( 0.070 \times 9.81 \times 0.140 = 0.0961 \) N·m, and your 0.098 N·m is within 2%. Without the attempt, the assistant would have returned "0.0961 N·m," and you would never have learned that you drop units when you multiply by millimeters.

## Tutoring Techniques

The attempt-first rule says when to ask. The techniques in this part say how to ask so that you do the thinking.

### Socratic Tutoring Prompt

A **Socratic tutoring prompt** tells the assistant to teach by asking questions instead of giving the answer. Put the rule in the first message, because an assistant's default is to answer.

```text
Act as a tutor for a first-year mechanical engineering student.
Topic: [for example, torque on a shoulder joint].
Board, if this involves a Pico: [Pico or Pico 2 W].
Do not give me the final answer or a full solution.
Ask me one question at a time. Start by asking what I have already tried.
If my answer is wrong, do not fix it. Ask a question that helps me see the problem.
When I reach an answer, ask me to check it with units and a limiting case.
My attempt so far: [paste your attempt].
```

Assistants drift. After several turns one may start giving answers anyway. When that happens, restate the rule in one line, "Remember: questions only, no answers," or start a fresh conversation as Chapter 4 described. A Socratic prompt also needs your honest answers. If you reply "I do not know" to every question, you have turned a tutor back into an answer machine, slowly.

!!! mascot-tip "Make It a Template"
    ![Gage giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Save this prompt in the [prompt template](../04-context-privacy-iteration/index.md#prompt-template) file from Chapter 4, with the topic and the board as the two slots you fill in each time. Then starting a tutoring session takes ten seconds, so you will actually do it.

### Hint Ladder

A **hint ladder** is an ordered set of hints that go from the faintest nudge to a nearly complete solution, and you climb one rung at a time. After each rung you try again before you ask for the next. The point is to give up the least help that gets you unstuck. Ask the assistant to act as the ladder, or write the rungs yourself in advance.

| Rung | What it gives you | Example for the torque of a link's weight |
|---|---|---|
| 1. Name the idea | The concept that applies | "This is torque from a weight: force times perpendicular distance." |
| 2. Ask a guiding question | A question that points at the gap | "Where does a uniform link's weight act?" |
| 3. Give the setup | Quantities and units, no numbers combined | "Convert grams to kilograms, then multiply by 9.81 m/s²." |
| 4. Fill in blanks | The equation with one blank | "\( \tau = (0.040\ \text{kg})(9.81\ \text{m/s}^2)(\_\_\ \text{m}) \)" |
| 5. Show a similar solved problem | A full solution with other numbers | "A 25 g link, 150 mm long: \( 0.025 \times 9.81 \times 0.075 = 0.0184 \) N·m. Now do yours." |

Note the order. Rungs 1 and 2 ask you to think, rung 3 hands you the method, and rungs 4 and 5 hand you nearly everything. Record the highest rung you needed, because that is a measure of what to practice. If you always need rung 5 on a topic, rung 5 is not helping you learn it. Go back to an explanation and try again tomorrow.

The simulation below lets you climb the ladder on two torque problems.

#### Diagram: Hint Ladder Climber

<iframe src="../../sims/hint-ladder-climber/main.html" width="100%" height="647px" scrolling="no"></iframe>

[Run Hint Ladder Climber Fullscreen](../../sims/hint-ladder-climber/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Hint Ladder Climber</summary>
Type: microsim
**sim-id:** hint-ladder-climber<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** use<br/>
**Learning Objective:** The learner will use a five-rung hint ladder, one rung at a time, to reach a correct torque within 0.0005 N·m on two problems, after first committing an unaided attempt.

**Prerequisites:** torque, uniform link, hint ladder, attempt-first rule, productive struggle (defined in this chapter above this block or in Chapters 1 and 5).

**Evidence of Mastery:** For each of two problems, the learner types an unaided first attempt before any hint is available. The attempt is correct when it is within ±0.0005 N·m of the model answer. If it is not, the learner requests rungs in order and re-answers after each. Each submitted answer is evidence. Reading a rung without answering is exploration. Mastery is a correct answer on both problems at rung 3 or lower.

**Misconceptions:** (1) The link's weight acts at its far end, which doubles the torque. (2) A mass in grams can be used directly in \( m g \). (3) Force alone is a torque. (4) Asking for the most help first is the efficient way to learn.

**Instructional Rationale:** Apply-level practice needs the learner to carry out the procedure, not watch it. Withholding the hints until after a committed attempt makes the learner do the retrieval and setup, and the rungs add only the help that the wrong answer calls for.

**Content:**

Problem A: A uniform link has a mass of 40 g and a length of 200 mm. Find the torque of its weight about the shoulder end, in N·m. Model answer: 0.0392 N·m, from \( 0.040 \times 9.81 \times 0.100 \).

Problem B: A uniform link has a mass of 30 g and a length of 240 mm. Find the torque of its weight about the shoulder end, in N·m. Model answer: 0.0353 N·m, from \( 0.030 \times 9.81 \times 0.120 \).

Rungs for Problem A:

| Rung | Text shown |
|---|---|
| 1 | This is torque from a weight: force times perpendicular distance. |
| 2 | Where does the weight of a uniform link act, and how far is that point from the shoulder? |
| 3 | Convert 40 g to kilograms, multiply by 9.81 m/s² to get the force, then multiply by the distance in meters. |
| 4 | \( \tau = (0.040\ \text{kg})(9.81\ \text{m/s}^2)(\_\_\ \text{m}) \) |
| 5 | A solved example: a 25 g link, 150 mm long, gives \( 0.025 \times 9.81 \times 0.075 = 0.0184 \) N·m. Repeat with your numbers. |

Rungs for Problem B:

| Rung | Text shown |
|---|---|
| 1 | This is torque from a weight: force times perpendicular distance. |
| 2 | Where does the weight of a uniform link act, and how far is that point from the shoulder? |
| 3 | Convert 30 g to kilograms, multiply by 9.81 m/s² to get the force, then multiply by the distance in meters. |
| 4 | \( \tau = (0.030\ \text{kg})(9.81\ \text{m/s}^2)(\_\_\ \text{m}) \) |
| 5 | A solved example: a 50 g link, 100 mm long, gives \( 0.050 \times 9.81 \times 0.050 = 0.0245 \) N·m. Repeat with your numbers. |

Known wrong answers and their feedback (a wrong answer matches when it is within 1% of the listed value):

| Problem | Wrong answer | Cause | Feedback shown |
|---|---|---|---|
| A | 0.0785 N·m | Used the full 0.200 m length | The weight of a uniform link acts at its midpoint, 0.100 m out, not at the end. |
| A | 39.2 | Used grams in \( m g \) | The mass must be in kilograms. 40 g is 0.040 kg. |
| A | 0.392 | Left out the distance | 0.392 N is a force. A torque is that force times a distance. |
| B | 0.0706 N·m | Used the full 0.240 m length | The weight of a uniform link acts at its midpoint, 0.120 m out, not at the end. |
| B | 35.3 | Used grams in \( m g \) | The mass must be in kilograms. 30 g is 0.030 kg. |
| B | 0.294 | Left out the distance | 0.294 N is a force. A torque is that force times a distance. |

**Provenance:** Both problems and all numbers are invented for this chapter and are labeled illustrative in the sim. The rung texts follow the table in the chapter section "Hint Ladder". The value \( g = 9.81 \) m/s² is the standard value used throughout the book.

**Rules:** The model answer is \( m g (L/2) \) with \( m \) in kilograms, \( L \) in meters, and \( g = 9.81 \) m/s², rounded to four decimal places. An answer is correct when its absolute difference from the model answer is <= 0.0005 N·m. The learner may request only the next unrevealed rung, so rungs cannot be skipped. Revealed rungs stay visible. The rung count for a problem is the highest rung revealed when the correct answer is submitted, and 0 if the unaided attempt is correct.

**Learner Activity:**

1. The learner reads Problem A and types an unaided attempt in N·m before any rung is available.
2. If the attempt is correct, the sim records rung 0 and moves on. If it is not, the sim shows the feedback for a known wrong answer, or "Not within 0.0005 N·m. Request a hint" for any other value.
3. The learner requests rung 1, reads it, and types a new answer. This repeats up to rung 5. After a wrong answer at rung 5, the sim shows the full worked solution and records rung 5 as missed.
4. The same sequence runs for Problem B.
5. The sim then shows the rung count for each problem and the sentence "Fewer rungs mean more of the thinking was yours."

**Feedback:** Two problems, fixed order, unlimited answers per rung but only forward rung movement. Correct: "Correct: \( \tau \) = <model answer> N·m, reached at rung <n>." Incorrect: the matching row of the feedback table, otherwise the generic message. At the end the sim reports rung counts only, and mastery is stated as met when both counts are <= 3.

**Starting State:** Problem A is shown with an empty answer box and no rungs. The question on screen is "What can you do before asking for any help?"

**Chapter Anchors:** The chapter's hint ladder has five rungs named name the idea, ask a guiding question, give the setup, fill in blanks, and show a similar solved problem. The chapter's table uses the 40 g link and the 25 g solved example with the value 0.0184 N·m.
</details>

### Explain-Back Technique

The **explain-back technique** is explaining an idea in your own words, from memory, after the assistant has explained it. Close the chat. Say or write the explanation in three or four sentences as if teaching a classmate, then compare it with the assistant's version, or paste it into the chat and ask what is missing or wrong. A good test is whether you can redo the explanation with different numbers. If you can read the assistant's paragraph and agree with it but cannot restate it, you recognized the idea and did not learn it.

### Analogy Request

An **analogy request** asks the assistant to explain a new idea by comparing it with something you already know. "Explain torque with an analogy from a wrench" often works, and you can name a familiar world such as cooking, bicycles, or plumbing. An analogy is a bridge and not the destination, so after crossing it, restate the idea in plain engineering terms.

### Analogy Breakdown

An **analogy breakdown** is the point where an analogy stops matching the real thing. Every analogy has one, and an unexamined analogy can leave you with a wrong rule. Ask the assistant directly: "Where does the wrench analogy fail for a robot arm?" A good answer is that a wrench's handle is usually at a fixed angle, while an arm's weight torque changes as the arm lifts, because the perpendicular distance shrinks as the cosine of the angle from horizontal. Check any breakdown it names against Chapter 1 or a handbook, since an assistant can invent a flaw as easily as it can invent a fact.

### Misconception Diagnosis

A **misconception diagnosis** is asking the assistant to look for errors in your own explanation of an idea. State your understanding in your own words, then ask it to list anything wrong, missing, or oversimplified, even if small. Then test the corrections against a source instead of just accepting them. For example, you might write, "A longer link needs a stronger servo only because the link weighs more." The useful correction is that a longer link also puts its weight farther from the joint. For a uniform link whose mass grows in proportion to its length, the weight torque \( mgL/2 \) grows as the square of the length, so doubling the length quadruples it.

!!! mascot-warning "The Agreeable Assistant"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    An assistant tends to agree with a confident explanation, so "Is this right?" may return "Yes" even when the idea is flawed, as [leading question bias](../04-context-privacy-iteration/index.md#leading-question-bias) showed. Ask "What is wrong or missing here?" instead, and confirm any correction with a hand calculation or a source.

### AI-Generated Practice Problems

**AI-generated practice problems** are exercises, with or without solutions, that you ask an assistant to write so you can practice a skill. They are a strong use of an assistant, because you can ask for as many as you like at the level you need. They also carry a risk, because the problem or the answer key can be wrong. A wrong key is not only a hazard. It is a chance to practice the checks from Chapter 5.

Ask for the problems first and the key later: "Write four practice problems on torque from weights, with givens and units, at first-year level. Do not include answers." Solve them. Only then ask for the key, and compare.

**Worked example.** The assistant writes problem 3: "A 150 g gripper sits 0.12 m from the pivot. Find the torque of its weight about the pivot." After you solve all four, the key says problem 3 is 1.77 N·m.

**Step 1: Solve before you look.** Your estimate is \( 0.15 \times 10 \times 0.12 = 0.18 \) N·m. The exact value is \( 0.150 \times 9.81 \times 0.12 = 0.177 \) N·m.

**Step 2: Compare.** The key's 1.77 N·m is ten times your value.

**Step 3: Decide who is wrong.** A 150 g gripper at 0.12 m cannot produce a torque of 1.77 N·m, because that would need about 1.5 kg. The key is wrong, and your estimate shows it.

**Step 4: Check the problem itself.** It gives the mass, the distance, and the pivot, and it asks for one quantity with a unit, so the problem is fine. Record the bad key in your log and keep the problem.

## Study Habits That Keep You Independent

Tutoring techniques help while the assistant is open. The habits in this part show whether anything stayed with you after you closed it.

### Retrieval Practice

**Retrieval practice** is recalling something from memory, with no notes and no assistant, and then checking what you got. Many studies of learning find that trying to recall strengthens memory more than rereading does, and the effort of recalling is what does the work. Spread the attempts over days instead of cramming them into one evening.

**Worked example.** Chapter 5's verification checklist has ten steps. Here is one student's cycle, with illustrative scores.

**Step 1: Recall cold.** With the book closed, the student writes down all the steps they can. They list six: predict, split the claims, unit check, magnitude check, independent method, and decide and record. Score: 6 of 10, or 60%.

**Step 2: Check and mark the misses.** The four missed steps are self-consistency, formula tests, assumption list, and source lookup.

**Step 3: Study only the misses.** Five minutes on those four, not the whole chapter.

**Step 4: Repeat after a gap.** Two days later, closed book again. The student recalls nine of ten, or 90%.

An assistant can run the quiz, which is tutor use: "Ask me for the ten steps of the verification checklist one at a time, and do not reveal any until I have answered." Check its list against [the chapter](../05-verifying-ai-output/index.md#verification-checklist), since the assistant can drop or reorder steps.

### Unaided Competence Check

An **unaided competence check** is a short, timed test of a skill you have been using the assistant for, taken with no assistant, no notes, and no search. It is the measurement that this chapter keeps asking for. A workable version is fifteen minutes a week: three problems of kinds you have been practicing with help. Score each one as correct, wrong with a good estimate, or blank. Two or more blanks mean the skill is being carried by the assistant. Go back to a tutoring technique, attempt first, and test again next week. Your instructor's quizzes and exams may well be unaided, so this check also shows how ready you are for them.

### When Not to Use AI

**When not to use AI** is the list of situations where the right choice is to work without an assistant. They are:

- The rules of the assignment, quiz, or exam say no AI.
- You are making a first attempt at a new skill, as the attempt-first rule requires.
- You could not check the answer, because you have no estimate, no data sheet, and no test.
- The task is a safety decision about hardware, such as whether the supply label matches the arm or whether the emergency stop works. You must read the labels and test the stop yourself, because the assistant cannot see your bench.
- The content is private or restricted, as [Chapter 4](../04-context-privacy-iteration/index.md#data-privacy) described, such as an exam question your instructor marked not to share.

### Study Plan with AI

A **study plan with AI** is a weekly schedule that gives the assistant a role in each block and also reserves time without it. You can ask an assistant to draft one: give it your available hours, your deadlines, and the topics, and ask for a plan that includes attempt-first practice, retrieval practice, and an unaided check. The plan is a claim, so check it. Do the hours add to the time you really have, and do the topics match your syllabus, which the assistant cannot see?

| Block | Hours per week |
|---|---|
| Attempt-first problem practice, no assistant | 3.0 |
| Retrieval practice, no notes | 1.0 |
| Tutoring sessions with the assistant | 1.0 |
| Unaided competence check | 0.5 |
| AI use log and review | 0.5 |
| **Total** | **6.0** |

The first block is the largest. In this plan the assistant gets about one hour in six.

## Academic Integrity

**Academic integrity** is honest representation of your work, your data, and your sources. The work you submit shows what you can do. The data you report was measured. Help you received is acknowledged. It matters more in engineering than in most subjects, because a report's reader may act on it. A falsified test record can put a part into service that should have been rejected, and engineering codes of ethics rest on being truthful.

Four questions test any use of an assistant on graded work.

1. Does the assignment allow AI for this purpose?
2. Is the thinking the assignment is meant to assess still mine?
3. Have I disclosed and cited the help?
4. Is every number I report real, from a measurement or a stated source?

**Worked example.** Four students complete a pendulum lab. Apply the four questions to each.

| Student | What they did | Q1 Allowed | Q2 Still mine | Q3 Disclosed | Q4 Data real | Verdict |
|---|---|---|---|---|---|---|
| A | Asked the assistant to explain the period formula, solved the problem alone, logged and disclosed the use | Yes | Yes | Yes | Yes | Fits the course rules |
| B | Pasted the handout, submitted the reply, said nothing | Yes | No | No | Not known | Fails Q2 and Q3 |
| C | The timing sensor failed, so the student had an assistant make up "realistic" readings, and disclosed it | Yes | Yes | Yes | No | Fabrication, which fails Q4 even though it was disclosed |
| D | The assignment sheet said no AI, and the student used one only to check the final answer | No | Yes | No | Yes | Fails Q1, though the use was small |

**Step 1: Notice what disclosure cannot fix.** Student C was honest about the assistant and dishonest about the data. Disclosure covers help, and it does not turn invented measurements into real ones.

**Step 2: Find the honest option for C.** Report the sensor failure, use any data that was really recorded, say what was lost, and explain what the failure does to the conclusion. A report with an honest gap is far better engineering than one without gaps.

**Step 3: Note D's size.** The use was small and the rule still applied. Where the assignment says no AI, the answer to Q1 decides the matter.

The simulation below mixes cases from the whole chapter, including good tutor use, answer-machine use, and the situations where no assistant belongs, and asks you to sort them.

#### Diagram: Learning Use Sorter

<iframe src="../../sims/learning-use-sorter/main.html" width="100%" height="612px" scrolling="no"></iframe>

[Run Learning Use Sorter Fullscreen](../../sims/learning-use-sorter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Learning Use Sorter</summary>
Type: microsim
**sim-id:** learning-use-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of 12 described uses of an AI assistant is tutor use, answer-machine use, or a case for working without AI, with at least 10 of 12 correct on the first placement.

**Prerequisites:** tutor use, answer-machine use, cognitive offloading, attempt-first rule, when not to use AI, academic integrity (all defined in the chapter above this block).

**Evidence of Mastery:** The learner places each of the 12 items into one of three bins and then presses Check. A placement is correct when it matches the answer table in Content. Mastery is at least 10 of 12 correct on the first Check. Moving items between bins before Check and reading a reason after Check are exploration. Only the first Check counts as evidence.

**Misconceptions:** (1) Any use of an assistant is cheating. (2) Using an assistant only to check finished work is always acceptable. (3) A use that helps me finish faster is a learning use. (4) Disclosing a use makes any use acceptable.

**Instructional Rationale:** Judging requires applying criteria to cases. All twelve items mention an assistant, so the learner cannot sort by surface features and must apply the three criteria: who does the thinking, whether the answer can be checked, and whether the rules allow it.

**Content:**

The three bins are Tutor use, Answer-machine use, and Work without AI. The twelve items, in the answer table:

| # | Item shown to the learner | Correct bin | Why (shown as feedback) |
|---|---|---|---|
| 1 | I wrote my own torque estimate and setup, then asked the assistant to point out the first step that looks wrong. | Tutor use | The learner made an attempt first and the assistant responds to it. |
| 2 | I pasted the whole lab handout and asked for the finished report. | Answer-machine use | The assistant produced the work the learner was supposed to produce. |
| 3 | I asked the assistant to quiz me on the ten verification steps and not reveal any answer until I replied. | Tutor use | This is retrieval practice, and the learner does the recall. |
| 4 | During a quiz whose rules say no AI, I opened an assistant on my phone. | Work without AI | The rules of the quiz forbid it, so the right choice is to work unaided. |
| 5 | I asked the assistant to write the MicroPython that reads my sensor and submitted it without running it. | Answer-machine use | The learner neither did nor checked the work. |
| 6 | I asked the assistant for a second analogy for torque, then asked where the analogy fails. | Tutor use | An analogy request followed by an analogy breakdown keeps the learner thinking. |
| 7 | I am starting the first practice problem on a new topic and have tried nothing yet. | Work without AI | The attempt-first rule says the first attempt is made without help. |
| 8 | I asked for five practice problems with no answers, solved them, and then asked for the key. | Tutor use | The learner solved first and used the key to check. |
| 9 | My sensor failed, so I asked the assistant to produce realistic readings for my lab table. | Answer-machine use | Invented readings are fabricated data, which breaks academic integrity even if disclosed. |
| 10 | Before powering the full arm, I asked the assistant to tell me it is safe to switch on. | Work without AI | The assistant cannot read the supply label or test the emergency stop on the bench. |
| 11 | I asked the assistant to explain the data sheet's stall torque table, then checked each row against the PDF. | Tutor use | The assistant explains and the learner checks against the primary source. |
| 12 | I wanted worked answers to a question my instructor marked as not to be shared, so I considered pasting it. | Work without AI | Restricted course material must not be pasted into an assistant. |

**Provenance:** All twelve items are written for this chapter and are labeled illustrative in the sim. The criteria come from the chapter sections "Learning with AI", "Attempt-First Rule", "When Not to Use AI", and "Academic Integrity".

**Rules:** The 12 items are shown in a shuffled order each session. Check is available only when all 12 are placed. The score is the number of correct placements. Mastery is met when the score on the first Check is >= 10. An item may be moved between bins any number of times before Check, and not after.

**Learner Activity:**

1. The learner reads each item and places it into one of the three bins.
2. When all items are placed, the learner presses Check.
3. The sim marks each placement and shows the "Why" text for every incorrect one. The learner should notice that items 4, 7, 10, and 12 are cases where no assistant should be used at all.
4. The learner may press Try Again to shuffle and sort again. Only the first Check is recorded as evidence.

**Feedback:** One attempt counts. After Check, correct items show a confirmation and incorrect items show the "Why" text and the correct bin. The score is displayed as "<n> of 12 correct", with the line "Mastery needs 10 of 12 on the first Check."

**Starting State:** Twelve unplaced items and three empty bins. The question on screen is "In each case, who is doing the thinking, and is an assistant allowed?"

**Chapter Anchors:** The chapter defines tutor use and answer-machine use in "Learning with AI" and lists five situations under "When Not to Use AI": no-AI rules, a first attempt, an unverifiable answer, a hardware safety decision, and private or restricted content.
</details>

### Course AI Policy

A **course AI policy** is the written statement of what AI use is allowed in a course and on each assignment. It differs among courses and among assignments within one course, so you must read it and not assume. This course's rules are:

- You may use an AI assistant for learning and for tasks where an assignment allows it.
- You disclose AI assistance in what you submit, and you cite it.
- You keep an AI use log.
- You remain responsible for everything you submit.
- You never fabricate data or sources.

Treat these as this course's rules, not as a universal standard. If your instructor's syllabus or an assignment sheet says something different, such as banning AI on one assignment or asking for another style of citation, follow your instructor's document. When you are unsure, ask before you submit, not after.

### AI Use Disclosure

An **AI use disclosure** is a statement, in the work you submit, of whether and how an assistant helped. It tells the reader what the work is. Two parts work together. The first is a short statement with the submission, such as "I used an AI assistant to explain the period formula and to find an error in my setup. I wrote the solution and ran the checks myself. See my AI use log, entries 4 and 5." The second is the **AI use log**, a dated record of each time you used an assistant for course work.

A log entry has six parts:

1. **Date.**
2. **Assistant and version**, as exactly as the tool shows it. For hardware questions, the prompt also names the board.
3. **Request:** what you asked, in specific terms.
4. **Use:** which part of the reply you used in your work.
5. **Check:** what you did to test it.
6. **Decision:** what you kept, changed, or rejected.

The log is broader than the verification log from [Chapter 5](../05-verifying-ai-output/index.md#verification-log), which records checks on individual claims. Your verification entries can live inside the AI use log. The 3D Printing Course's section on the [engineering notebook](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#the-engineering-notebook) shows the habit of dating entries and crossing out mistakes, and the same habit applies here.

!!! mascot-warning "Write It at the Time"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A log filled in a week later is a log of what you remember, and the check and decision fields are the first to go vague. Paste the request into the log right after you send it, and finish the entry before you close the chat.

The simulation below gives you eight entries and asks which part, if any, is missing.

#### Diagram: AI Log Gap Finder

<iframe src="../../sims/ai-log-gap-finder/main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run AI Log Gap Finder Fullscreen](../../sims/ai-log-gap-finder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>AI Log Gap Finder</summary>
Type: microsim
**sim-id:** ai-log-gap-finder<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish, for each of 8 AI use log entries, whether the entry is complete or which one of its six required parts is missing or too vague to count, with at least 7 of 8 correct.

**Prerequisites:** AI use disclosure, AI use log and its six parts (date, assistant and version, request, use, check, decision), and verification log (all defined in this chapter above this block or in Chapter 5).

**Evidence of Mastery:** For each entry, the learner chooses one of seven options: Complete, or the name of the one missing or vague part. A choice is correct when it matches the answer table in Content. Mastery is at least 7 of 8 correct. Each committed choice is evidence. Reading the six-part list is exploration.

**Misconceptions:** (1) A field that has text in it is a complete field. (2) "Looks right to me" counts as a check. (3) Naming the chat tool without a version is enough. (4) Recording the request alone is a log.

**Instructional Rationale:** Analyze-level work asks the learner to separate parts of a whole and decide which one fails a criterion. Entries that look alike but fail in different places make the learner compare each field against what the field must contain.

**Content:**

The six parts: Date, Assistant and version, Request, Use, Check, Decision. A part counts as missing if it is absent or too vague to let someone repeat it. The seven answer options are Complete, Date, Assistant and version, Request, Use, Check, Decision. The eight entries, in the answer table:

| # | Entry shown to the learner | Correct answer | Why (shown as feedback) |
|---|---|---|---|
| 1 | Date: Oct 14. Assistant: A, version 4.2. Request: explain why a uniform link's weight acts at its midpoint. Use: the midpoint idea, not its wording. Check: recomputed 0.025 × 9.81 × 0.075 = 0.0184 N·m by hand. Decision: kept my own wording. | Complete | All six parts are present and specific. |
| 2 | Assistant: A, version 4.2. Request: quiz me on the verification checklist. Use: its ten questions. Check: scored my answers against Chapter 5. Decision: restudy the three I missed. | Date | There is no date, so the entry cannot be placed in time. |
| 3 | Date: Oct 15. Assistant: A, version 4.2. Request: suggest a unit check for my servo torque calculation. Use: its suggestion to carry units through. Check: looked right to me. Decision: kept the calculation. | Check | "Looked right to me" names no test that could have failed. |
| 4 | Date: Oct 16. Assistant: the chat assistant. Request: explain a torque analogy. Use: the wrench analogy. Check: asked where the analogy fails and compared the answer with Chapter 1. Decision: used the wrench analogy in my notes. | Assistant and version | "The chat assistant" does not say which assistant or which version. |
| 5 | Date: Oct 17. Assistant: A, version 4.2. Request: find the first wrong step in my arm torque solution. Check: redid the step by hand and got 0.0392 N·m. Decision: corrected step 2. | Use | The entry does not say which part of the reply was used in the work. |
| 6 | Date: Oct 18. Assistant: A, version 4.2. Request: draft five practice problems with no answers. Use: problems 1, 2, and 4. Check: solved each by hand, then compared with the key and found the key for problem 3 was ten times too large. | Decision | There is no statement of what was kept, changed, or rejected. |
| 7 | Date: Oct 19. Assistant: A, version 4.2. Request: help with the lab. Use: its outline. Check: compared the outline with the lab handout. Decision: rewrote the outline in my own words. | Request | "Help with the lab" is too vague to say what was asked. |
| 8 | Date: Oct 21. Assistant: A, version 4.2. Request: explain why my servo on a Pico 2 W jitters when it moves. Use: its advice to power the servo from a separate supply with a shared ground. Check: wired the separate supply with a shared ground and watched the servo for 60 seconds. Decision: kept the separate supply and rejected its advice to change the signal pin. | Complete | All six parts are present, specific, and the board is named. |

**Provenance:** All entries are written for this chapter, are illustrative, and are labeled so in the sim. The six parts come from the chapter section "AI Use Disclosure". "Assistant A, version 4.2" is a placeholder and not a real product.

**Rules:** The 8 entries are shown in a fixed order. Each entry has exactly one correct answer from the seven options. A choice is committed when the learner presses Answer. Mastery is met when the number of correct answers is >= 7.

**Learner Activity:**

1. The learner reads an entry and the six-part list.
2. The learner chooses Complete or the single part that is missing or too vague, and presses Answer.
3. The sim shows whether the choice was correct and the "Why" text.
4. After the eighth entry the sim shows the score and the list of entries answered incorrectly with their reasons. The learner should notice that three entries have text in every field and still fail or pass on how specific it is.

**Feedback:** Eight entries, fixed order, one attempt each. After each answer the sim shows correct or incorrect, the correct answer, and the "Why" text. The final score is "<n> of 8 correct", with the line "Mastery needs 7 of 8."

**Starting State:** Entry 1 and the six-part list are shown, with the question "Could a classmate repeat what this student did?"

**Chapter Anchors:** The chapter names the six parts of a log entry as date, assistant and version, request, use, check, and decision, and states that the board is named in the prompt for hardware questions.
</details>

### AI Citation

An **AI citation** is a credit, at the point where assistant output appears in your work, that says which assistant produced it and where to find the record. It differs from disclosure. Disclosure says how you used AI in the whole piece of work. A citation marks the specific passage, figure, or code that came from it.

This course's pattern for a citation has five elements.

| Element | Example |
|---|---|
| Assistant and version | Assistant A, version 4.2 |
| Date | Oct 14 |
| What it produced | A draft explanation of torque about a joint |
| What you did to it | Rewrote and checked by hand |
| Where the record is | AI use log, entry 7 |

If your instructor requires a particular citation style, follow that style's current guidance for AI tools. Never cite an assistant as the source of a fact. Cite the data sheet, handbook, or paper where you verified the fact, because an assistant is not a source you can look up. For code, put the citation in a comment, as in the program below. Its first two lines are comments that Python ignores. The rest blinks the onboard LED on and off every half second, and it runs on both the original Pico and the Pico 2 W.

```python
# Draft written with an AI assistant (Assistant A, version 4.2; AI use log entry 7).
# I changed the delay to 0.5 s and ran it on a Pico 2 W.
from machine import Pin
import time

led = Pin("LED", Pin.OUT)

while True:
    led.toggle()
    time.sleep(0.5)
```

## Accountability for AI Output

**Accountability for AI output** means you, and not the tool, are answerable for everything you submit, sign, or build, including the parts an assistant wrote. [Chapter 1](../01-engineering-units-estimation/index.md#professional-responsibility) said "the software told me to" is no defense. An assistant has no name on the report, no license to lose, and no one who can hold it to account. Responsibility cannot be handed to the tool, so it falls on the person who used it.

In practice this means that for every claim in your work that came from an assistant, you can say how you checked it. If you cannot, you either check it now or remove it.

**Worked example.** A student's report on the pod arm says, "The shoulder servo's stall torque is 0.18 N·m, so the pod's 0.092 N·m is within the half-of-stall limit." The assistant wrote that sentence. The class lab supply is 5.0 V.

**Step 1: List the claims and mark what was checked.** The student ran a hand calculation of the 0.092 N·m torque, so that is checked. The 0.18 N·m stall torque was never looked up, so it is not.

**Step 2: Look it up.** The SV-9 data sheet from Chapter 5 gives 0.15 N·m at 4.8 V and 0.18 N·m at 6.0 V. At 5.0 V the limit is half of 0.15, or 0.075 N·m. This is an illustrative servo, so a real project must read the real data sheet.

**Step 3: Compare.** The pod torque of 0.092 N·m is \( 0.092 / 0.075 = 1.23 \), or 123% of the limit. The requirement is not met, and the report's verdict was wrong.

**Step 4: Decide who answers for the error.** If the student had submitted the sentence unchecked, the error would be the student's, not the assistant's, and the disclosure would not have changed that. Because the student checked, the report says, "The limit at 5.0 V is 0.075 N·m (SV-9 data sheet). The requirement is not met."

## Ethics, Ownership, and Bias

Integrity connects to the wider duties of an engineer. [Chapter 1](../01-engineering-units-estimation/index.md#engineering-code-of-ethics) turned the engineering code of ethics into three habits: report honestly, say when you used an assistant and what you checked, and do not present unchecked work as checked. Three more issues sit beside them.

**Attribution.** Credit people and sources whose work you reuse, as you would without an assistant. An assistant may produce text or code that closely follows something it learned from, and it does not reliably tell you where. If a passage looks polished and unusual, find the source before you use it. If code came from an assistant or a web page, check the license first.

**Ownership.** What you paste and what you receive both involve intellectual property, as [Chapter 4](../04-context-privacy-iteration/index.md#intellectual-property) said. The 3D Printing Course explains how [intellectual property](https://dmccreary.github.io/3d-printing-course/chapters/09-safety-ethics-sustainability/#intellectual-property-in-3d-printing) and [open licenses](https://dmccreary.github.io/3d-printing-course/chapters/09-safety-ethics-sustainability/#open-source-and-creative-commons-licensing) decide what you may copy, change, and share. Rules for who owns AI-generated material differ by place and service, so follow your course or employer policy and do not guess.

**Bias.** [AI bias](../02-how-ai-assistants-work/index.md#ai-bias) means an assistant reproduces the imbalances in its training data. For an engineer, that means the design it suggests may suit the people and conditions that appear most often in its data and fit others badly. Ask, "Who is this design for, and who might it not fit?" and test the answer against your real users.

**Worked example.** A team lead says, "The assistant says the bracket is fine, so ship it." You have not seen a hand calculation.

**Step 1: Apply the code.** Public safety comes first, and a bracket that carries a load is a safety part. Competence means you check what you sign.

**Step 2: Act.** Run an independent calculation, find the source for the material strength, and record both in the log.

**Step 3: Report honestly.** Tell the lead what you checked, what you could not check, and what decision the evidence supports. If the evidence does not support shipping, say so.

## Key Takeaways

- **Learning with AI** is judged by what you can do unaided later. **Tutor use** keeps you thinking, and **answer-machine use** replaces your thinking.
- **Cognitive offloading** is fine for tasks you can do and can check. Keep the skills you are here to build.
- **Productive struggle** is effortful work in which you can state what you tried and what blocks you. When you cannot, ask for an explanation.
- The **attempt-first rule** puts your own prediction, setup, and steps into the prompt before you ask.
- A **Socratic tutoring prompt** tells the assistant to ask questions and withhold answers. A **hint ladder** gives the faintest help first, one rung at a time.
- The **explain-back technique**, **analogy request**, **analogy breakdown**, and **misconception diagnosis** keep you doing the explaining, and each answer still needs a check.
- **AI-generated practice problems** work best when you solve them before you see the key, and the key may be wrong.
- **Retrieval practice** and the **unaided competence check** measure whether the skill is really yours. A **study plan with AI** reserves time without it.
- **When not to use AI** includes no-AI rules, first attempts, unverifiable answers, hardware safety decisions, and restricted material.
- **Academic integrity** asks whether the work is allowed, still yours, disclosed, and based on real data. The **course AI policy** here is to disclose, cite, and keep a log, and your instructor's syllabus wins where it differs.
- An **AI use disclosure** and **AI use log** record date, assistant and version, request, use, check, and decision. An **AI citation** credits the specific passage, and a fact is cited to its primary source.
- **Accountability for AI output** stays with you. Ownership and bias are checked the same way as any other claim.

!!! mascot-celebration "You Can Learn With AI and Still Own the Work"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now run a Socratic tutoring session and a hint ladder, test yourself with retrieval practice and an unaided competence check, and write an AI use log entry and a citation that a reader can follow. You also know the question that settles most integrity cases: who did the thinking, and did I say so?
