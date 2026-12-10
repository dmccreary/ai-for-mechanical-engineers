---
title: "Python Line Tracer"
description: "The learner will execute two short Python programs by hand, line by line, typing the value each assignment stores and the numbers each print statement shows, with at least 13 of 15 entries within 1% of the correct value on the first attempt."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Python Line Tracer



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 7: Python Fundamentals with Thonny](../../chapters/07-python-fundamentals/index.md).

```text
Type: microsim
**sim-id:** python-line-tracer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** execute<br/>
**Learning Objective:** The learner will execute two short Python programs by hand, line by line, typing the value each assignment stores and the numbers each print statement shows, with at least 13 of 15 entries within 1% of the correct value on the first attempt.

**Prerequisites:** computer program, print statement, variable, assignment (all defined above in this chapter); multiplication, addition, and division written with the symbols `*`, `+`, and `/`.

**Evidence of Mastery:** At each of the 15 prompts the learner types a number before the sim runs the line. An entry is correct when it is within 1% of the correct value in the Content tables (for a correct value of 0 the entry must be exactly 0). Mastery is 13 of 15 correct on the first attempt. Watching the sim run a line after the entry is not evidence.

**Misconceptions:** (1) A variable updates by itself when a variable it was calculated from changes. (2) `total_mm = total_mm + reading_mm` is an impossible equation instead of an update. (3) A print statement changes a stored value.

**Instructional Rationale:** Executing code by hand is an Apply-level skill, so the learner commits a predicted value before the sim runs the line. Two programs with a reassignment in each expose the two most common beginner models, "variables are linked like spreadsheet cells" and "equals means equal".

**Content:**

Two programs, run one after the other. The sim shows the program with the next line to run marked, and a table of variable names and their current values that starts empty.

Program A (7 lines, 7 prompts):

| Line | Code | Prompt shown to the learner | Correct value | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | `mass_kg = 0.020` | Value stored in mass_kg? | 0.02 | The right side is the number 0.020. |
| 2 | `distance_m = 0.150` | Value stored in distance_m? | 0.15 | The right side is the number 0.150. |
| 3 | `weight_n = mass_kg * 9.81` | Value stored in weight_n? | 0.1962 | 0.020 times 9.81 is 0.1962 N. |
| 4 | `torque_nm = weight_n * distance_m` | Value stored in torque_nm? | 0.02943 | 0.1962 times 0.150 is 0.02943 N·m. |
| 5 | `distance_m = distance_m * 2` | New value of distance_m? | 0.3 | The right side is worked out first with the old 0.15, then stored back under the same name. |
| 6 | `double_torque_nm = weight_n * distance_m` | Value stored in double_torque_nm? | 0.05886 | 0.1962 times the new 0.3 is 0.05886 N·m. |
| 7 | `print(torque_nm, double_torque_nm)` | Two numbers shown, typed in order | 0.02943 and 0.05886 (both must be within 1%; the prompt counts as one) | torque_nm was calculated before distance_m changed, so it keeps its old value. |

Program B (8 lines, 8 prompts):

| Line | Code | Prompt shown to the learner | Correct value | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | `total_mm = 0` | Value stored in total_mm? | 0 | The right side is the number 0. |
| 2 | `reading_mm = 150` | Value stored in reading_mm? | 150 | The right side is the number 150. |
| 3 | `total_mm = total_mm + reading_mm` | New value of total_mm? | 150 | 0 plus 150, stored back under total_mm. |
| 4 | `reading_mm = 152` | New value of reading_mm? | 152 | The name now points to 152. |
| 5 | `total_mm = total_mm + reading_mm` | New value of total_mm? | 302 | 150 plus 152, stored back under total_mm. |
| 6 | `count = 2` | Value stored in count? | 2 | The right side is the number 2. |
| 7 | `average_mm = total_mm / count` | Value stored in average_mm? | 151 | 302 divided by 2 is 151.0. |
| 8 | `print(average_mm)` | Number shown | 151 | Print shows the stored value 151.0 and changes nothing. |

**Provenance:** Program A is the chapter's worked example in the Variable section (mass 0.020 kg, distance 0.150 m, g = 9.81 m/s²). Program B is written for this sim; its readings are illustrative ruler readings in millimeters, and the sim labels them "illustrative". Every correct value was produced by running the program in Python 3.

**Rules:** The sim executes each line with ordinary Python 3 arithmetic. The right side of an assignment is evaluated first using current values, then stored. An entry is correct when |entry − correct| <= 0.01 × |correct|; for a correct value of 0 the entry must equal 0. Entries may be typed as decimals (0.02) or with a trailing zero (0.020); non-numeric entries are not counted and the learner is asked to type a number.

**Learner Activity:**

1. The learner reads Program A and sees line 1 marked as next.
2. The learner types the value that line will store and presses Check. The sim then runs the line, updates the variable table, and shows the Why sentence.
3. The learner presses Next to move to the following line. This repeats through line 7, where two numbers are typed.
4. Program B follows in the same way. After line 5 of Program B, the sim shows total_mm changing in place while reading_mm stays at 152.
5. A summary shows the count correct out of 15, and lists each missed line with the correct value and its Why sentence.

**Feedback:** Fifteen prompts in fixed order, one attempt each. Correct: "Correct: <value>. <Why>". Incorrect: "Not quite: the value is <correct value>. <Why>". A running count "Correct: n of 15" is shown. The summary says "Mastery reached" when the count is 13 or more, and otherwise says "Trace the lines you missed and try again"; trying again restarts Program A. The correct value is always revealed after the single attempt.

**Starting State:** Program A with line 1 marked as next, an empty variable table, and the question "What will line 1 store?"

**Chapter Anchors:** Program A matches the chapter's worked example values (0.1962 N, 0.02943 N·m, and 0.05886 N·m for the doubled distance). The chapter states that `=` stores a value and does not make two things equal, and that a stored variable does not update itself.
```

## Related Resources

- [Chapter 7: Python Fundamentals with Thonny](../../chapters/07-python-fundamentals/index.md)
