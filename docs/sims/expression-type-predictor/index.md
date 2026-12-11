---
title: "Expression Type Predictor"
description: "Predict the value and the data type Python gives for 12 expressions, choosing one of four results before the Python shell shows the answer and its type."
image: /sims/expression-type-predictor/expression-type-predictor.png
og:image: /sims/expression-type-predictor/expression-type-predictor.png
status: built
library: p5.js
bloom_level: Understand
---

# Expression Type Predictor

<iframe src="main.html" width="100%" height="492px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/expression-type-predictor/main.html" width="100%" height="492px" scrolling="no"></iframe>
```

## Description

Twelve Python expressions appear one at a time, as you would type them in the Python shell: `7 / 2`, `7 // 2`, `2 ^ 3`, `150 + 152 / 2`, `"150" * 2`, `0.1 + 0.2 == 0.3`, and others. For each one you choose among four results. Each result is a value and a type, such as `3.5, float` or `'150150', str`.

The wrong choices are not random. Each one is the result a common misconception predicts: that `/` gives a whole number when the answer is whole, that `^` means power, that multiplying text does arithmetic, that Python works strictly left to right, or that `0.1 + 0.2` is exactly 0.3. After you choose, the shell runs the expression and shows the value and the output of `type(...)`, exactly as Python 3 prints them, with a one-sentence reason.

Values are shown the way the Python shell shows them, so text (`str`) values appear in quotes and a `float` always has a decimal point. After the last expression, a read-only practice shell lets you run any of the 12 again.

## How to Use

1. Read the expression in the shell box and decide what Python gives: the value and its type.
2. Click one of the four result buttons below the drawing. You get one try per expression.
3. Read the shell output and the reason, then press **Next expression**.
4. After expression 12, the summary shows your count, the items you missed, and why. Mastery is 10 of 12.
5. Choose any expression in the list and press **Run** to see its value and type again. Press **Try again** to restart with the option order shuffled.

## Lesson Plan

**Learning objective** (Understand): The learner will infer the value and the data type that Python produces for each of 12 expressions, choosing the correct result for at least 10 of the 12 on the first attempt.

**Time:** about 10 minutes.

**Activity:** Before opening the sim, students write their predicted value and type for each of the 12 expressions on paper. They then work through the sim and mark which predictions changed. In pairs, they type the expressions they missed into Thonny's shell, add `type(...)` around each, and write the rule that explains the result, for example "`/` always gives a float".

**Check for understanding:**

- Why does `8 / 2` give `4.0` and not `4`? Which operator gives a whole number?
- An assistant writes `area_mm2 = side_mm ^ 2`. What does Python compute, and what should the line say?
- Why should a program never test whether two floats are exactly equal, as in `0.1 + 0.2 == 0.3`?

## References

- [Chapter 7: Data Type](../../chapters/07-python-fundamentals/index.md#data-type)
- [Chapter 7: Arithmetic Expression](../../chapters/07-python-fundamentals/index.md#arithmetic-expression)
