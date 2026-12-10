---
title: "Expression Type Predictor"
description: "The learner will infer the value and the data type that Python produces for each of 12 expressions, choosing the correct result for at least 10 of the 12 on the first attempt."
status: scaffold
library: p5.js
bloom_level: Understand
---

# Expression Type Predictor



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 7: Python Fundamentals with Thonny](../../chapters/07-python-fundamentals/index.md).

```text
Type: microsim
**sim-id:** expression-type-predictor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** infer<br/>
**Learning Objective:** The learner will infer the value and the data type that Python produces for each of 12 expressions, choosing the correct result for at least 10 of the 12 on the first attempt.

**Prerequisites:** data type, integer, floating-point number, string, boolean, the comparisons `>` and `==`, arithmetic expression, operator precedence (all defined in the sections "Data Type" and "Arithmetic Expression" above).

**Evidence of Mastery:** For each expression the learner chooses one of four listed results (each shows a value and a type) before the answer is revealed. A choice is correct when it matches the Correct result column. Mastery is 10 of 12 correct on the first attempt. Reading the explanation after answering is not evidence.

**Misconceptions:** (1) `/` gives a whole number when the result is whole. (2) `^` means power. (3) Multiplying text by a number does arithmetic. (4) Python applies operators strictly left to right, ignoring precedence. (5) `0.1 + 0.2` equals exactly `0.3`.

**Instructional Rationale:** Inferring the outcome of an expression requires the learner to apply the type and precedence rules to a case before seeing it, which is the Understand-level act of predicting the output. Each wrong option is the result of one named misconception, so the feedback can name the wrong rule.

**Content:**

The 12 expressions, in this fixed order. Each shows four options; the correct one is in the table, and the three wrong options for each item are listed after the table.

| # | Expression | Correct result | Why (shown as feedback) |
|---|---|---|---|
| 1 | `7 / 2` | `3.5`, float | The `/` operator always gives a float. |
| 2 | `7 // 2` | `3`, int | The `//` operator drops the fraction and keeps a whole number. |
| 3 | `7 % 2` | `1`, int | The `%` operator gives the remainder, and 7 = 3 × 2 + 1. |
| 4 | `2 ** 3` | `8`, int | The `**` operator raises to a power. |
| 5 | `2 ^ 3` | `1`, int | The `^` operator is not a power. It is a bit-level operation. |
| 6 | `150 + 152 / 2` | `226.0`, float | Division runs before addition: 152 / 2 = 76.0, and 150 + 76.0 = 226.0. |
| 7 | `(150 + 152) / 2` | `151.0`, float | Parentheses run first: 302 / 2 = 151.0. |
| 8 | `"150" * 2` | `'150150'`, str | Multiplying text by a whole number repeats it. |
| 9 | `float("150")` | `150.0`, float | `float(...)` converts text to a floating-point number. |
| 10 | `5 > 3` | `True`, bool | A comparison gives a boolean. |
| 11 | `8 / 2` | `4.0`, float | Even when the result is whole, `/` gives a float. |
| 12 | `0.1 + 0.2 == 0.3` | `False`, bool | Floats cannot store 0.1 and 0.2 exactly, so the sum is 0.30000000000000004, not 0.3. |

Wrong options for each item (value, type), in the same order as the table:

| # | Wrong option A | Wrong option B | Wrong option C |
|---|---|---|---|
| 1 | `3`, int | `3.5`, str | `4.0`, float |
| 2 | `3.5`, float | `4`, int | `3`, float |
| 3 | `0`, int | `3`, int | `1.0`, float |
| 4 | `6`, int | `9`, int | `8.0`, float |
| 5 | `8`, int | `9`, int | `1.5`, float |
| 6 | `151.0`, float | `226`, int | `76.0`, float |
| 7 | `226.0`, float | `151`, int | `76.0`, float |
| 8 | `300`, int | `'300'`, str | `'1502'`, str |
| 9 | `150`, int | `'150.0'`, str | `300.0`, float |
| 10 | `1`, int | `'True'`, str | `False`, bool |
| 11 | `4`, int | `4.0`, str | `2.0`, float |
| 12 | `True`, bool | `0.30000000000000004`, float | `0.3`, float |

The four options for each item are shown in an order the sim shuffles when it starts. The shuffled order is fixed for that run.

**Provenance:** Every correct result was produced by running the expression in Python 3.11. The wrong options are written for the sim to match the misconceptions listed above.

**Rules:** Each item has exactly one correct option, matching the Correct result column in both value and type. The sim does not evaluate anything at run time; it uses the table. Scoring counts first choices only.

**Learner Activity:**

1. The learner reads expression 1 and chooses one of the four options.
2. The sim reveals whether the choice is correct, shows the correct option, and shows the Why sentence.
3. The learner moves to the next expression. This repeats until all 12 are answered.
4. A summary shows the count correct, the item numbers missed, and the Why sentence for each. The learner can then run any of the 12 expressions in a read-only practice panel that shows the value and `type(...)` output exactly as in the Correct result column.

**Feedback:** Twelve items, fixed order, one attempt each. Correct: "Correct: <result>. <Why>". Incorrect: "Not quite: Python gives <correct result>. <Why>". A running count "Correct: n of 12" is shown. The summary says "Mastery reached" when the count is 10 or more, and otherwise says "Review the items you missed and try again"; trying again restarts with all 12 items and a new shuffle of option order.

**Starting State:** Expression 1 (`7 / 2`) with four options, and the question "What value and type does Python give?"

**Chapter Anchors:** The chapter states that `/` always gives a float, that `//` drops the fraction, that `0.1 + 0.2` gives `0.30000000000000004`, that `10 ^ 2` gives `8`, that `150 + 152 / 2` gives `226.0`, and that `(150 + 152) / 2` gives `151.0`.
```

## Related Resources

- [Chapter 7: Python Fundamentals with Thonny](../../chapters/07-python-fundamentals/index.md)
