---
title: "Test Prediction Bench"
description: "The learner will judge whether each of 15 test cases, applied to 3 short functions, will pass or fail, by reading each function and comparing its code with the hand-worked expected value, with at least 12 of 15 judgments correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Test Prediction Bench



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 8: Errors, AI-Generated Code, and Debugging](../../chapters/08-errors-ai-code-debugging/index.md).

````text
Type: microsim
**sim-id:** test-prediction-bench<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of 15 test cases, applied to 3 short functions, will pass or fail, by reading each function and comparing its code with the hand-worked expected value, with at least 12 of 15 judgments correct on the first attempt.

**Prerequisites:** test case, typical case, edge case, unit trap, minimal failing example, code reading (all defined in the sections above), and the torque and circle-area formulas used in Chapters 1 and 7.

**Evidence of Mastery:** For each of the 15 test cases the learner commits Pass or Fail before the actual output is shown. A judgment is correct when it matches the Result column in Content, where an error counts as Fail. Mastery is 12 of 15 correct on the first attempt. Reading the actual output afterward is not evidence.

**Misconceptions:** (1) If most tests pass, the function is correct. (2) A test with a single item or a zero input is a strong test. (3) A function that returns True or False cannot be wrong in a way tests can find.

**Instructional Rationale:** Judging a test result before running the test requires the learner to read the code and apply it to an input, which is the review skill the chapter teaches. Functions with one bug that most tests miss, and one correct function, prevent the learner from assuming that every function is wrong or every test is useful.

**Content:**

The sim shows three functions. The learner sees the code and each test's input and hand-worked expected value, and judges each test. The sim does not show the labels "buggy" and "correct" used below to the learner.

Function 1 (buggy):

```text
def total_torque_nm(payloads):
    for mass_g, reach_mm in payloads:
        total_nm = 0
        total_nm = total_nm + (mass_g / 1000) * 9.81 * (reach_mm / 1000)
    return total_nm
```

Function 2 (buggy):

```text
def holds_marker(mass_g, reach_mm, stall_torque_nm):
    torque_nm = mass_g * 9.81 * reach_mm / 1000
    return torque_nm <= 0.5 * stall_torque_nm
```

Function 3 (correct):

```text
import math

def pin_area_m2(diameter_mm):
    diameter_m = diameter_mm / 1000
    return math.pi * diameter_m ** 2 / 4
```

The 15 test cases, in fixed order:

| # | Function | Test input | Hand-worked expected value | Actual output (revealed after judging) | Result | Why (shown as feedback) |
|---|---|---|---|---|---|---|
| 1 | 1 | `[(20, 150)]` | 0.02943 | 0.02943 | Pass | With one item the reset of the total on each pass does no harm. |
| 2 | 1 | `[(20, 150), (20, 150)]` | 0.05886 | 0.02943 | Fail | The total is reset on the second pass, so only the last item is counted. |
| 3 | 1 | `[(20, 150), (35, 90), (50, 40)]` | 0.0800 (about 0.07995) | 0.01962 | Fail | Only the last item is counted: 50 g at 40 mm gives 0.01962. |
| 4 | 1 | `[(20, 0)]` | 0 | 0.0 | Pass | One item with zero reach has a torque of zero, and the reset does no harm. |
| 5 | 1 | `[]` | 0 | `UnboundLocalError: cannot access local variable 'total_nm' where it is not associated with a value` | Fail | With no items the loop never runs, so the total is never created. An error counts as a fail. |
| 6 | 2 | `holds_marker(20, 150, 0.18)` | True (0.02943 N·m is below half of 0.18 N·m, which is 0.09 N·m) | False | Fail | The mass in grams is used as if it were kilograms, so the torque is 29.43 and the test says it does not hold. |
| 7 | 2 | `holds_marker(500, 150, 0.18)` | False (0.736 N·m is above 0.09 N·m) | False | Pass | The torque is 1000 times too big, and it is above the limit either way, so the bug does not show. |
| 8 | 2 | `holds_marker(0, 150, 0.18)` | True (torque 0) | True | Pass | Zero mass gives zero torque in either unit. |
| 9 | 2 | `holds_marker(20, 150, 0)` | False (0.02943 N·m is above a limit of 0) | False | Pass | The torque is above a limit of 0 whether or not it is 1000 times too big. |
| 10 | 2 | `holds_marker(100, 150, 0.18)` | False (0.147 N·m is above 0.09 N·m) | False | Pass | The torque is above the limit either way, so the bug does not show. |
| 11 | 3 | `pin_area_m2(0)` | 0 | 0.0 | Pass | A pin of zero diameter has no area. |
| 12 | 3 | `pin_area_m2(1)` | 7.854e-07 (0.7854 mm²) | 7.853981633974482e-07 | Pass | The function includes the division by 4, so it matches the hand value within 1%. |
| 13 | 3 | `pin_area_m2(2)` | 3.1416e-06 (3.1416 mm²) | 3.141592653589793e-06 | Pass | The function matches Chapter 1's area for a 2 mm pin. |
| 14 | 3 | `pin_area_m2(4)` | 1.2566e-05 (12.566 mm²) | 1.2566370614359172e-05 | Pass | Four times the area of a 2 mm pin, as the square of the diameter predicts. |
| 15 | 3 | `pin_area_m2(10)` | 7.854e-05 (78.54 mm²) | 7.853981633974483e-05 | Pass | The function matches the hand value for a 10 mm pin. |

After the 15 judgments, the sim states which tests in each function could tell the bug from the correct code: for Function 1, tests 2, 3, and 5; for Function 2, test 6 only; for Function 3, none, because the function is correct.

**Provenance:** Functions 1 and 2 are the chapter's buggy examples. Function 3 is the corrected pin area from the Logic Error section. Actual outputs were produced by running the functions in Python 3.11. Expected values are hand calculations from the chapter's examples; the values 20 g, 150 mm, 0.18 N·m, and 2 mm are illustrative values from Chapter 1.

**Rules:** Each function is evaluated with ordinary Python 3 arithmetic and g = 9.81 m/s². A test passes when the actual output is within 1% of the expected value (within 1e-9 when the expected value is 0), or when a True or False output equals the expected True or False. A test that raises an error fails. The learner's Pass or Fail judgment is correct when it matches the Result column. The sim does not run learner code.

**Learner Activity:**

1. The learner reads Function 1 and test 1 (its input and expected value).
2. The learner chooses Pass or Fail and presses Commit.
3. The sim reveals the actual output and the Why sentence. The learner presses Next.
4. This repeats through all five tests of Function 1, then Functions 2 and 3.
5. A summary shows the count correct out of 15, lists each missed test with its actual output and Why sentence, and shows the tests that could tell the bug from correct code for each function.

**Feedback:** Fifteen tests, fixed order, one attempt each. Correct: "Correct: <Pass/Fail>. <Why>". Incorrect: "Not quite: this test <passes/fails>. <Why>". A running count "Correct: n of 15" is shown. The summary says "Mastery reached" when the count is 12 or more, and otherwise says "Re-read the functions and try again"; trying again restarts at test 1. The actual output is always revealed after the single attempt.

**Starting State:** Function 1 with test 1 shown, its expected value 0.02943 N·m, and the question "Will this test pass or fail?"

**Chapter Anchors:** The chapter's test run of Function 1 (two PASS, two FAIL, one ERROR), the buggy `holds_marker` and its test (20 g, 150 mm, 0.18 N·m), and the pin area for a 2 mm pin (3.14e-6 m²). The chapter states that a test passes only if the wrong code would give a different answer.
````

## Related Resources

- [Chapter 8: Errors, AI-Generated Code, and Debugging](../../chapters/08-errors-ai-code-debugging/index.md)
