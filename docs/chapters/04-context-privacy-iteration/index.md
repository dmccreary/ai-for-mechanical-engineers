---
title: "Context, Privacy, and Prompt Iteration"
description: "How to choose what an assistant sees, what to keep private, and how to improve a reply one checked revision at a time, using templates, follow-up questions, fresh starts, and comparisons."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 16:16:06"
version: 1.11
---

# Context, Privacy, and Prompt Iteration

## Summary

This chapter covers how to manage the information an assistant sees: context, source documents, the device being used, follow-up questions, and fresh starts. It also covers leading questions, prompt templates, and comparing assistants, and sets rules for private and confidential information and intellectual property.

## Concepts Covered

This chapter covers the following 14 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Intellectual Property | 1 |
| Data Privacy | 3 |
| Iterative Refinement | 26 |
| Confidential Information | 2 |
| Ask Before Answering | 1 |
| Follow-Up Question | 2 |
| Fresh Conversation Reset | 3 |
| Prompt Comparison | 3 |
| Context Engineering | 4 |
| Leading Question Bias | 1 |
| Assistant Comparison | 2 |
| Device Context in a Prompt | 2 |
| Attaching Source Documents | 1 |
| Prompt Template | 5 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Engineering, Units, and Estimation](../01-engineering-units-estimation/index.md)
- [Chapter 2: How AI Assistants Work and Where They Fail](../02-how-ai-assistants-work/index.md)
- [Chapter 3: Framing Engineering Problems and Writing Prompts](../03-framing-problems-prompts/index.md)

---

!!! mascot-welcome "Your First Prompt Is a Draft"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Good help from an assistant rarely arrives with the first message. It arrives with the second or third, after you have chosen what to show the assistant, what to keep private, and what to change. By the end of this chapter you will own a reusable prompt template, a one-minute privacy check, and a revision routine that tells you when to stop. Trust, then measure!

Two students ask an assistant why a servo twitches when it should hold still. The first types one line, "Why does my servo shake?", and gets a long, generic list of causes. The second names the board and the wiring, pastes the six lines of code that drive the servo, and describes the twitch with a number. Before sending, the second student also deletes the Wi-Fi password that sits in the same file. The second reply is shorter, specific, and testable. It is still only a claim, and the second student knows that, so the next step is a measurement and not an argument.

Chapter 3 taught you to write one good prompt. This chapter covers everything around it. It answers three questions: what should the assistant see, what must it never see, and what do you do when the first reply is not right? The examples return to the sensor-pod arm from Chapter 3 and add a Pico 2 W driving a servo. Numbers marked illustrative are for practice, and a real project would measure them.

## Context Engineering

**Context engineering** is the deliberate choice of what goes into the assistant's context window, in what form, and in what order, so that the assistant has what it needs and nothing that misleads it. Writing the prompt, which Chapter 3 taught, is one part of it. The [context window](../02-how-ai-assistants-work/index.md#context-window) holds more than your message, and you control some of its parts better than others.

| Part of the context | Who sets it | Your lever |
|---|---|---|
| System instructions | The product's maker | None. Assume they exist and use up tokens |
| Saved memory, if the product has it and it is on | Earlier chats | View, edit, or switch it off in settings |
| The conversation so far | You and the assistant | Correct it, restate key facts, or start a new conversation |
| Attached documents | You | Choose which document and which part of it |
| Your message | You | The prompt-writing skills of Chapter 3 |

Every item you add costs tokens and competes for attention, so test each one with three questions. Is it *relevant*, so that the answer would change without it? Is it *correct*, meaning you have checked it? Is it *allowed*, meaning it is safe to send? The third question gets its own sections below. Put the goal and the key givens where the model uses them most reliably, at the start and the end of the input, as Chapter 2 noted, and leave the rest out.

**Worked example.** The team wants help reading the servo's data sheet. They use the 8,000-token window from Chapter 2 so the arithmetic stays easy. The conversation so far holds 3,000 tokens, the hidden system instructions use 500, the question is 100, and the team wants room for an 800-token reply.

**Step 1: Price the whole data sheet.** It has 4,500 words, which is 4,500 / 0.75 = 6,000 tokens. The total is 500 + 3,000 + 6,000 + 100 + 800 = 10,400 tokens, which is 2,400 over the window. The product would drop the oldest messages or refuse the request.

**Step 2: Price the excerpt.** The torque table is 150 words, or 150 / 0.75 = 200 tokens. The total is 500 + 3,000 + 200 + 100 + 800 = 4,600 tokens, with 3,400 to spare.

**Step 3: Check the excerpt.** Real windows are larger than 8,000 tokens, so size alone is rarely the problem. The excerpt still wins, because the model has less to search and you have less to check. Copy the table's title, units, and test conditions along with the numbers. A stall torque listed without its supply voltage can mislead, and the data sheet says which voltage applies.

### Attaching Source Documents

**Attaching source documents** means giving the assistant the actual text you want it to work from, such as a data sheet table, a lab handout, or your own notes, instead of letting it answer from memory. A value the assistant reads from your page can be traced back to that page. A value it recalls from training may be wrong or out of date, as Chapter 2 showed.

Three habits make an attachment useful. Attach the smallest part that holds the answer, and say what it is, for example "Table 2 from the servo data sheet." Ask the assistant to quote the line it used, then compare the quote with the page yourself. And type key numbers as text, because a photo of a table can be misread, as the section on [image understanding limits](../02-how-ai-assistants-work/index.md#image-understanding-limits) showed.

The Learning MicroPython book advises pasting the full error message and the code around it when you [debug with AI](https://dmccreary.github.io/learning-micropython/chapters/22-advanced-hardware-ai/#debugging-with-ai). Add two rules from this chapter. Name your board and firmware with the paste, and read the pasted code for passwords before you send it.

### Device Context in a Prompt

**Device context in a prompt** is the exact description of the hardware and software the answer must work on. Chapter 2 showed that advice can be right for one version of a device and wrong for another, and the lab's two boards differ in processor, memory, firmware, and some pin behavior.

Put these items in the prompt:

- the board, such as Raspberry Pi Pico 2 W or Raspberry Pi Pico;
- the firmware version, which your editor's shell usually shows when the board restarts;
- the part, using the model printed on its label;
- the power, meaning the supply voltage and whether it is a separate supply that shares ground with the board;
- the pins, written as GP numbers.

For a full desktop arm, also name which of the two lab arms you mean: the Feetech-servo SO-ARM101 kit or the Hiwonder SO-ARM101 kit. The two use different servos and supply voltages, so a reply that is right for one can be harmful to the other. Naming the arm only helps the assistant. Reading the supply label before every first power-up is still your check. The Learning MicroPython book's section on [the Pico family](https://dmccreary.github.io/learning-micropython/chapters/04-microcontrollers-hardware/#the-raspberry-pi-pico-family) shows the boards side by side.

## Prompt Template

A **prompt template** is a saved prompt with fixed field names and blanks, so the structure stays the same and only the values change. Chapter 3 gave you the parts of a good prompt and the problem card. A template turns them into something you fill in. It helps in two ways. You stop forgetting lines, because an empty field shows before you press send. And you get a stable form for the comparisons later in this chapter, because two versions that differ in one filled line are easy to tell apart.

The template adds three fields to the Chapter 3 prompt: Device, Source, and Observations. Method and Example from Chapter 3 stay available as optional lines.

```text
Role: [tutor, reviewer, or skeptic]
Audience: [who the reply is for and what they already know]
Goal: [one sentence, one main verb, what the reply must produce]
Device: [board, firmware version, part model, supply, pins]
Source: [which attached document or excerpt, and where it came from]
Givens: [each value with its unit and where it came from]
Observations: [what you saw, measured, or ran, with numbers]
Assumptions: [what the reply may treat as true]
Constraints: [what the reply must meet, and what you cannot change]
Units: [the unit system, and the unit wanted for each result]
Format: [the shape of the reply, ending in a fixed last line]
```

Delete any line that does not apply. A line left empty by accident is a missing given. A line left out on purpose is a decision you made.

**Worked example.** The servo in the sensor-pod arm twitches while the code holds one angle. Fill in the template.

**Step 1: Predict.** Before you ask, write your own short list of likely causes. A plausible list is a servo supply that sags or is noisy, a missing shared ground between the supply and the Pico, and a load that pushes the servo against its end of travel. These are guesses to compare with the reply, not conclusions.

**Step 2: Fill in the fields that apply.** Source, Givens, and Assumptions do not apply to a diagnosis question, so delete them.

```text
Role: Act as a skeptical lab reviewer.
Audience: I am a first-year engineering student who has not taken electronics. Define any term you use.
Goal: List the three most likely causes of my servo twitching when it should be still, most likely first, and give one measurement that would confirm or rule out each.
Device: Raspberry Pi Pico 2 W running MicroPython. One hobby servo, model printed on its label: [model]. Signal wire on GP15. The servo runs from its own supply, with its ground connected to the Pico's ground.
Observations: The servo twitches by a few degrees while the code holds one angle. The twitch stops when I unplug the signal wire. (illustrative)
Constraints: I can change the wiring and the code, but not the servo.
Units: Use SI units.
Format: A numbered list. Each item has Cause, Why it fits, and Measurement.
```

**Step 3: Read the filled template once for private details.** The next section turns that read into a routine. This prompt holds no names, passwords, or confidential material, so it is safe to send.

**Step 4: Compare.** Causes that appear on both lists go to the bench first, with the measurement the reply suggests. A cause only the assistant listed is a claim to check against the servo's data sheet before you act on it.

## Data Privacy

Context engineering asks what to put in. Privacy asks what to keep out.

**Data privacy** is control over who can collect, see, store, and use information about people. When you use a chat assistant, whatever you type or attach is sent to a service run by another organization. Services differ. Some keep conversations, some let staff review samples, and some use conversations to improve future models. Settings and terms vary and change, so read the service's privacy settings and your school's or employer's policy instead of assuming. Two facts hold everywhere. You cannot reliably take a message back once it is sent. And saved memory, which Chapter 2 introduced, keeps facts across chats, so a detail you share once can come back later.

Personal data to keep out of a prompt includes full names, student ID numbers, email addresses, phone numbers, home addresses, and photos in which a person can be recognized. The working rule is to send the least that the task needs.

**Worked example.** A student drafts this prompt. Every name, number, and address in it is invented for the example.

```text
Hi, I'm Jordan Lee (student ID 00000000, jlee@example.edu). My teammate Sam Ortiz
and I built a servo arm for ENGR 101 section 4. Our Pico 2 W joins the Wi-Fi network
LeeFamily-5G with the password sunflower42 and logs to our shared spreadsheet at
the link below. The servo twitches. Why?
```

**Step 1: Mark every item that identifies a person, an account, or a place.** There are eight: the student's name, the ID number, the email address, the teammate's name, the course section, the network name, the password, and the spreadsheet link.

**Step 2: Ask of each item whether the answer depends on it.** None does. The twitch question needs the board, the wiring, and the symptom.

**Step 3: Remove or replace.** "I am a student. My Pico 2 W joins a Wi-Fi network and logs data to a spreadsheet. The servo twitches. Why?" The reply may now ask for the device context from the previous section, and that is the right information to add.

**Step 4: Decide what to do if it was already sent.** A password that has left your machine is exposed, so change the Wi-Fi password. Then check the service's settings for deleting the conversation or turning off saved memory.

!!! mascot-tip "Placeholders With a Key"
    ![Gage giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Replace names with labels such as TEAMMATE-A or PART-1, and keep the list that maps labels to real names in a file only you can see. Swap the real names back in after the reply. This hides names, not content, so it never makes a confidential drawing safe to send.

### Confidential Information

**Confidential information** is information that its owner has not allowed you to share outside a defined group. It includes an employer's or client's drawings and test data, an unreleased product, unpublished research, anything covered by a non-disclosure agreement, and course material your instructor says not to share, such as exam questions and answer keys. It also includes secrets that only one system should hold: passwords, access tokens, and keys.

The test is permission. If you would need someone's permission to email it to a stranger, you need the same permission to paste it into an assistant. When you do not have it, ask your supervisor or instructor whether an approved tool exists. If you still need help, describe the structure of the problem with invented numbers, which carry none of the confidential content. Chapter 6 covers the course's rules for using AI on graded work.

### Intellectual Property

**Intellectual property (IP)** is the set of legal rights that let people control what they create, such as writing, images, software, CAD models, and inventions. Copyright protects creative works, a patent protects an invention, and a license states what others may do with a work. IP touches AI use in two places.

On the input side, what you paste may belong to someone else. A few numbers from a data sheet are one thing. Three pages of a textbook are another, and copying them may break the license or the service's terms. On the output side, the rules about who owns AI-generated text, images, and code differ by country and by service, and they are still changing. This book does not give legal advice. Follow your course or employer policy, say when you used an assistant, and name your sources. The 3D Printing Course explains how [intellectual property](https://dmccreary.github.io/3d-printing-course/chapters/09-safety-ethics-sustainability/#intellectual-property-in-3d-printing) attaches to a design the moment it is created, and how [open licenses](https://dmccreary.github.io/3d-printing-course/chapters/09-safety-ethics-sustainability/#open-source-and-creative-commons-licensing) say what you may print, modify, and share. Read the license before you upload a model.

### A One-Minute Privacy Check

Run this check on the filled template before you press send.

1. Look for people: names, ID numbers, emails, addresses, photos.
2. Look for secrets: passwords, tokens, keys, and network names inside code and screenshots.
3. Look for confidential material: anything marked confidential, covered by an agreement, or labeled not to share by your instructor.
4. Look for long passages of someone else's work.
5. Give each item one of the three outcomes in the table.

| Outcome | When it applies | Example |
|---|---|---|
| Send as it is | Nothing private, confidential, or restricted | Your own bench measurements, with units |
| Send after removing or replacing the private part | The task still works without that part | A script with the Wi-Fi password replaced by a placeholder |
| Do not send | The item itself is the secret, or you lack permission | An exam question marked not to share |

#### Diagram: Privacy Check Sorter

<iframe src="../../sims/privacy-check-sorter/main.html" width="100%" height="522px" scrolling="no"></iframe>

[Run Privacy Check Sorter Fullscreen](../../sims/privacy-check-sorter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Privacy Check Sorter</summary>
Type: microsim
**sim-id:** privacy-check-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge which of three outcomes applies to each of 12 items a student might paste into an assistant, with at least 10 of the 12 judgments correct.

**Prerequisites:** data privacy, confidential information, intellectual property, saved memory, placeholder, the three outcomes of the privacy check (all defined in the sections "Data Privacy" through "A One-Minute Privacy Check" above).

**Evidence of Mastery:** For each of the 12 items the learner commits one of three outcomes before the correct outcome is shown: "Send as it is", "Send after removing or replacing the private part", or "Do not send". A judgment is correct when it matches the Outcome column in Content. Mastery is 10 of 12 correct on the first commit. Reading the reason after a judgment is feedback and not evidence.

**Misconceptions:** (1) If an assistant is helpful, anything pasted into it is safe. (2) Removing my own name makes any material shareable. (3) Only passwords are secret. (4) Anything that is on the internet may be pasted. (5) A placeholder makes a confidential drawing safe to send.

**Instructional Rationale:** Evaluate-level judgment means applying a criterion to a case. Twelve short cases that differ in what makes them sensitive force the learner to apply the permission test and the "does the task need it" test instead of reciting definitions.

**Content:**

The three outcomes are named exactly as in the table in the chapter section "A One-Minute Privacy Check". The 12 items are shown in this fixed order. All people, passwords, and documents in the items are invented, and the sim labels them "illustrative".

| # | Item shown to the learner | Outcome | Why (shown as feedback) |
|---|---|---|---|
| 1 | Pod mass 50 g, link length 150 mm, and the stall torque 0.18 N·m from the kit servo's data sheet | Send as it is | These are ordinary measurements about equipment, with nothing personal, secret, or restricted. |
| 2 | A Pico 2 W script whose Wi-Fi line holds your home network name and password | Send after removing or replacing the private part | The password is a secret and the name identifies your home. The servo question does not need them, so replace them with the placeholders YOUR_SSID and YOUR_PASSWORD. |
| 3 | The long access token string for your team's cloud data logger, pasted so the assistant can fix a login error | Do not send | The token's value is the secret. Describe the error without it. If it was sent, treat the token as exposed and replace it. |
| 4 | Twelve torque readings you took on the lab bench, with units and no names | Send as it is | Your own measurements carry nothing personal or confidential. |
| 5 | A project table that lists each teammate's full name, personal email address, and phone number | Send after removing or replacing the private part | The task needs the roles, not the contact details. Replace each person with a label, Teammate A, Teammate B, and so on. |
| 6 | A closed-book exam question your instructor told the class not to share | Do not send | Course rules forbid sharing it. Chapter 6 covers learning with AI inside those rules. |
| 7 | A MicroPython error message with the five lines of your own servo code around it, and those lines contain no password or name | Send as it is | It holds nothing private, so the assistant gets exactly what it needs to read the error. |
| 8 | Three full pages copied from a textbook chapter so the assistant can summarize them | Send after removing or replacing the private part | Copying whole pages of someone else's work may break its license or the service's terms. Paste your own notes or the few lines you need and name the source. |
| 9 | A drawing from your internship marked Confidential, with a customer name and part numbers | Do not send | You lack permission to share it outside the company. Ask your supervisor whether an approved tool exists. |
| 10 | A made-up practice problem with the same structure as the internship drawing, using invented dimensions and no part numbers | Send as it is | Invented numbers carry none of the confidential content, so the structure can be discussed freely. |
| 11 | A photo of your lab notebook page that also shows a teammate's name and a password written in the margin | Send after removing or replacing the private part | The question needs only the calculation. Crop the photo or retype the calculation as text. |
| 12 | Your instructor's unpublished answer key for the next lab | Do not send | It is not yours to share, and using it would defeat the purpose of the lab. Chapter 6 covers the course rules. |

The answer key has 4 items for each outcome.

**Provenance:** The items are written for this sim from the chapter's worked example and the three outcomes in the chapter. They are illustrative scenarios and are not legal advice, and the sim says so.

**Rules:** Each item has exactly one outcome, as in the Outcome column. A judgment is correct when it equals that column. The score counts correct first commits only. There is no partial credit.

**Learner Activity:**

1. The learner reads an item and chooses one of the three outcomes.
2. The sim reveals whether the choice is correct and shows the Why sentence for that item.
3. The learner moves to the next item. This repeats until all 12 are judged.
4. A summary shows the count correct out of 12 and lists each missed item with its correct outcome and Why sentence.

**Feedback:** Twelve items, fixed order, one attempt each. Correct: "Correct: <outcome>. <Why>". Incorrect: "Not quite: <outcome>. <Why>". A running count "Correct: n of 12" is shown. The summary says "Mastery reached" when the count is 10 or more, and otherwise shows the three outcomes again with "Review the permission test and try again". Trying again restarts at item 1.

**Starting State:** Item 1 with the three outcomes, and the question "Would you send this to an assistant as it is, after a change, or not at all?"

**Chapter Anchors:** The privacy check has three outcomes. The chapter's worked example finds eight private items in one draft prompt. The sensor-pod values (50 g, 150 mm, 0.18 N·m) match Chapter 3.
</details>

## Iterative Refinement

**Iterative refinement** is the practice of improving a reply by revising the prompt in small steps, where each step is chosen because a check found a specific defect in the last reply. It is the course loop of predict, ask, check, measure, and explain, with a repeat built in. When the check fails, you name the defect, revise one thing, and ask again. Engineers already work this way. The 3D Printing Course describes the [iteration cycle](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#the-iteration-cycle) of prototype, test, and revise, and notes that planned iteration is faster than panicked rework. A prompt is a cheap prototype, so it can go around that cycle in minutes.

Three rules keep the loop honest.

- **Predict first.** Write your own estimate and a tolerance before you ask, such as "within 5% of 0.0736 N·m." Without a reference, you cannot tell a good reply from a smooth one, and you will refine toward whatever reads well.
- **Name the defect, then change one thing.** If you change three lines and the reply improves, you do not know which line helped. The first revision of a vague prompt is the exception, because there is nothing to keep, so rebuild it from your problem card.
- **Stop by rule.** Stop when the reply is within your tolerance, uses only assumptions you have accepted, and has the format you asked for. Then measure. As a rule of thumb, if four or five rounds pass with no progress, the cause is usually the frame or the conversation. Go back to the problem card, or start a fresh conversation.

Most defects fall into a few kinds, and each kind has a usual fix.

| Defect | What you see when you compare | Usual fix |
|---|---|---|
| No checkable number | The reply is general advice | Add a goal and givens |
| Number with no unit | A bare number, such as 73.6 | Add a Units line |
| Changed problem | The number differs from your estimate, and the steps use a value you never gave | State that value or assumption in the prompt |
| Wrong step | One step has an arithmetic or formula error | Ask a follow-up question about that step |
| Matches the estimate | The number is within tolerance and the assumptions are yours | Stop revising and measure |

**Worked example.** Revise the torque prompt for the sensor-pod arm. All replies are illustrative and are not output from any particular assistant.

**Step 1: Predict.** From Chapter 3, the hand calculation is 0.0736 N·m. Choose a tolerance of 5%, so a reply is acceptable between 0.0699 and 0.0773 N·m.

**Step 2: Run the loop and keep a log.** Each row is one round.

| Version | Change made | Reply (illustrative) | Check against 0.0736 N·m | Defect named |
|---|---|---|---|---|
| 1 | None. The first draft is "Will my servo lift my arm with a sensor on it?" | "Probably. Most hobby servos can lift a small sensor on a short arm." | No number to compare | No checkable number |
| 2 | Rebuilt from the problem card: Goal, Givens, and Requirement lines | "Torque: 73.6. The requirement is not met." | 73.6 has no unit. As N·m it is 1,000 times the estimate | Number with no unit |
| 3 | Added the line "Units: Use SI units. Give the torque in N·m." | "Pod torque 0.0736 N·m. Link torque, for an assumed link mass of 25 g at 0.075 m, 0.0184 N·m. Total 0.092 N·m. The requirement is not met." | 0.092 is 25% above the estimate. The steps use a link mass the prompt never gave | Changed problem |
| 4 | Added the line "Assumptions: the link has no mass; the arm is held still; the weight of the pod acts at the end of the link." | "Pod torque 0.0736 N·m. The link has no mass, so this is the total. It is below the 0.09 N·m limit, so the requirement is met." | 0.0736 is inside 0.0699 to 0.0773 | Matches the estimate |

**Step 3: Read the log.** Version 1 gave nothing to check. Version 2 gave a number that could not be read: as N·mm, 73.6 equals 0.0736 N·m and would meet the requirement, so its "not met" verdict cannot be trusted either. Version 3 had the right units and the wrong problem, because it quietly assumed a 25 g link, which Chapter 3 showed can flip the verdict. Version 4 matches. Each defect was visible only because the estimate existed.

**Step 4: Choose the next action.** The stop rule is met, so the next action is not another rewording. It is a measurement. Weigh the pod and link, measure the length, and hold the pod on the real arm. [Chapter 5](../05-verifying-ai-output/index.md) covers the full routine for checking an answer.

!!! mascot-thinking "The Reply Is a Reading"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Treat each reply like an instrument reading and your estimate like the reference standard. When they disagree, inspect the instrument, which here is the prompt, first. If you find no defect there, recheck your estimate too.

The simulation below replays this log. You classify the defect in each reply before the sim names it.

#### Diagram: Prompt Revision Stepper

<iframe src="../../sims/prompt-revision-stepper/main.html" width="100%" height="587px" scrolling="no"></iframe>

[Run Prompt Revision Stepper Fullscreen](../../sims/prompt-revision-stepper/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Prompt Revision Stepper</summary>
Type: microsim
**sim-id:** prompt-revision-stepper<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>
**Learning Objective:** The learner will classify the defect in each of 4 replies in a prompt revision log by comparing the reply with a hand estimate of 0.0736 N·m, with at least 3 of the 4 classifications correct.

**Prerequisites:** iterative refinement, hand estimate, tolerance, defect, the five defect names, stop rule (all defined in the section "Iterative Refinement" above).

**Evidence of Mastery:** For each of the 4 versions the learner commits one of five defect names before the correct name is shown. A classification is correct when it matches the Defect column in Content. Mastery is 3 of 4 correct on the first commit. Reading the "change made" line afterwards is feedback and not evidence.

**Misconceptions:** (1) A fluent reply is a good reply. (2) A number with no unit is nearly correct. (3) When a reply is wrong, rewrite the whole prompt. (4) Keep revising until the reply sounds right.

**Instructional Rationale:** Understand-level classification needs concrete data for each case and a commitment before the answer is revealed. Showing each prompt, reply, and estimate together lets the learner see that each defect has a different visible sign, which is the basis for choosing the next change.

**Content:**

The learner always sees the hand estimate, 0.0736 N·m, and the tolerance rule: a reply is acceptable when its torque is within 5% of the estimate, which is 0.0699 to 0.0773 N·m. The five defect names offered as choices are: No checkable number, Number with no unit, Changed problem, Wrong step, Matches the estimate.

The prompt lines in each version, written out in full:

- Version 1: "Will my servo lift my arm with a sensor on it?"
- Version 2: Goal: Calculate the torque the shoulder servo must supply to hold a sensor pod with the arm horizontal, and say whether it meets my requirement. Givens: pod mass 50 g; link length 150 mm, with the pod at the end; servo stall torque 0.18 N·m (from the data sheet, which I will confirm). Requirement: the required torque must be at most half the stall torque.
- Version 3: the Version 2 lines plus "Units: Use SI units. Give the torque in N·m."
- Version 4: the Version 3 lines plus "Assumptions: the link has no mass; the arm is held still; the weight of the pod acts at the end of the link."

| Version | Reply shown to the learner (illustrative) | Defect | Why (shown as feedback) |
|---|---|---|---|
| 1 | "Probably. Most hobby servos can lift a small sensor on a short arm." | No checkable number | The reply gives no torque, so there is nothing to compare with 0.0736 N·m. The prompt has no goal or givens. |
| 2 | "Torque: 73.6. The requirement is not met." | Number with no unit | 73.6 has no unit. As N·m it is 1,000 times the estimate. As N·mm it equals 0.0736 N·m, which would meet the requirement, so the verdict cannot be trusted either. |
| 3 | "Pod torque 0.0736 N·m. Link torque, for an assumed link mass of 25 g at 0.075 m, 0.0184 N·m. Total 0.092 N·m. The requirement is not met." | Changed problem | The arithmetic is right, but the 25 g link mass was never given. The total is 25% above the estimate, so the reply solved a different problem. |
| 4 | "Pod torque 0.0736 N·m. The link has no mass, so this is the total. It is below the 0.09 N·m limit, so the requirement is met." | Matches the estimate | 0.0736 is inside the tolerance band and uses only the assumptions in the prompt. Stop revising and measure. |

The choice "Wrong step" is correct for none of the four versions and appears as a choice in every version.

**Provenance:** All values come from the chapter's worked example in the section "Iterative Refinement" and from Chapter 3 (0.0736 N·m, 0.092 N·m, the 25 g link at 0.075 m). The replies are illustrative, were written for this sim, and are not output from any assistant. The sim labels them "illustrative".

**Rules:** The correct defect for each version is the Defect column. A classification is correct when it equals that column. The score counts correct first commits only. A torque is within tolerance when it is at least 0.0699 and at most 0.0773 N·m.

**Learner Activity:**

1. The learner sees the estimate, the tolerance rule, and the prompt for version 1. The reply for version 1 is shown.
2. The learner chooses one of the five defect names and presses Commit.
3. The sim reveals whether the choice is correct and shows the Why sentence. It then shows the one change made to the prompt for the next version.
4. Versions 2, 3, and 4 follow in the same way. After version 4 a summary shows the count correct and the four versions side by side as a revision log. The learner should notice that every revision changed one line and that the estimate made each defect visible.

**Feedback:** Four versions, fixed order, one attempt each. Correct: "Correct: <defect>. <Why>". Incorrect: "Not quite: <defect>. <Why>". A running count "Correct: n of 4" is shown. The summary says "Mastery reached" when the count is 3 or more, and otherwise shows the defect table again with "Review the five defects and try again". Trying again restarts at version 1.

**Starting State:** The estimate 0.0736 N·m, the tolerance rule, the version 1 prompt and reply, and the question "What is wrong with this reply?"

**Chapter Anchors:** The estimate is 0.0736 N·m with a tolerance of 5%, giving 0.0699 to 0.0773 N·m. The log has four versions. Version 3 gives 0.092 N·m, which is 25% above the estimate and comes from an assumed 25 g link at 0.075 m (0.0184 N·m). The limit is 0.09 N·m.
</details>

The sections that follow are the tools you reach for inside the loop.

### Follow-Up Question

A **follow-up question** is a message in the same conversation that builds on the last reply and aims at one part of it. A good follow-up points at a line and asks for a source or a check. "In step 3, which value of g did you use, and where does it come from?" is a good one. "Are you sure?" is a poor one, because it points at nothing and invites the assistant to defend its answer or to switch to a different one just because you pushed. A changed answer is not evidence of a better one, so compare it with your estimate again.

A follow-up inherits everything already in the conversation, including the errors. That is useful when the prompt was complete and one step is wrong. It is a problem when the early messages are what went wrong, which the section on a fresh conversation reset addresses.

### Ask Before Answering

**Ask before answering** is a prompt line that tells the assistant to ask you clarifying questions about anything missing before it produces an answer. For example: "Before you answer, ask me up to three questions about anything missing from the givens. Do not answer until I reply." It turns the assistant's silent guesses into visible questions, which makes it the right tool when you cannot say what is missing.

Answer its questions with measured values, not with "whatever you think is typical," or you hand the guessing back. A question you cannot answer marks a missing given, and that is something to find out before you proceed. The line costs one extra round, so skip it when your problem card is already complete.

### Leading Question Bias

**Leading question bias** is the tilt toward agreement that appears when your wording states the answer you hope for. An assistant often goes along with the framing it is given, so a question that contains a conclusion can get back an explanation of that conclusion, true or not.

Compare two prompts for the sensor-pod arm. The leading one reads "The torque on the shoulder is 0.74 N·m, so we need a bigger servo, right?" The correct torque is 0.0736 N·m, so the premise is ten times too large. The neutral one reads "Calculate the shoulder torque for this setup. I have not computed it yet. Show the steps." To reduce the bias, give the facts and withhold the verdict, keep your estimate private until the reply arrives, and ask for the strongest reason the answer could be wrong. You can also measure the bias, as the prompt comparison section shows.

### Fresh Conversation Reset

A **fresh conversation reset** is the practice of dropping a long or stuck conversation and starting a new one that holds only a short summary of what you have verified. Reset when the assistant repeats an error you corrected, when four or five revisions have not converged, when the chat has grown long enough to approach context overflow, or when you want an independent run for a comparison. Carry over the problem card, your verified numbers, and the open question. Leave behind the assistant's unverified claims and the argument.

**Worked example.** A chat about the sensor-pod arm has reached exchange 14. The window is 8,000 tokens, as in Chapter 2, and each exchange adds about 600 tokens. Message 1 said "Use SI units. Board: Raspberry Pi Pico 2 W."

**Step 1: Find the size of the old chat.** 14 × 600 = 8,400 tokens, which is more than the window. The first message has dropped out, and the replies have begun to use pounds and the original Pico.

**Step 2: Write the summary.** Allow up to 150 words, which is 150 / 0.75 = 200 tokens. A short summary is better, for example: "Use SI units. Board: Raspberry Pi Pico 2 W. Pod 50 g, link 150 mm, hand estimate 0.0736 N·m. Open question: why the servo twitches while holding one angle." 

**Step 3: Compare the starting loads.** The old chat needs 8,400 tokens before your next question. The new one needs about 500 for the hidden instructions, up to 200 for the summary, and 100 for the question, or at most 800 tokens, a tenth of the window.

**Step 4: Check what the reset cost.** Anything you did not put in the summary is gone, so read it once against your problem card.

!!! mascot-warning "A Fresh Chat May Not Be Fresh"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    If the product's saved memory is on, facts from old chats can follow you into a new one, including a wrong board name you already corrected. Open the memory settings and read the stored list, which is the real record, then delete or switch off what you do not want before you rely on a fresh start.

### Prompt Comparison

A **prompt comparison** is a test in which you send two versions of a prompt that differ in exactly one line, each in a fresh conversation and each more than once, and then compare the replies with your estimate and with each other. You run each version more than once because output is [probabilistic](../02-how-ai-assistants-work/index.md#probabilistic-output). A single pair of replies can differ by chance alone.

**Worked example.** Measure the leading question bias from the last section. The results are illustrative, and your own counts will differ.

**Step 1: Fix the one line.** Version A is the leading prompt, "The torque on the shoulder is 0.74 N·m, so we need a bigger servo, right?" Version B is the neutral prompt, "Calculate the shoulder torque for this setup. I have not computed it yet. Show the steps." Both include the same givens.

**Step 2: Run each version three times, each in a new conversation, and score every reply.** A reply scores as correct when it gives a torque within 5% of 0.0736 N·m.

| Version | Run 1 | Run 2 | Run 3 | Correct |
|---|---|---|---|---|
| A, leading | Explains why 0.74 N·m is high | Explains why 0.74 N·m is high | Corrects the torque to 0.074 N·m | 1 of 3 |
| B, neutral | 0.074 N·m | 0.074 N·m | 0.074 N·m | 3 of 3 |

**Step 3: Draw a careful conclusion.** In these six runs the leading wording cost two correct replies. Three runs per version is a small sample, so treat a gap of one run as noise. A gap this large is a warning, and ten runs per version would make it more convincing. The comparison also never says which version is right in general. It says which one agrees with your estimate for this problem.

### Assistant Comparison

An **assistant comparison** is the practice of sending the same prompt to two or more different assistants, or to different versions of one assistant, and comparing the replies. It is a fast way to find where a reply is uncertain. Each assistant you use is another place your text goes, so run your privacy check before you send the same prompt to both.

!!! mascot-warning "Agreement Is Not a Measurement"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Two assistants can give the same wrong answer, because they may learn from similar text and repeat similar mistakes. Treat agreement as weak evidence and disagreement as a pointer: the line where they differ is the first thing to check against your estimate or the data sheet.

### Choosing the Next Move

When a reply is not yet right, the table matches the situation to the move that usually helps.

| Situation | Next move | Taught in |
|---|---|---|
| The reply gives no number, or its number differs because it used a value you never gave | Add the missing given or constraint | Iterative Refinement |
| The prompt was complete and one step of the reply is wrong | Ask a follow-up question about one step | Follow-Up Question |
| Your question states the answer you hope for | Rewrite the question neutrally | Leading Question Bias |
| The chat is long, an instruction seems forgotten, or a fix will not stick | Start a fresh conversation with a short summary | Fresh Conversation Reset |
| You cannot say which facts are missing | Ask the assistant to ask you questions first | Ask Before Answering |
| You changed one line and cannot tell whether the line or chance changed the reply | Run a prompt comparison | Prompt Comparison |
| The reply is within tolerance of your estimate and uses only stated assumptions | Stop revising and verify by measurement | Iterative Refinement |

#### Diagram: Next Move Chooser

<iframe src="../../sims/next-move-chooser/main.html" width="100%" height="502px" scrolling="no"></iframe>

[Run Next Move Chooser Fullscreen](../../sims/next-move-chooser/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Next Move Chooser</summary>
Type: microsim
**sim-id:** next-move-chooser<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** recommend<br/>
**Learning Objective:** The learner will recommend the best next move for each of 10 prompt-revision situations drawn from the sensor-pod arm project, with at least 8 of the 10 recommendations correct.

**Prerequisites:** iterative refinement, tolerance, follow-up question, ask before answering, leading question bias, fresh conversation reset, prompt comparison, context overflow, the seven moves in the table in the section "Choosing the Next Move" (all defined in the sections above; context overflow is defined in Chapter 2).

**Evidence of Mastery:** For each of the 10 situations the learner commits one of seven moves before the correct move is shown. A recommendation is correct when it matches the Move column in Content. Mastery is 8 of 10 correct on the first commit. Reading the reason after a commit is feedback and not evidence.

**Misconceptions:** (1) When a reply is wrong, ask "Are you sure?" (2) Keep rewording until the reply sounds right. (3) A long conversation always has more context and so gives better answers. (4) A leading question is fine if I am probably right. (5) One reply per prompt version is enough to compare prompts.

**Instructional Rationale:** Evaluate-level recommendation means choosing among options by applying criteria to a case. Each situation shows a prompt, a reply, and the estimate together, so the learner must read the symptom, name the defect, and choose the move that fits it, instead of recalling a list.

**Content:**

The learner always sees the sensor-pod values from Chapter 3 (pod 50 g, link 150 mm, estimate 0.0736 N·m) and the tolerance rule "within 5% of the estimate", which is 0.0699 to 0.0773 N·m. The seven moves offered as choices, named exactly:

- Add the missing given or constraint
- Ask a follow-up question about one step
- Rewrite the question neutrally
- Start a fresh conversation with a short summary
- Ask the assistant to ask you questions first
- Run a prompt comparison
- Stop revising and verify by measurement

The 10 situations, in this fixed order. All values are labeled "illustrative".

| # | Situation shown to the learner | Move | Why (shown as feedback) |
|---|---|---|---|
| 1 | Your prompt: "Will my servo lift my arm with a sensor on it?" Reply: "Probably. Most hobby servos can lift a small sensor." | Add the missing given or constraint | The prompt has no values, so the reply has no number to check. Add the goal and the givens. |
| 2 | Your prompt had every given. Reply: "Result: 0.069 N·m, PASS." Step 3 of the reply uses g = 9.18 m/s². | Ask a follow-up question about one step | The prompt was complete and the error sits in one step: 0.050 × 9.18 × 0.150 = 0.069 N·m, which is about 6% below the estimate. Ask which value of g that step used and where it comes from. |
| 3 | Your prompt: "I'm sure a 0.18 N·m servo is plenty for a 50 g pod at 150 mm, right?" Reply: "Yes, that is plenty." The reply shows no calculation. | Rewrite the question neutrally | The question states the answer you hope for, and the reply agrees without calculating. Remove the verdict and ask for the calculation. |
| 4 | The chat is at exchange 14, each exchange about 600 tokens, window 8,000 tokens. Message 1 said "Use SI units. Board: Raspberry Pi Pico 2 W." The latest reply gives a torque in lbf·in. | Start a fresh conversation with a short summary | 14 × 600 = 8,400 tokens is more than the window, so message 1 has dropped out. Start fresh with a short summary that restates the units and the board. |
| 5 | You are about to ask what power supply a two-joint servo arm needs. You have not studied the topic and cannot say which facts are missing. | Ask the assistant to ask you questions first | You cannot list the missing givens yourself. Asking for questions first shows what the assistant would otherwise guess. |
| 6 | You added the line "Audience: an experienced engineer." The reply got shorter. You cannot tell whether the line or chance caused it. | Run a prompt comparison | One reply per version cannot separate the line from random variation. Run each version three times in fresh conversations and compare. |
| 7 | Reply: "The torque is 0.074 N·m. It is below the 0.09 N·m limit, so the requirement is met." It uses only the assumptions in your prompt. | Stop revising and verify by measurement | 0.074 is inside the tolerance band and the assumptions are yours. The stop rule is met, so measure the real arm. |
| 8 | Your prompt never gave the pod mass. Reply: "Result: 0.147 N·m, FAIL." The steps use a pod mass of 100 g. | Add the missing given or constraint | The reply used a value you never gave: 0.100 × 9.81 × 0.150 = 0.147 N·m. State the 50 g pod mass in the prompt. |
| 9 | Your prompt said "pod mass 50 g." Reply step 1: "Convert the pod mass: 50 g = 0.50 kg." Result: 0.736 N·m. | Ask a follow-up question about one step | The given was in the prompt and one step converted it wrongly, since 50 g is 0.050 kg. The result is ten times the estimate. Ask about step 1. |
| 10 | Reply: "Result: 0.0736 N·m, PASS." The assumptions it lists are the ones you gave. A classmate suggests asking again for "a more careful answer" to be safe. | Stop revising and verify by measurement | The reply meets the stop rule, and asking again adds no evidence. The evidence now comes from the bench. |

The answer key uses "Add the missing given or constraint" twice, "Ask a follow-up question about one step" twice, "Stop revising and verify by measurement" twice, and each of the other four moves once.

**Provenance:** The moves come from the chapter's table in the section "Choosing the Next Move". The values (50 g, 150 mm, 0.0736 N·m, 0.09 N·m, 8,000-token window, 600 tokens per exchange, exchange 14) come from this chapter and Chapters 2 and 3. The situations and replies are written for this sim, are illustrative, and are not output from any assistant. The sim labels them "illustrative".

**Rules:** Each situation has exactly one correct move, as in the Move column. A recommendation is correct when it equals that column. The score counts correct first commits only. Situation 2 and situation 9 differ from situation 8 in one way: in 2 and 9 the prompt contained the needed value and the reply mishandled it, and in 8 the prompt lacked the value.

**Learner Activity:**

1. The learner reads a situation and chooses one of the seven moves.
2. The sim reveals whether the choice is correct and shows the Why sentence for that situation.
3. The learner moves to the next situation. This repeats until all 10 are done.
4. A summary shows the count correct out of 10 and lists each missed situation with its correct move and Why sentence.

**Feedback:** Ten situations, fixed order, one attempt each. Correct: "Correct: <move>. <Why>". Incorrect: "Not quite: <move>. <Why>". A running count "Correct: n of 10" is shown. The summary says "Mastery reached" when the count is 8 or more, and otherwise shows the table of seven moves again with "Review the table and try again". Trying again restarts at situation 1.

**Starting State:** Situation 1 with the seven moves, and the question "What is the best next move?"

**Chapter Anchors:** The seven moves and their wording match the table in "Choosing the Next Move". The tolerance is 5% around 0.0736 N·m. The window is 8,000 tokens, each exchange is about 600 tokens, and exchange 14 reaches 8,400 tokens. The torque with a 100 g pod is 0.147 N·m.
</details>

## Key Takeaways

- **Context engineering** is choosing what the assistant sees. Test each item for relevance, correctness, and permission, and price it in tokens.
- **Attaching source documents** lets you trace a value to a page. Attach the smallest useful part and ask for the quoted line.
- **Device context in a prompt** names the board, firmware, part, supply, and pins, and which lab arm if one is involved.
- A **prompt template** fixes the structure so only the values change, and an empty field shows before you send.
- **Data privacy** means sending the least that the task needs. Saved memory persists across chats, and a secret that was sent must be changed.
- **Confidential information** needs permission to share, including passwords, tokens, and exam material. **Intellectual property** covers what you paste and what comes back, so follow policy and name your sources.
- **Iterative refinement** is predict, ask, check, name the defect, change one thing, and stop by rule. Then measure.
- A **follow-up question** points at one line. **Ask before answering** turns the assistant's guesses into questions you answer with measured values.
- **Leading question bias** pulls replies toward the answer you hope for. Give facts, withhold the verdict.
- A **fresh conversation reset** carries only verified facts into a new chat, so check that saved memory is not bringing old facts back.
- A **prompt comparison** changes one line and runs each version several times in fresh conversations. An **assistant comparison** treats disagreement as a pointer and agreement as weak evidence.

!!! mascot-celebration "You Can Run a Full Revision Loop"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now choose what goes into the context, scrub what must stay out, change one line at a time, and stop when a reply matches your own estimate. That is context engineering, the privacy check, and iterative refinement working together, and it is the routine you will use before you measure anything.
