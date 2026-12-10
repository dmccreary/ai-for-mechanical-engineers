---
title: "Need Statement Sorter"
description: "The learner will distinguish nine draft statements into Need statement, Solution in disguise, and Too vague to test, with at least 8 of 9 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# Need Statement Sorter



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 15: Engineering Design with AI](../../chapters/15-engineering-design-ai/index.md).

```text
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
```

## Related Resources

- [Chapter 15: Engineering Design with AI](../../chapters/15-engineering-design-ai/index.md)
