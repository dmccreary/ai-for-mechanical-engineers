---
title: "AI Snippet Inspector"
description: "Judge whether each of nine short assistant-written Python programs is correct, gives a wrong answer, or stops with an error, and find the faulty line, before seeing the output."
image: /sims/ai-snippet-inspector/ai-snippet-inspector.png
og:image: /sims/ai-snippet-inspector/ai-snippet-inspector.png
status: built
library: p5.js
bloom_level: Evaluate
---

# AI Snippet Inspector

<iframe src="main.html" width="100%" height="602px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/ai-snippet-inspector/main.html" width="100%" height="602px" scrolling="no"></iframe>
```

## Description

Nine short Python programs, each written in answer to a request to an AI assistant, appear one at a time. Each shows the request, a hand estimate or hand value, and the numbered code. The output stays hidden until you commit a verdict: **Correct**, **Wrong answer** (it runs but gives the wrong result), or **Error** (Python stops). For a faulty program you also pick the faulty line.

The programs come from the chapter's examples: the marker's torque, the two-link arm, two ruler readings, and the pin stress. Two are correct, five run and give a wrong answer, and two stop with an error. The faults are the ones the chapter warns about: a length in millimeters where a formula needs meters, `math.cos` given degrees, a function name the assistant invented, missing parentheses, a `range` that stops one short, and `^` used as a power.

After you commit, the sim shows what the program printed, with the faulty line highlighted, and the reason. Every output is what the program prints in Python 3.11. For the two errors the sim shows the last line of Python's traceback, which in Python 3.10 and later ends with a "Did you mean" hint.

## How to Use

1. Read the request and the hand estimate, then read the code line by line. For each variable, ask what unit it holds; for each function, ask whether it exists and what unit it takes.
2. Click **Correct**, **Wrong answer**, or **Error**. For Wrong answer or Error, choose the faulty line from the list.
3. Press **Commit**. You get one try per program. Read the output and the reason, then press **Next program**.
4. The summary shows how many you judged fully correct, the verdict and the line both right, out of 9, and explains each one you missed. Mastery is 7 of 9. Press **Try again** to judge all nine again in a new order.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge whether each of 9 short assistant-written Python programs is correct, gives a wrong answer, or stops with an error, and will identify the faulty line in each faulty program, with at least 7 of 9 fully correct on the first attempt.

**Time:** about 15 minutes.

**Activity:** Students judge all nine programs alone. In pairs, they pick the two programs they found hardest, type each into Thonny, run it, and fix the faulty line, then confirm that the fixed program matches the hand estimate. Each pair writes one review question they would now ask about any assistant-written code, for example "Is every length in the unit the formula needs?"

**Check for understanding:**

- Program 3 runs without an error. Why is it still wrong, and which check catches it?
- How can you tell from the output alone that the `range` in program 6 stops one value short?
- Why does a program that stops with an error do less harm than one that runs and gives a wrong answer?

## References

- [Chapter 7: Reading Code an Assistant Wrote](../../chapters/07-python-fundamentals/index.md#reading-code-an-assistant-wrote)
- [Chapter 7: Module Import](../../chapters/07-python-fundamentals/index.md#module-import)
- [Chapter 7: For Loop](../../chapters/07-python-fundamentals/index.md#for-loop)
- [Chapter 7: Arithmetic Expression](../../chapters/07-python-fundamentals/index.md#arithmetic-expression)
