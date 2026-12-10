---
title: "Privacy Check Sorter"
description: "The learner will judge which of three outcomes applies to each of 12 items a student might paste into an assistant, with at least 10 of the 12 judgments correct."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Privacy Check Sorter



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 4: Context, Privacy, and Prompt Iteration](../../chapters/04-context-privacy-iteration/index.md).

```text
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
```

## Related Resources

- [Chapter 4: Context, Privacy, and Prompt Iteration](../../chapters/04-context-privacy-iteration/index.md)
