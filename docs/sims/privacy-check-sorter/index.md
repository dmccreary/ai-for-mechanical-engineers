---
title: "Privacy Check Sorter"
description: "Judge twelve items a student might paste into an AI assistant as send as it is, send after removing the private part, or do not send."
image: /sims/privacy-check-sorter/privacy-check-sorter.png
og:image: /sims/privacy-check-sorter/privacy-check-sorter.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Privacy Check Sorter

<iframe src="main.html" width="100%" height="522px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/privacy-check-sorter/main.html" width="100%" height="522px" scrolling="no"></iframe>
```

## Description

Twelve items appear one at a time, each something a student might paste into an AI assistant: sensor-pod measurements, a MicroPython script with a Wi-Fi password in it, a team contact list, an exam question, a confidential internship drawing, and others. For each one you choose one of the three outcomes of the chapter's one-minute privacy check: **Send as it is**, **Send after removing or replacing the private part**, or **Do not send**.

The items differ in what makes them sensitive. Some hold a secret, some identify people, some belong to someone else, and some carry nothing private at all. Two test cases decide most of them: the permission test (would you need permission to email it to a stranger?) and the task test (does the answer depend on the private part?). The answer key has four items for each outcome. All names, passwords, and documents are invented, and the sim is not legal advice.

## How to Use

1. Read the item and the three outcomes, each with the condition under which it applies.
2. Press one of the three outcome buttons. You get one try per item.
3. Read whether you were right and why, then press **Next item**. The running count shows how many first answers were correct.
4. After twelve items the summary lists the items you missed with the correct outcome and the reason. Ten of twelve shows mastery. Press **Try again** to start over at item 1.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge which of three outcomes applies to each of 12 items a student might paste into an assistant, with at least 10 of the 12 judgments correct.

**Time:** about 10 minutes.

**Activity:** Students work alone through the twelve items, then pair up and compare their missed items. For each miss, the pair names which test decided it, the permission test or the task test, and for any "Send after removing" item writes the exact placeholder they would use.

**Check for understanding:**

- Removing your own name from a confidential internship drawing does not make it safe to send. Which test does it still fail, and why does a placeholder not help?
- An access token and a Wi-Fi password are both secrets. Why is the script with a Wi-Fi password "send after removing", while the token is "do not send"?
- Three pages of a textbook are not private. Why are they still not "send as it is"?

## References

- [Chapter 4: A One-Minute Privacy Check](../../chapters/04-context-privacy-iteration/index.md#a-one-minute-privacy-check)
- [Chapter 4: Data Privacy](../../chapters/04-context-privacy-iteration/index.md#data-privacy)
- [Chapter 4: Confidential Information](../../chapters/04-context-privacy-iteration/index.md#confidential-information)
- [Chapter 4: Intellectual Property](../../chapters/04-context-privacy-iteration/index.md#intellectual-property)
