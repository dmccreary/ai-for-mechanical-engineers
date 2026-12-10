---
title: "Function Call Tracer"
description: "The learner will calculate the value returned by each of 8 function calls and judge whether each result makes sense, with at least 7 of 8 values within 1% and at least 7 of 8 judgments correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Function Call Tracer



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 7: Python Fundamentals with Thonny](../../chapters/07-python-fundamentals/index.md).

````text
Type: microsim
**sim-id:** function-call-tracer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the value returned by each of 8 function calls and judge whether each result makes sense, with at least 7 of 8 values within 1% and at least 7 of 8 judgments correct on the first attempt.

**Prerequisites:** function, parameter, argument, return, calling a function, keyword argument, unit suffix in a name (all defined in the sections "Function" and "Variable" above).

**Evidence of Mastery:** For each call the learner types the returned number and then chooses "Makes sense" or "Does not make sense" before the answer is revealed. A number is correct when it is within 1% of the Correct value column. A judgment is correct when it matches the Judgment column. Mastery is 7 of 8 correct numbers and 7 of 8 correct judgments on the first attempt. Reading the explanation afterward is not evidence.

**Misconceptions:** (1) Python checks units, so passing millimeters to a meters parameter raises an error. (2) The order of arguments never matters.

**Instructional Rationale:** Calculating a call's return value applies the definition of a function to new arguments. The added sense judgment makes the learner compare the result with a hand expectation, which is the habit the chapter wants for AI-written code.

**Content:**

The sim shows three function definitions, which stay visible for all 8 calls:

```text
def joint_torque_nm(mass_kg, distance_m):
    return mass_kg * 9.81 * distance_m

def stress_pa(force_n, area_m2):
    return force_n / area_m2

def mm_to_m(length_mm):
    return length_mm / 1000
```

The hand expectations shown to the learner for the judgments: a 0.020 kg mass at 0.150 m gives a torque of about 0.03 N·m, and a force of 1000 N on an area of 0.0002 m² gives a stress of about 5 MPa (5,000,000 Pa).

The 8 calls, in this fixed order:

| # | Call | Correct value | Judgment | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | `joint_torque_nm(0.020, 0.150)` | 0.02943 | Makes sense | It matches the 0.029 N·m hand estimate from Chapter 1. |
| 2 | `joint_torque_nm(0.040, 0.300)` | 0.11772 | Makes sense | Both inputs are doubled, so the torque is four times 0.02943. |
| 3 | `joint_torque_nm(0.020, 150)` | 29.43 | Does not make sense | The distance was passed in millimeters, where meters are expected, so the result is 1000 times too large. |
| 4 | `joint_torque_nm(distance_m=0.150, mass_kg=0.020)` | 0.02943 | Makes sense | Named arguments can be given in any order. |
| 5 | `stress_pa(1000, 2e-4)` | 5000000 | Makes sense | 1000 N divided by 0.0002 m² is 5,000,000 Pa, which is 5 MPa. |
| 6 | `stress_pa(2e-4, 1000)` | 0.0000002 | Does not make sense | The arguments are swapped, so the area was divided by the force, giving about 2e-7. |
| 7 | `mm_to_m(150)` | 0.15 | Makes sense | 150 mm divided by 1000 is 0.15 m. |
| 8 | `joint_torque_nm(0.020, mm_to_m(150))` | 0.02943 | Makes sense | The inner call runs first and returns 0.15 m, so the result equals call 1. |

For call 6 the learner may type 0.0000002 or 2e-7; both are accepted.

**Provenance:** The function definitions and calls are written for this sim from the chapter's torque and stress examples. Calls 1 to 4 use the chapter's mass and distance; calls 5 and 6 use illustrative values of 1000 N and 0.0002 m², which the sim labels "illustrative". The correct values were produced by running the calls in Python 3.

**Rules:** Values are computed with ordinary Python 3 arithmetic and g = 9.81 m/s². A typed number is correct when |entry − correct| <= 0.01 × |correct|. The correct value of call 3 is 29.43 and of call 6 is 2e-7. The sense judgments follow the Judgment column and never depend on the learner's typed number.

**Learner Activity:**

1. The learner reads call 1 and types the number the call returns.
2. The learner chooses "Makes sense" or "Does not make sense" and presses Check.
3. The sim reveals both correct answers and the Why sentence, and the learner presses Next.
4. After call 8, the summary lists the count of correct numbers, the count of correct judgments, and each missed call with its correct value, correct judgment, and Why sentence.

**Feedback:** Eight calls, fixed order, one attempt each, two answers per call. Correct: "Correct: <value>. <Why>". Incorrect: "Not quite: the call returns <correct value>, and it <makes sense / does not make sense>. <Why>". A running count of each kind is shown. The summary says "Mastery reached" when both counts are 7 or more, and otherwise says "Trace the calls you missed and try again"; trying again restarts at call 1.

**Starting State:** The three function definitions, call 1, an empty answer box, and the question "What number does this call return?"

**Chapter Anchors:** The chapter's function example gives 0.02943, 0.11772, and 29.430000000000003 for calls like 1, 2, and 3. The chapter states that torque is proportional to both inputs (doubling both gives four times) and that argument order matters for a quotient like stress. The chapter's own stress example uses 5000 N and 3.14e-6 m², which differ from this sim's calls 5 and 6 (1000 N and 0.0002 m²).
````

## Related Resources

- [Chapter 7: Python Fundamentals with Thonny](../../chapters/07-python-fundamentals/index.md)
