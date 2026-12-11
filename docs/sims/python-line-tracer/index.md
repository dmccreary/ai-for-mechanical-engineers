---
title: "Python Line Tracer"
description: "Run two short Python programs by hand, line by line, typing the value each assignment stores and the numbers each print statement shows before the sim runs the line."
image: /sims/python-line-tracer/python-line-tracer.png
og:image: /sims/python-line-tracer/python-line-tracer.png
status: built
library: p5.js
bloom_level: Apply
---

# Python Line Tracer

<iframe src="main.html" width="100%" height="622px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/python-line-tracer/main.html" width="100%" height="622px" scrolling="no"></iframe>
```

## Description

Two short Python programs run one line at a time. Program A is the chapter's torque example: a 0.020 kg mass at 0.150 m, with g = 9.81 m/s². Partway through, it doubles `distance_m` and computes a second torque. Program B adds up two illustrative ruler readings, 150 mm and 152 mm, and averages them with the update `total_mm = total_mm + reading_mm`.

The code panel marks the next line to run. The variable table starts empty. Before each line runs you type the value it will store, or the numbers it will print. Press **Check** and the sim runs the line: the variable table updates, the row that changed is highlighted with its old value, and any printed output appears under **Shell output**.

Two lines test the most common beginner models of variables. Line 5 of Program A changes `distance_m`, but `torque_nm`, which was computed earlier, keeps its old value; a variable is not a spreadsheet cell. Line 5 of Program B stores a new total under the same name, which shows that `=` stores a value instead of stating an equation. Every value shown was produced by running the programs in Python 3.

## How to Use

1. Read Program A. Line 1 is marked with ▶.
2. Type the value the marked line will store and press **Check** (or Enter). An entry within 1% of the correct value counts, and a correct value of 0 must be typed as 0. You get one try per line.
3. Read the feedback, watch the variable table, and press **Next line**.
4. At line 7 of Program A, type the two printed numbers in order, one per box.
5. Press **Start Program B** and trace its eight lines the same way.
6. The summary shows your count out of 15 and lists each missed line with its correct value. Mastery is 13 of 15. Press **Try again** to restart at Program A.

## Lesson Plan

**Learning objective** (Apply): The learner will execute two short Python programs by hand, line by line, typing the value each assignment stores and the numbers each print statement shows, with at least 13 of 15 entries within 1% of the correct value on the first attempt.

**Time:** about 10 minutes.

**Activity:** Students trace both programs alone and write each predicted value on paper before typing it. In pairs, they compare the lines they missed and explain, in one sentence each, why `torque_nm` printed 0.02943 and not 0.05886. Each pair then opens Thonny, types Program B, and steps through it with the Debug button while watching the Variables view, to confirm that the tool and the sim agree.

**Check for understanding:**

- After line 5 of Program A, `distance_m` holds 0.3. Why does `torque_nm` still hold 0.02943?
- A classmate says `total_mm = total_mm + reading_mm` can never be true. What does the line actually do?
- Does `print(average_mm)` change the value stored in `average_mm`? How does the sim show this?

## References

- [Chapter 7: Variable](../../chapters/07-python-fundamentals/index.md#variable)
- [Chapter 7: Print Statement](../../chapters/07-python-fundamentals/index.md#print-statement)
- [Chapter 7: Computer Program](../../chapters/07-python-fundamentals/index.md#computer-program)
