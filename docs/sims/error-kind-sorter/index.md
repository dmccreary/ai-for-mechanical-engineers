---
title: "Error Kind Sorter"
description: "Classify each of nine short Python programs as a syntax error, a runtime error, or a logic error, from the program, what Python printed, and what the programmer expected."
image: /sims/error-kind-sorter/error-kind-sorter.png
og:image: /sims/error-kind-sorter/error-kind-sorter.png
status: built
library: p5.js
bloom_level: Understand
---

# Error Kind Sorter

<iframe src="main.html" width="100%" height="502px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/error-kind-sorter/main.html" width="100%" height="502px" scrolling="no"></iframe>
```

## Description

Nine short Python programs appear one at a time. Each shows the numbered program, exactly what Python 3.11 printed when it ran, and what the programmer expected. You sort each one into one of the chapter's three kinds of error:

- **Syntax**: Python refuses to start. It prints the line and points at the problem, with no "Traceback" line.
- **Runtime**: Python starts, then stops at a line it cannot carry out and prints a traceback ending with the exception name.
- **Logic**: Python runs to the end without a message, and the result is not what the programmer expected.

The key has three of each kind, in a fixed order. Three programs print a plausible number with no message at all, so the question to ask every time is: did Python print a message, and did the program print the right number? The programs reuse the chapter's examples: the marker torque, the two-link arm, a reach read from text, and the pin area from the Logic Error section, which prints 1.26e-05 m² where Chapter 1's area for a 2 mm pin is 3.14e-06 m². The speed program uses illustrative values of 400 mm and 0.2 s.

Every output is what Python 3.11 printed, with the folder removed from the file path. Other Python versions word some messages differently; the kind of error does not change.

## How to Use

1. Read the program, what Python printed, and what the programmer expected.
2. Click **Syntax**, **Runtime**, or **Logic**, then press **Commit**. You get one try per item.
3. Read whether you were right and why, then press **Next item**.
4. After item 9, the summary shows your count out of 9 and explains each item you missed. Mastery is 7 of 9. Press **Try again** to start again at item 1.

## Lesson Plan

**Learning objective** (Understand): The learner will classify each of 9 short Python programs as a syntax error, a runtime error, or a logic error, given the program and what it printed, with at least 7 of 9 correct on the first attempt.

**Time:** about 10 minutes.

**Activity:** Students sort all nine items alone. In pairs, they then take one program of each kind, type it into Thonny, and fix it. For the logic errors, each pair writes down the hand-worked value that would have caught the mistake before running the program, such as 3.14e-06 m² for the area of a 2 mm pin.

**Check for understanding:**

- Item 2 stops on line 2 with a message. Why is it a runtime error and not a syntax error?
- Items 3, 6, and 9 print no message. What did you compare to decide that each one is still an error?
- Python checks the grammar of item 6 and runs it without complaint. Why can it never notice that millimeters were divided by seconds?

## References

- [Chapter 8: The Three Kinds of Errors](../../chapters/08-errors-ai-code-debugging/index.md#the-three-kinds-of-errors)
- [Chapter 8: Syntax Error](../../chapters/08-errors-ai-code-debugging/index.md#syntax-error)
- [Chapter 8: Runtime Error](../../chapters/08-errors-ai-code-debugging/index.md#runtime-error)
- [Chapter 8: Logic Error](../../chapters/08-errors-ai-code-debugging/index.md#logic-error)
