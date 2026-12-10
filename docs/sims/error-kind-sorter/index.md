---
title: "Error Kind Sorter"
description: "The learner will classify each of 9 short Python programs as a syntax error, a runtime error, or a logic error, given the program and what it printed, with at least 7 of 9 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Understand
---

# Error Kind Sorter



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 8: Errors, AI-Generated Code, and Debugging](../../chapters/08-errors-ai-code-debugging/index.md).

```text
Type: microsim
**sim-id:** error-kind-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** classify<br/>
**Learning Objective:** The learner will classify each of 9 short Python programs as a syntax error, a runtime error, or a logic error, given the program and what it printed, with at least 7 of 9 correct on the first attempt.

**Prerequisites:** syntax error, runtime error, logic error, exception, traceback (all defined in the section "The Three Kinds of Errors" above), and the hand expectations used in Chapters 1 and 7.

**Evidence of Mastery:** For each program the learner commits one of three kinds before the reason is shown. An answer is correct when it matches the Correct kind column in Content. Mastery is 7 of 9 correct on the first attempt. Reading the reason afterward is not evidence.

**Misconceptions:** (1) A program that prints an answer without an error message is correct. (2) A crash on line 5 means the mistake is a syntax error. (3) Python can tell when a formula is wrong or a unit is wrong.

**Instructional Rationale:** Classifying (an Understand-level verb) requires the learner to match each program's behavior to a category, so the learner commits a kind before seeing the reason. Mixing three logic errors that print plausible numbers among six messages forces the learner to ask "did the program print a message, and did it print the right number?", the habit the chapter teaches.

**Content:**

Each item shows the program lines, what Python printed (output text), and what the programmer expected. All outputs were produced by running the program in Python 3.11; file paths are shortened to the file name.

| # | Program | What Python printed | What the programmer expected | Correct kind | Why (shown as feedback) |
|---|---|---|---|---|---|
| 1 | `reach_mm = 180` then `if reach_mm > 200` (no colon) then `    print("Too far")` | `SyntaxError: expected ':'` | "Too far" only if the reach is above 200 mm | Syntax | Python found the missing colon before running any line. |
| 2 | `torque_nm = 0.02943` then `print(torque_Nm)` | `NameError: name 'torque_Nm' is not defined. Did you mean: 'torque_nm'?` | The torque printed | Runtime | The grammar was fine, and Python stopped on the line that used a name that does not exist. |
| 3 | `for angle_deg in range(0, 90, 30):` then `    print(angle_deg)` | Three lines: `0`, `30`, `60` | Four lines: 0, 30, 60, and 90 | Logic | No message appeared, and the loop stopped before 90 because `range` excludes its stop value. |
| 4 | `print "Done"` | `SyntaxError: Missing parentheses in call to 'print'. Did you mean print(...)?` | The word Done printed | Syntax | Python 3 requires parentheses, and Python refused before running. |
| 5 | `reach_m = float("150 mm") / 1000` then `print(reach_m)` | `ValueError: could not convert string to float: '150 mm'` | 0.15 | Runtime | The syntax was fine, and the text "150 mm" cannot be turned into a number while the program runs. |
| 6 | `distance_mm = 400`, `time_s = 0.2`, `speed_mps = distance_mm / time_s`, `print(speed_mps)` | `2000.0` | About 2 m/s (0.4 m in 0.2 s) | Logic | No message appeared, and the answer is 1000 times too big because millimeters were divided by seconds but the name says m/s. |
| 7 | `link_lengths_m = [0.10, 0.10` then `print(link_lengths_m)` | `SyntaxError: '[' was never closed` | The two lengths printed | Syntax | Python found the unclosed bracket before running any line. |
| 8 | `link_lengths_m = [0.10, 0.10]` then `print(link_lengths_m[2])` | `IndexError: list index out of range` | The second link length | Runtime | The list has items 0 and 1 only, and the failure happens when the line runs. |
| 9 | `import math`, then `def pin_area_m2(diameter_mm):`, then `    diameter_m = diameter_mm / 1000`, then `    return math.pi * diameter_m ** 2`, then `print(pin_area_m2(2.0))` | `1.2566370614359172e-05` | About 3.14e-06 m² (Chapter 1) | Logic | No message appeared, and the area is four times too big because the diameter was squared instead of the radius. |

The three kinds appear three times each. The item order is fixed.

**Provenance:** Items 1 to 8 are written for this sim from the chapter's examples and from the exceptions listed in its table. Item 9 is the chapter's pin example. The printed outputs were produced by running each program in Python 3.11 (item 6 uses illustrative values of 400 mm and 0.2 s, and the sim labels them "illustrative").

**Rules:** An answer is correct when it matches the Correct kind column exactly. The three kinds are Syntax, Runtime, and Logic. The score counts first commitments only. There is no partial credit and an item cannot be answered twice.

**Learner Activity:**

1. The learner reads the program, what Python printed, and what the programmer expected for item 1.
2. The learner chooses Syntax, Runtime, or Logic and presses Commit.
3. The sim shows whether the answer was right, the Why sentence, and the correct kind. The learner presses Next.
4. This repeats through item 9. A summary shows the count correct out of 9 and lists each missed item with its correct kind and Why sentence.

**Feedback:** Nine items, fixed order, one attempt each. Correct: "Correct: <kind>. <Why>". Incorrect: "Not quite: this is a <kind> error. <Why>". A running count "Correct: n of 9" is shown. The summary says "Mastery reached" when the count is 7 or more, and otherwise says "Re-read the items you missed and try again"; trying again restarts at item 1.

**Starting State:** Item 1 with its program, its output, its expectation, three kind choices, and the question "Which kind of error is this?"

**Chapter Anchors:** The chapter's table of kinds (syntax before running, runtime while running, logic only if you check). The chapter's pin example (3.14e-6 m² expected, 1.26e-5 m² printed). The chapter states that Python 3.11 was used and that wording changes between versions.
```

## Related Resources

- [Chapter 8: Errors, AI-Generated Code, and Debugging](../../chapters/08-errors-ai-code-debugging/index.md)
