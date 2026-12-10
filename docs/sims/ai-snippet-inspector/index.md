---
title: "AI Snippet Inspector"
description: "The learner will judge whether each of 9 short assistant-written Python programs is correct, gives a wrong answer, or stops with an error, and will identify the faulty line in each faulty program, with at least 7 of 9 fully correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# AI Snippet Inspector



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 7: Python Fundamentals with Thonny](../../chapters/07-python-fundamentals/index.md).

```text
Type: microsim
**sim-id:** ai-snippet-inspector<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of 9 short assistant-written Python programs is correct, gives a wrong answer, or stops with an error, and will identify the faulty line in each faulty program, with at least 7 of 9 fully correct on the first attempt.

**Prerequisites:** variable, unit suffix in a name, data type, arithmetic expression and operator precedence, for loop and range, function, module import, radians versus degrees (all defined above in this chapter).

**Evidence of Mastery:** For each program the learner commits a verdict (Correct, Wrong answer, or Error) and, for a program judged faulty, the number of the faulty line, before the output is revealed. An item is fully correct when the verdict matches the Verdict column and, for a faulty program, the line number matches the Faulty line column. Mastery is 7 of 9 fully correct on the first attempt. Reading the explanation afterward is not evidence.

**Misconceptions:** (1) Code that runs without an error is correct. (2) Python converts units automatically. (3) Any function name an assistant writes exists. (4) `^` is a power operator. (5) `range` includes its stop value.

**Instructional Rationale:** Evaluating code requires a judgment against a criterion, so the learner compares each program with a stated request and a hand estimate before seeing any output. Mixing two correct programs with seven faulty ones prevents the learner from assuming that every assistant answer is wrong or every one is right.

**Content:**

Each program is shown with its request and hand estimate. The learner sees the numbered lines of code, not the output, until after committing. Line numbers count from 1 at the first line shown.

| # | Request and hand estimate shown | Code (numbered lines) | Output revealed after commit | Verdict | Faulty line | Why (shown as feedback) |
|---|---|---|---|---|---|---|
| 1 | Torque in N·m of a 20 g mass 150 mm from a joint. Hand estimate: about 0.03 N·m. | 1 `mass_kg = 0.020`; 2 `reach_mm = 150`; 3 `torque_nm = mass_kg * 9.81 * reach_mm`; 4 `print(torque_nm)` | `29.430000000000003` | Wrong answer | 3 | The reach in millimeters is used where the formula needs meters, so the answer is 1000 times too large. |
| 2 | The same torque. Hand estimate: about 0.03 N·m. | 1 `mass_kg = 0.020`; 2 `reach_mm = 150`; 3 `torque_nm = mass_kg * 9.81 * reach_mm / 1000`; 4 `print(round(torque_nm, 4))` | `0.0294` | Correct | none | Dividing by 1000 converts millimeters to meters, and the result matches the estimate. |
| 3 | Horizontal position in m of the end of a 0.10 m link at a shoulder angle of 30° above horizontal. Hand estimate: 0.10 × cos 30° is about 0.087 m. | 1 `import math`; 2 `shoulder_deg = 30`; 3 `link_m = 0.10`; 4 `hand_x_m = link_m * math.cos(shoulder_deg)`; 5 `print(round(hand_x_m, 4))` | `0.0154` | Wrong answer | 4 | `math.cos` expects radians, so 30 was treated as 30 radians. It needs `math.radians(shoulder_deg)`. |
| 4 | The sine of 30°, using the math module. Hand value: 0.5. | 1 `import math`; 2 `angle_deg = 30`; 3 `print(math.sind(angle_deg))` | `AttributeError: module 'math' has no attribute 'sind'` | Error | 3 | The math module has no function named `sind`, so the assistant invented it. The real form is `math.sin(math.radians(angle_deg))`. |
| 5 | The average of two ruler readings, 150 mm and 152 mm. Hand value: 151 mm. | 1 `a_mm = 150`; 2 `b_mm = 152`; 3 `average_mm = a_mm + b_mm / 2`; 4 `print(average_mm)` | `226.0` | Wrong answer | 3 | Division runs before addition. It needs parentheses: `(a_mm + b_mm) / 2`. |
| 6 | The torque for a 20 g mass at reaches of 50, 100, 150, and 200 mm. Expect four lines of output. | 1 `mass_kg = 0.020`; 2 `for reach_mm in range(50, 200, 50):`; 3 `torque_nm = mass_kg * 9.81 * reach_mm / 1000`; 4 `print(reach_mm, round(torque_nm, 4))` | Three lines, for 50, 100, and 150 | Wrong answer | 2 | The `range` stops before its stop value, so 200 is never reached. It needs `range(50, 201, 50)`. |
| 7 | The area in mm² of a square with a 10 mm side. Hand value: 100 mm². | 1 `side_mm = 10`; 2 `area_mm2 = side_mm ^ 2`; 3 `print(area_mm2)` | `8` | Wrong answer | 2 | The caret is not a power operator in Python. It needs `side_mm ** 2`. |
| 8 | A function for stress in Pa from force in N and area in m², then the stress for 5000 N on 3.14e-6 m² printed in GPa. Hand estimate: about 1.6 GPa. | 1 `def stress_pa(force_n, area_m2):`; 2 `"""Return stress in Pa from force in N and area in m^2."""`; 3 `return force_n / area_m2`; 4 (blank line); 5 `stress_gpa = stress_pa(5000, 3.14e-6) / 1e9`; 6 `print(round(stress_gpa, 2))` | `1.59` | Correct | none | The arguments are in the right order and units, and 1.59 GPa matches the estimate. |
| 9 | The torque of a 20 g mass at 150 mm from a joint. Hand estimate: about 0.03 N·m. | 1 `mass_kg = 0.020`; 2 `distance_mm = 150`; 3 `torque_nm = mass_kg * 9.81 * distance_m`; 4 `print(torque_nm)` | `NameError: name 'distance_m' is not defined` | Error | 3 | The program defines `distance_mm` but uses `distance_m`, a name that was never created. |

The answer key has 2 Correct, 5 Wrong answer, and 2 Error programs. Newer Python versions add a hint after some error messages; the sim shows only the first line of each message, exactly as in the table.

**Provenance:** The programs are written for this sim from the chapter's examples (torque, the two-link arm, ruler readings, stress). The outputs were produced by running each program in Python 3.11; the values 20 g, 150 mm, 5000 N, and 3.14e-6 m² are the chapter's illustrative values.

**Rules:** An item is fully correct when the verdict matches the table and, for Wrong answer and Error verdicts, the chosen faulty line matches the Faulty line column. For Correct programs, no line is asked for. A verdict of Wrong answer or Error with the wrong line number is not correct. The score counts first commitments only. There is no partial credit.

**Learner Activity:**

1. The learner reads the request, the hand estimate, and the numbered code for program 1.
2. The learner chooses a verdict. If the verdict is Wrong answer or Error, the learner also chooses the faulty line number.
3. The learner presses Commit. The sim then runs the program, shows the output from the table, and shows the Why sentence.
4. The learner moves to the next program. This repeats until all 9 are judged.
5. A summary shows the count fully correct out of 9, and for each missed program, the correct verdict, the faulty line, and the Why sentence.

**Feedback:** Nine programs, fixed order, one attempt each. Correct: "Correct: <verdict>. <Why>". Incorrect: "Not quite: this program is <verdict>, at line <n>. <Why>", with the line omitted for a Correct program. A running count "Fully correct: n of 9" is shown. The summary says "Mastery reached" when the count is 7 or more, and otherwise says "Re-read the programs you missed and try again"; trying again restarts with all 9 in a new order.

**Starting State:** Program 1 with its request, its hand estimate, its four numbered lines, the three verdict choices, and the question "Is this code correct, wrong, or an error?"

**Chapter Anchors:** The chapter's examples use the same torque (0.02943 N·m, with 29.430000000000003 for the millimeter mistake), the cosines of 30° (0.8660254037844387 and 0.15425144988758405), the 226.0 and 151.0 averages, the range stop rule, and the caret warning. The stress of 5000 N on 3.14e-6 m² is about 1.6 GPa in the chapter.
```

## Related Resources

- [Chapter 7: Python Fundamentals with Thonny](../../chapters/07-python-fundamentals/index.md)
