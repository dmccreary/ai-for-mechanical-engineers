---
title: "Python Fundamentals with Thonny"
description: "Read, run, predict, and check short Python 3 programs in Thonny: variables with units in their names, data types, expressions, decisions, loops, lists, functions, and the math module, applied to a joint torque and a robot hand position."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 16:46:57"
version: 1.11
---

# Python Fundamentals with Thonny

## Summary

This chapter teaches Python from scratch for students with no programming background. It covers the Thonny editor, variables, data types, expressions, decisions, loops, lists, functions, modules, and comments. After it, students can read and run short programs and save their versions.

## Concepts Covered

This chapter covers the following 15 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Computer Program | 444 |
| Python Language | 270 |
| Thonny Editor | 21 |
| Variable | 140 |
| Version Saving | 1 |
| Data Type | 40 |
| Arithmetic Expression | 93 |
| Print Statement | 5 |
| Conditional Statement | 15 |
| For Loop | 24 |
| Function | 90 |
| While Loop | 2 |
| List | 19 |
| Module Import | 83 |
| Comment and Docstring | 1 |

## Prerequisites

This chapter assumes only the prerequisites listed in the [course description](../../course-description.md).


---

!!! mascot-welcome "Let the Computer Do the Arithmetic"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    By the end of this chapter you will write a few lines of Python that compute a joint torque and the position of a robot hand, and you will know how to tell whether code from an assistant is right. A program never gets tired or sloppy with unit conversions, but it also never notices when you feed it the wrong ones. Trust, then measure!

[Chapter 5](../05-verifying-ai-output/index.md) taught you to treat an AI answer as a claim to test. For a calculation, one of the best tests is a short program. A program does the arithmetic the same way every time, shows each step, and lets you change one number and run it again. [Chapter 2](../02-how-ai-assistants-work/index.md) warned that assistants make arithmetic mistakes, so the safest use is often to have the assistant write the program and then run the program yourself.

That plan only works if you can read the code. You do not need to become a programmer in one chapter, and an assistant can type faster than you can. What it cannot do is know what you meant. So this chapter aims at four skills: **reading** a short program, **predicting** what it prints, **running** it in an editor, and **checking** it against a hand estimate. It also keeps units visible in every line, because Python will not do that for you.

We do not teach Python from scratch here. The companion book [*Learning Python*](https://dmccreary.github.io/learning-python/) covers each topic with interactive examples, and every section below links to its matching part. Its examples start gently, so use it for the mechanics, and expect this course to ask more of your checking. In each section you will get a short recap, then the part that is ours: units, prediction, and verification. Every program in this chapter was run before it was printed, and the outputs shown are the real ones.

## Programs, Python, and Thonny

### Computer Program

A **computer program** is an ordered list of instructions that a computer carries out exactly as written, one at a time, from the top down. The computer does not guess your intent. If you write the steps in the wrong order, or leave one out, it does the wrong thing quickly and without complaint.

Three properties make programs useful to engineers:

- **Exact.** Each instruction means one thing. "Multiply by 9.81" has no second reading.
- **Ordered.** Step 4 can use what step 3 produced, but not the other way around.
- **Repeatable.** The same program with the same inputs gives the same output every time. An AI chat assistant does not promise that, because its answers are partly random (Chapter 2). A program you can read and rerun is therefore a better witness than a chat reply.

Almost every program ends by showing its result. In Python the instruction that does this is the **print statement**, written `print(...)`, which sends a value to the screen. We return to it below.

The best way to see what a program is, is to run one by hand before any computer is involved. The steps below compute the torque of the marker from [Chapter 1](../01-engineering-units-estimation/index.md) (20 g at 150 mm) in plain English, with a column showing what the machine remembers after each step.

**Worked example.** Execute the program on paper and say what it shows.

| Step | Instruction | Remembered afterward |
|---|---|---|
| 1 | Store 0.020 under the label "mass in kilograms" | mass in kg = 0.020 |
| 2 | Store 0.150 under the label "distance in meters" | distance in m = 0.150 |
| 3 | Multiply the mass by 9.81 and store it as "weight in newtons" | weight in N = 0.1962 |
| 4 | Multiply the weight by the distance and store it as "torque in newton-meters" | torque in N·m = 0.02943 |
| 5 | Show the torque on the screen | the screen shows 0.02943 |

Step 3 gives \( 0.020 \times 9.81 = 0.1962 \) N, and step 4 gives \( 0.1962 \times 0.150 = 0.02943 \) N·m. That matches the 0.029 N·m you got in Chapter 1. Notice that nothing here needed a computer: the computer only does the same steps faster and without slips. Notice too that swapping steps 3 and 4 would break the program, because step 4 needs the weight that step 3 stores.

Reading a program means doing what you just did: stepping through it and tracking what is stored. The tracing exercise after the Variable section below turns this into practice.

### Python Language

The **Python language** is a programming language: a set of rules for writing instructions, plus a program called the *interpreter* that reads those instructions and carries them out. This book uses Python 3, the current major version. You will meet old code, and some AI answers, written for Python 2, which is obsolete. The clearest sign is a `print` with no parentheses, which Python 3 rejects.

Python suits engineers for four reasons. It reads close to plain English, so a short program is easy to check by eye. It has a large collection of ready-made tools for math, data, and plotting. It runs on a laptop and, in a close relative called MicroPython, on the Raspberry Pi Pico boards you will use from Chapter 10. And assistants write a great deal of it, so you will review Python often.

Python has a few strict rules that trip beginners, and each one is worth knowing before you read your first listing:

- **Lines run in order**, top to bottom, unless the code tells them to do otherwise.
- **Capital letters matter.** `mass_kg` and `Mass_kg` are two different names.
- **Spaces at the start of a line matter.** Python uses indentation, usually four spaces, to show which lines belong together.
- **Punctuation matters.** A missing quote, bracket, or colon stops the program.

The same language runs in two places in this course, and the table shows how they differ.

| | Python 3 on your laptop | MicroPython on a Pico |
|---|---|---|
| Where the program runs | Your computer | The microcontroller board |
| Thonny setting that selects it | Local Python 3 | MicroPython (Raspberry Pi Pico) |
| What you do with it | Calculate, check, plot | Read sensors, move servos |
| Hardware tools | None | A built-in module for pins and timers, covered in Chapter 10 |
| Chapters | 7 to 9 | 10 onward |

The core of the language is the same in both, so the habits in this chapter carry over to the board. The board's version is smaller, and Chapter 10 checks what differs. For now, everything runs on your laptop.

**Worked example.** Which of these three one-line programs will Python 3 accept? Predict first, then read what Python says.

```python
print("Torque check")
```

```python
Print("Torque check")
```

```python
print "Torque check"
```

The first runs and shows `Torque check`. The second fails with `NameError: name 'Print' is not defined`, because capital letters matter and `Print` is not the instruction. The third fails with `SyntaxError: Missing parentheses in call to 'print'`, because Python 3 requires parentheses. Newer Python versions may add a hint such as "Did you mean 'print'?" after these messages. The third is the Python 2 style, so if an assistant hands you code in that style, it learned from old examples and you should ask for Python 3. Reading error messages like these is the subject of [Chapter 8](../08-errors-ai-code-debugging/index.md).

*Learning Python* describes the ways to run Python in [Running Python](https://dmccreary.github.io/learning-python/running-python/) and compares editors in its [development tools chapter](https://dmccreary.github.io/learning-python/chapters/28-python-dev-tools/#thonny-best-for-beginners).

### Thonny Editor

The **Thonny editor** is a free program for writing and running Python, designed for beginners. It combines a place to type your program, a button to run it, and a window that shows the results. The standard installers include their own Python 3, so there is usually nothing else to install. The companion book walks through [setting up Thonny](https://dmccreary.github.io/learning-micropython/chapters/03-micropython-environment/#setting-up-thonny-ide), including how to switch it to the Pico later.

The window has four parts you will use constantly:

- The **editor** (the large upper area) holds your program as a text file.
- The **Shell** (the lower area) shows what your program prints, and also lets you type one line and see its result immediately.
- The **Variables view** lists every name your program has created and its current value. If it is hidden, turn it on in the View menu.
- The **toolbar** has a green Run button, a red Stop button, and Debug buttons that run the program one line at a time.

Thonny's selected interpreter, shown in the bottom right corner of recent versions, tells you whether your code will run on the laptop or the Pico. Before you run anything in this chapter, check that it says Local Python 3. A program that uses Pico-only tools fails on the laptop for that reason alone.

**Worked example.** Run your first program and watch it work.

1. Open Thonny. In the editor, type the two lines below exactly. Straight quote marks matter, so type them rather than pasting from a document that may curl them.
2. Save the file as `arm_torque_v1.py`. We explain the name below.
3. Press the green Run button, or the F5 key.
4. Read the Shell.

```python
print("Hello, arm")
print(0.020 * 9.81 * 0.150)
```

Output:

```text
Hello, arm
0.02943
```

The first line shows text, and the second does the arithmetic from the step table above and shows the result. If the Shell shows an error instead, compare your two lines with the listing, character by character; the usual cause is a missing quote or bracket. Now press the Debug button and the Step over button repeatedly. Thonny highlights each line before it runs. That is the same line-by-line tracing you did on paper, done for you.

### Print Statement

A **print statement** displays values in the Shell. You place the things to show inside parentheses, separated by commas, and Python puts one space between them and ends the line. Text goes in quotation marks, and numbers do not.

Print is your main window into a running program. When the program does something you did not expect, the quickest first step is to print the values it is using (Chapter 8 develops this into a full method). Print is also where you attach units, because a bare number such as `0.02943` hides what it measures. The first line below shows the units labeled with plain text. The second uses an *f-string*, a string that starts with `f` and fills in a value wherever it finds braces. The text after the colon inside the braces says how many decimals to show, so `.4f` means four decimal places.

```python
mass_kg = 0.020
distance_m = 0.150
torque_nm = mass_kg * 9.81 * distance_m
print("Torque:", torque_nm, "N*m")
print(f"Torque: {torque_nm:.4f} N*m")
```

Output:

```text
Torque: 0.02943 N*m
Torque: 0.0294 N*m
```

The two forms differ only in how the number is formatted. Use the second when you want the same number of significant figures that you would report in a lab. Rounding for display never changes the stored value, so later calculations still use the full number. The lines that begin with `mass_kg =` store values; the next section explains them.

*Learning Python* introduces print in [your first Python line](https://dmccreary.github.io/learning-python/chapters/01-welcome-to-python/#your-first-python-line-print).

### Version Saving

**Version saving** is the habit of keeping a separate, named copy of your program at each stage that works, so that you can return to an earlier stage when a change breaks something. In Thonny, use File, then Save as, and put a version number in the name: `arm_torque_v1.py`, `arm_torque_v2.py`, and so on. If Thonny asks where to save and the Pico is connected, choose this computer.

The habit matters most when an assistant edits your code, because a suggested change can quietly break a part that worked. Save your working file first, paste the assistant's version into a new file, and keep the one that passes your check.

| File | What happened | Output of the check |
|---|---|---|
| `arm_torque_v1.py` | My own version | 0.02943 |
| `arm_torque_v2.py` | Assistant's suggestion pasted in | 29.43, so rejected |
| `arm_torque_v3.py` | v1 with a unit-conversion function added | 0.02943, so kept |

Tools such as Git automate this and are worth learning later. A numbered file name is enough for this course.

## Variables, Data Types, and Expressions

### Variable

A **variable** is a name attached to a stored value. You create one with an **assignment**, written `name = value`. In `mass_kg = 0.020`, Python stores the number 0.020 and attaches the name `mass_kg` to it. Later lines can use the name, and Python looks up the value.

!!! mascot-thinking "The Equals Sign Is an Instruction"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    In algebra, `x = x + 1` is impossible. In Python it means "take the current value, add 1, and store the result back under the same name." Read every `=` as an arrow pointing left: the right side is worked out first, then stored under the name on the left.

A name can be reused as the program runs, and its value is replaced each time. A variable also does not update itself. If you store `torque_nm` and later change `distance_m`, the stored torque stays at its old value until you recalculate it. That is the main difference from a spreadsheet cell.

Variable names follow a few rules. They may use letters, digits, and underscores, they cannot begin with a digit, and they are case-sensitive. The common style is lowercase words joined by underscores, called snake case. *Learning Python* covers the rules in [naming your variables](https://dmccreary.github.io/learning-python/chapters/03-variables-and-numbers/#naming-your-variables) and has a [Variable Memory Model](https://dmccreary.github.io/learning-python/sims/variable-memory-model/) that shows names pointing to values.

**Put the unit in the name.** Python stores the number and nothing else, so it cannot tell millimeters from meters. The only record of a unit is what you write, and a name is the best place. The suffix convention below is used in every program in this book.

| Quantity | Name | Unit suffix |
|---|---|---|
| Mass of the marker | `mass_kg` | `_kg` kilograms |
| Reach from the shoulder | `reach_mm` or `reach_m` | `_mm` millimeters, `_m` meters |
| Joint angle for a servo | `shoulder_deg` | `_deg` degrees |
| Joint angle for trigonometry | `shoulder_rad` | `_rad` radians |
| Torque | `torque_nm` | `_nm` newton-meters |
| Time between readings | `interval_s` | `_s` seconds |

The next program shows why this earns its extra characters. It computes the torque twice. Predict the output before you read it: the second calculation uses the same mass and the same reach, only expressed in millimeters.

**Worked example.** What does each line store, and which answer is wrong?

```python
mass_kg = 0.020
distance_m = 0.150
torque_nm = mass_kg * 9.81 * distance_m
print(torque_nm)

reach_mm = 150
bad_torque = mass_kg * 9.81 * reach_mm
print(bad_torque)
```

Output:

```text
0.02943
29.430000000000003
```

The first answer is right. The second multiplies by 150 where the formula needs 0.150, so it is 1000 times too large, and it is exactly the 29.4 N·m wrong answer from Chapter 2's opening. Python raised no error, because 150 is a perfectly good number. A reader who sees `mass_kg * 9.81 * reach_mm` spots the mismatch, since a quantity named in millimeters is entering a formula that needs meters. The suffix turns a silent error into a visible one. The long trailing digits in the second answer are a side effect of how computers store decimals, explained under Data Type.

The name also tells you what to ask when you review code: does every quantity entering this formula have the unit the formula needs?

#### Diagram: Python Line Tracer

<iframe src="../../sims/python-line-tracer/main.html" width="100%" height="622px" scrolling="no"></iframe>

[Run Python Line Tracer Fullscreen](../../sims/python-line-tracer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Python Line Tracer</summary>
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
</details>

### Data Type

A **data type** is the kind of value a variable holds, which decides what you can do with it. Python has many types. Four matter in this chapter, and a fifth, the list, comes shortly.

| Type | Python name | Holds | Example value |
|---|---|---|---|
| Integer | `int` | Whole numbers | `150` |
| Floating-point number | `float` | Numbers with a decimal point | `0.150` |
| String | `str` | Text, inside quotation marks | `"150"` |
| Boolean | `bool` | True or False | `5 > 3` |

A boolean is the answer to a yes-or-no question. A comparison such as `5 > 3` (is 5 greater than 3?) gives `True`, and `5 == 3` (is 5 equal to 3?) gives `False`. The comparison for "equal to" uses two equal signs, because a single one stores a value; the Conditional Statement section below uses these comparisons to make decisions.

The type is set by how you write the value. `150` is an integer, `150.0` is a float, and `"150"` is a string, which is text that happens to be made of digit characters. They print alike but behave differently. You can ask Python for the type of any value with `type(...)`.

Which type you have changes the answer to the same-looking operation. Predict the output of the next program before reading it.

**Worked example.** A student reads the reach of the arm from a typed message and gets it as text. What goes wrong, and how is it fixed?

```python
print(type(150), type(150.0), type("150"), type(5 > 3))
print("150" * 2)
print(150 * 2)

reach_text = "150"
reach_mm = float(reach_text)
print(reach_mm, type(reach_mm))
print(7 / 2, 7 // 2)
print(0.1 + 0.2)
```

Output:

```text
<class 'int'> <class 'float'> <class 'str'> <class 'bool'>
150150
300
150.0 <class 'float'>
3.5 3
0.30000000000000004
```

Line 2 repeats the text twice, giving `150150`, because multiplying text means repetition. Line 3 does arithmetic and gives 300. Any value that arrives as text, such as something typed by a user or read from a file, must be converted before you calculate with it. The built-in `float(...)` turns `"150"` into the number `150.0`, and `int(...)` makes a whole number. A calculation that mixes text and numbers, such as `"150" + 5`, stops with a `TypeError`.

Two number-type surprises matter for engineering. First, dividing with `/` always gives a float, even when the result is whole: `8 / 2` is `4.0`. The related operator `//` drops the fraction, as `7 // 2` giving `3` shows. Second, floats are stored in binary and cannot hold every decimal exactly, so `0.1 + 0.2` gives `0.30000000000000004`. That is not a bug in your program. It is a rounding at the sixteenth digit, far below any measurement you will make. The consequence is that you should never test whether two floats are exactly equal. Compare them within a tolerance, or round before showing them. This is the same reasoning as the significant figures of Chapter 1: the trailing digits mean nothing.

The type also marks a hazard when an assistant writes code that reads input. Any value from the keyboard arrives as a string, so ask yourself: where is this converted to a number? *Learning Python* explains [integers](https://dmccreary.github.io/learning-python/chapters/03-variables-and-numbers/#integers-whole-numbers), [floats](https://dmccreary.github.io/learning-python/chapters/03-variables-and-numbers/#floats-decimal-numbers), and [what type tells you](https://dmccreary.github.io/learning-python/chapters/03-variables-and-numbers/#what-type-tells-you).

### Arithmetic Expression

An **arithmetic expression** is a combination of numbers, variables, and operators that Python works out to a single value. You have been writing them all chapter. The operators in the table are the ones you need. All the results below were produced by Python.

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+` | Add | `150 + 2` | `152` |
| `-` | Subtract | `150 - 2` | `148` |
| `*` | Multiply | `0.020 * 9.81` | `0.1962` |
| `/` | Divide, always gives a float | `10 / 4` | `2.5` |
| `//` | Divide and drop the fraction | `10 // 4` | `2` |
| `%` | Remainder after dividing | `10 % 4` | `2` |
| `**` | Power | `0.15 ** 2` | `0.0225` |

The order in which Python works out an expression is the same as in algebra: parentheses first, then powers, then multiplication and division, then addition and subtraction. Operators of equal rank run left to right. Python never guesses what you meant, so when the order is not what you intended, you get a clean answer to the wrong question. Add parentheses whenever there is any doubt.

Very large and very small numbers use scientific notation, written with `e`. The value `1.5e-3` means 0.0015, and `3.14e-6` means 0.00000314. This is the same notation from Chapter 1, and you saw it in the pin-stress example there.

!!! mascot-warning "The Caret Is Not a Power"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Spreadsheets and some calculators use `^` for powers, so assistants and students both type `side_mm ^ 2`. In Python that symbol means a bit-level operation, and with whole numbers it silently returns the wrong value, `10 ^ 2` giving `8`. Always write `**` for powers, and be suspicious of any `^` in code.

**Worked example.** A student takes two ruler readings of the marker's reach, 150 mm and 152 mm, and wants the average. An assistant suggests two ways to write it. Which one is right?

```python
a_mm = 150
b_mm = 152
print(a_mm + b_mm / 2)
print((a_mm + b_mm) / 2)
```

Output:

```text
226.0
151.0
```

Check each against a hand estimate. The average of 150 and 152 must lie between them, so the answer 226.0 cannot be right. The cause is precedence: division runs before addition, so the first line computes 150 + (152 / 2) = 150 + 76 = 226. Parentheses force the addition first, giving 302 / 2 = 151. A between-the-values test like this takes five seconds and catches a whole family of bracket mistakes. It is the magnitude check from Chapter 5, applied to code.

The next MicroSim lets you practice predicting both the value and the type of Python expressions.

#### Diagram: Expression Type Predictor

<iframe src="../../sims/expression-type-predictor/main.html" width="100%" height="492px" scrolling="no"></iframe>

[Run Expression Type Predictor Fullscreen](../../sims/expression-type-predictor/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Expression Type Predictor</summary>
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
</details>

## Decisions, Lists, and Loops

### Conditional Statement

A **conditional statement** runs some lines only when a condition is true. In Python it is written with `if`, an optional `elif` (short for "else if"), and an optional `else`. A condition is an expression that gives True or False. You build it from the comparison operators `>`, `<`, `>=`, `<=`, `==` (equal to), and `!=` (not equal to). The line that starts the decision ends with a colon, and the lines that belong under it are indented by four spaces.

The pattern is what engineers call a limit check. Before an arm moves, a program checks that the target angle is inside the allowed range. The program below only prints a message and does not move anything, but the same structure stands behind real safeguards.

**Worked example.** A servo joint must stay between 0 and 150 degrees. Predict what the program prints for a requested angle of 170.

```python
angle_deg = 170
limit_deg = 150

if angle_deg > limit_deg:
    print("Too large:", angle_deg, "deg is above the", limit_deg, "deg limit")
elif angle_deg < 0:
    print("Too small: negative angle")
else:
    print("OK:", angle_deg, "deg")
```

Output:

```text
Too large: 170 deg is above the 150 deg limit
```

Python tests the conditions in order and runs only the lines under the first one that is true. Since 170 is above 150, it prints the first message and skips the rest. Now try the boundaries. With 150, the first test (`150 > 150`) is false, the second is false, and the `else` runs, so 150 is accepted. With -10, the second test is true. This is a decision about the boundary: is exactly 150 allowed? The code's choice of `>` instead of `>=` answers yes, and you should always confirm that this matches the requirement. Checking the edges of a condition is the best test of one.

*Learning Python* explains the [if and else block](https://dmccreary.github.io/learning-python/chapters/09-decisions-if-else/#the-ifelse-block) and the [comparison operators](https://dmccreary.github.io/learning-python/chapters/09-decisions-if-else/#comparison-operators), and its [Code Stepper](https://dmccreary.github.io/learning-python/sims/code-stepper/) steps through a program one line at a time.

### List

A **list** is an ordered collection of values stored under one name, written with square brackets and commas. Lists suit engineering data: a set of repeated measurements, the angles of several joints, or a series of readings over time. Each item has a position number called an *index*, and the first item is at index 0, not 1. The last item of a four-item list is at index 3.

Useful list tools include `len(...)` for the number of items, `sum(...)`, `min(...)`, and `max(...)`, which work on a list of numbers, and `.append(...)`, which adds an item at the end. Asking for an index that does not exist stops the program with an `IndexError`.

**Worked example.** Four ruler readings of the marker's reach, in millimeters, give the list below. Find the average, add a fifth reading, and find the spread.

```python
readings_mm = [150, 152, 149, 151]
print(readings_mm[0], readings_mm[3], len(readings_mm))
print(sum(readings_mm) / len(readings_mm))

readings_mm.append(150)
print(readings_mm)
print(sum(readings_mm) / len(readings_mm))
print(max(readings_mm) - min(readings_mm))
```

Output:

```text
150 151 4
150.5
[150, 152, 149, 151, 150]
150.4
3
```

The first line shows that index 0 holds 150 and index 3 holds 151, in a list of length 4. The average of the first four is 602 / 4 = 150.5. After the new reading is added, the total is 752 and the average is 752 / 5 = 150.4. The spread, the largest minus the smallest, is 152 - 149 = 3 mm. [Chapter 13](../13-measurement-uncertainty/index.md) develops what such a spread means for uncertainty. Here the point is to read the program, predict each line, and notice that the name carries the unit: every value in `readings_mm` is in millimeters.

The off-by-one habit of counting from 0 causes many beginner errors, and `readings_mm[4]` in the original four-item list would stop with `IndexError: list index out of range`. The companion book's [list indexing](https://dmccreary.github.io/learning-python/chapters/15-lists-basics/#list-indexing) section and its [List Index Explorer](https://dmccreary.github.io/learning-python/sims/list-index-explorer/) are a good place to practice.

### For Loop

A **for loop** repeats a block of lines once for each item in a collection, giving the loop variable the next item each time around. It is the tool for "do this for every value", such as computing the torque at each of several reaches. The line that starts the loop ends with a colon, and the repeated lines are indented.

The collection is often a list, or a `range`. The call `range(50, 201, 50)` produces 50, 100, 150, 200. It starts at the first number, stops *before* the second number, and steps by the third. That is why the stop value is 201 and not 200. Forgetting this is the most common loop mistake, and `range(50, 200, 50)` would give only 50, 100, and 150.

**Worked example.** Compute the marker's torque at reaches from 50 mm to 200 mm.

```python
mass_kg = 0.020
g_m_per_s2 = 9.81

for distance_mm in range(50, 201, 50):
    distance_m = distance_mm / 1000
    torque_nm = mass_kg * g_m_per_s2 * distance_m
    print(distance_mm, "mm ->", round(torque_nm, 4), "N*m")
```

Output:

```text
50 mm -> 0.0098 N*m
100 mm -> 0.0196 N*m
150 mm -> 0.0294 N*m
200 mm -> 0.0392 N*m
```

The loop runs four times, with `distance_mm` taking each value in turn, and the three indented lines run each time. Notice the unit conversion on the first indented line: the loop variable is in millimeters, and the formula needs meters, so the program divides by 1000 before using it. The built-in `round(torque_nm, 4)` keeps four decimal places. Check the pattern against physics. The torque should be proportional to the reach, so doubling 50 mm to 100 mm should double 0.0098 to 0.0196, and it does. A table that violates that proportion would send you looking for a bug.

*Learning Python* explains [the for loop](https://dmccreary.github.io/learning-python/chapters/07-for-loops-and-shapes/#the-for-loop) and [understanding range](https://dmccreary.github.io/learning-python/chapters/07-for-loops-and-shapes/#understanding-range).

### While Loop

A **while loop** repeats a block of lines for as long as a condition stays true, checking the condition before each pass. Use it when you do not know in advance how many repeats you need, such as waiting for a reading to reach a target. The loop must change something that the condition depends on, or it never stops.

```python
angle_deg = 0
while angle_deg < 90:
    angle_deg = angle_deg + 30
    print(angle_deg)
```

Output:

```text
30
60
90
```

The condition is checked first: 0 is below 90, so the body runs and the angle becomes 30. It is checked again after each pass, and the loop ends when the angle reaches 90. If the line that adds 30 were missing, the condition would stay true forever. That is an infinite loop. In Thonny, press the red Stop button to end it. *Learning Python* covers [the while loop](https://dmccreary.github.io/learning-python/chapters/10-while-loops-and-animation/#the-while-loop) and [infinite loops to avoid](https://dmccreary.github.io/learning-python/chapters/10-while-loops-and-animation/#infinite-loops-to-avoid).

## Functions, Comments, and Modules

### Function

A **function** is a named block of code that you can run, with different inputs, whenever you need it. You define it once with `def`, give it a name and a list of *parameters* (the inputs, named in parentheses), and end it with `return`, which hands a result back. Using a function is called *calling* it: you write its name and supply *arguments*, the actual values for the parameters.

Functions matter for three reasons. They remove repeated code, so a formula is written and checked once. They give a calculation a name that says what it does. And they let you test a piece of a program on its own, which is how you check code an assistant wrote.

Here is the torque calculation as a function. The unit is in the function name and in each parameter name, so a call is easy to read.

```python
def joint_torque_nm(mass_kg, distance_m):
    weight_n = mass_kg * 9.81
    return weight_n * distance_m

print(joint_torque_nm(0.020, 0.150))
print(joint_torque_nm(mass_kg=0.020, distance_m=0.150))
print(joint_torque_nm(0.040, 0.300))
print(joint_torque_nm(0.020, 150))
```

Output:

```text
0.02943
0.02943
0.11772
29.430000000000003
```

Read it as follows. The first two lines define the function; nothing runs yet. The first `print` calls it with 0.020 and 0.150, which become `mass_kg` and `distance_m`, and the returned 0.02943 is printed. The second call uses *keyword arguments*: it names each argument, so order no longer matters. The third call doubles both inputs and gives 0.11772, four times the first answer, as a check by proportion predicts: torque is proportional to mass and to distance, so \( 2 \times 2 = 4 \). The fourth call passes 150, a number in millimeters, where the function expects meters, and gets an answer 1000 times too large. Python cannot tell. The unit in the parameter name is the only warning.

Two more points are worth knowing. Variables created inside a function, such as `weight_n` above, exist only while the function runs; asking for `weight_n` afterward gives a `NameError`. And a function that has no `return` hands back the special value `None`, so a result you expected to be a number is empty. If a call prints `None`, look for a missing `return`.

!!! mascot-encourage "Functions Feel Like Magic at First"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    Almost everyone finds it odd that the `def` lines run nothing, and that the values go in under different names. It gets clear fast if you trace one call by hand, exactly as you did with the torque table, or step through it with Thonny's Debug buttons and watch the Variables view.

Argument order does matter for functions that divide, so check it. The function below turns a force and an area into a stress. This is the pin check from Chapter 1.

```python
def stress_pa(force_n, area_m2):
    return force_n / area_m2

print(stress_pa(5000, 3.14e-6))
print(stress_pa(3.14e-6, 5000))
```

Output:

```text
1592356687.8980892
6.28e-10
```

The first call gives about 1.6 GPa, as in Chapter 1. The second swaps the arguments and gives a number of the wrong order of magnitude, 6.28e-10 Pa. Torque is a product, so swapping its two arguments would not change the answer, but stress is a quotient, which makes order critical. The magnitude check catches this immediately.

#### Diagram: Function Call Tracer

<iframe src="../../sims/function-call-tracer/main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run Function Call Tracer Fullscreen](../../sims/function-call-tracer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Function Call Tracer</summary>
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
</details>

### Comment and Docstring

A **comment** is a note for human readers, written after a `#` sign. Python ignores everything from the `#` to the end of the line. A **docstring** is a text description placed in triple quotation marks on the first line inside a function; Python stores it, and the `help(...)` tool displays it. Comments explain a line or a decision. A docstring explains what the whole function does, and in a good one that includes the units of its inputs and its result.

```python
def joint_torque_nm(mass_kg, distance_m):
    """Return the torque in N*m from a mass hanging at a horizontal distance.

    mass_kg: mass in kilograms. distance_m: distance in meters.
    Assumes g = 9.81 m/s^2 and a weight acting straight down.
    """
    weight_n = mass_kg * 9.81  # weight in newtons
    return weight_n * distance_m

help(joint_torque_nm)
```

The last line prints the docstring beneath the function's name and parameters. The comment on the `weight_n` line says what that line produces. The docstring states the assumptions, so a later reader knows the function holds for a weight acting straight down and not for a moving arm.

An assistant writes comments and docstrings fluently, and they can be wrong. A comment says what the author *intended*, and the code does what it *says*. If a comment says "angle in radians" over a variable that holds degrees, trust the code and the name, then fix the comment. *Learning Python* covers [comments](https://dmccreary.github.io/learning-python/chapters/01-welcome-to-python/#writing-comments-with) and [docstrings](https://dmccreary.github.io/learning-python/chapters/04-functions-and-objects/#docstrings). It also explains [defining a function with def](https://dmccreary.github.io/learning-python/chapters/04-functions-and-objects/#defining-a-function-with-def) and [the return statement](https://dmccreary.github.io/learning-python/chapters/04-functions-and-objects/#the-return-statement), and its [Function Call Flow](https://dmccreary.github.io/learning-python/sims/function-call-flow/) animates a call.

### Module Import

A **module import** loads a collection of ready-made tools into your program, so you can use them without writing them. A module is a file of Python code. The `math` module comes with Python and holds `sin`, `cos`, `sqrt`, `pi`, and more. You must import a module before you use anything from it.

There are three common forms, and the table shows each with its use.

| Form | How you then use it | Notes |
|---|---|---|
| `import math` | `math.sqrt(2)` | Clearest. The module name shows where each tool comes from. |
| `from math import sin, radians` | `sin(radians(90))` | Shorter, but you lose the clue about origin. |
| `import math as m` | `m.pi` | A nickname. Used by convention for some libraries. |

Not every module is on every machine. Modules in Python's standard library are always there. Others are *third-party* modules that must be installed first, and Thonny has a package manager in its Tools menu for that. Some modules exist only on a particular kind of computer: the `machine` module that controls pins exists on the Pico, and `import machine` on your laptop fails with `ModuleNotFoundError: No module named 'machine'`. That is correct behavior, not a broken installation. Chapter 10 returns to it.

The module you will use most this term is `math`, because arm geometry needs trigonometry. The trap is that its trig functions expect angles in **radians**, not degrees. Here is the unit trap in its purest form, for 30°.

```python
import math

print(math.cos(30))
print(math.cos(math.radians(30)))
print(math.sin(math.radians(30)))
```

Output:

```text
0.15425144988758405
0.8660254037844387
0.49999999999999994
```

The first line treats the number 30 as 30 radians and gives 0.154, with no error message. The second converts 30 degrees to radians first and gives the correct 0.866, the cosine of 30°. The third shows float rounding again: the sine of 30° is exactly 0.5, but the stored result ends in 4.

!!! mascot-warning "Radians Fail Silently"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Python will cheerfully compute `math.cos(30)` and give you a plausible-looking number. Wrap every angle in degrees with `math.radians(...)` before a trig call, and name the variables `_deg` and `_rad` so the mismatch is visible. A quick test is `math.cos(math.radians(60))`, which must be near 0.5.

**Worked example.** Find where the hand of a two-link arm is. Both links are 0.10 m long. The shoulder angle is 30° above horizontal, and the elbow bends a further 60° from the first link. We assume the arm moves in a vertical plane, with x horizontal and z vertical, measured from the shoulder. The second link therefore points at the sum of the two angles.

#### Two-Link Hand Position

\[ x = l_1 \cos\theta_1 + l_2 \cos(\theta_1 + \theta_2), \qquad z = l_1 \sin\theta_1 + l_2 \sin(\theta_1 + \theta_2) \]

where:

- \( x \) and \( z \) are the horizontal and vertical position of the hand, in meters (m)
- \( l_1 \) and \( l_2 \) are the lengths of the first and second link, in meters (m)
- \( \theta_1 \) is the shoulder angle from horizontal, in degrees (°)
- \( \theta_2 \) is the elbow angle measured from the first link, in degrees (°)

```python
import math

link1_m = 0.10
link2_m = 0.10
shoulder_deg = 30
elbow_deg = 60

theta1_rad = math.radians(shoulder_deg)
theta2_rad = math.radians(shoulder_deg + elbow_deg)

hand_x_m = link1_m * math.cos(theta1_rad) + link2_m * math.cos(theta2_rad)
hand_z_m = link1_m * math.sin(theta1_rad) + link2_m * math.sin(theta2_rad)

print("hand x:", round(hand_x_m, 4), "m")
print("hand z:", round(hand_z_m, 4), "m")
reach_m = math.sqrt(hand_x_m ** 2 + hand_z_m ** 2)
print("reach:", round(reach_m, 4), "m")
print("max possible:", link1_m + link2_m, "m")
```

Output:

```text
hand x: 0.0866 m
hand z: 0.15 m
reach: 0.1732 m
max possible: 0.2 m
```

Read it in three parts. The first block names the inputs with units. The second converts both angles to radians; the second link's angle is the shoulder plus the elbow. The third applies the formula and prints. Now check the answer without the program. The hand cannot be farther from the shoulder than the two links laid straight, 0.20 m, and the computed reach of 0.1732 m is below that. A second check uses geometry. For two equal links with the elbow bent 60° from straight, the hand's distance from the shoulder is \( 2 \times 0.10 \cos 30^\circ = 0.1732 \) m whatever the shoulder angle is, and the program's reach matches. The robot arm book works the same example, with 30° and 60° and links of 0.10 m, and gets x = 0.0866 m and z = 0.150 m, which agrees exactly. That is an independent source confirming the code. [Controlling a Robot Arm](https://dmccreary.github.io/robot-arm/chapters/12-kinematics/#forward-kinematics) develops forward kinematics fully. The prediction here still needs a physical test: in a later lab you will set your arm's joints to these angles and measure where the hand actually lands, and any difference between the ruler and the code is the part that teaches you something.

Modules, imports, and the `from` form are explained in *Learning Python*'s sections on [the import statement](https://dmccreary.github.io/learning-python/chapters/17-modules-and-random/#the-import-statement) and [from-import](https://dmccreary.github.io/learning-python/chapters/17-modules-and-random/#fromimport-grab-specific-names).

## Reading Code an Assistant Wrote

Now put the pieces together. An assistant can write a Python function in seconds, in a confident tone, and the code may still be wrong in the ways this chapter showed: a unit mismatch, a trig call in degrees, a loop that stops one short, or a function that does not exist. [Chapter 8](../08-errors-ai-code-debugging/index.md) develops the full review method and the error messages. This section gives you the first pass, which is the same predict, ask, check, measure, explain loop from the rest of the course.

1. **Predict.** Before you ask, work out an answer by hand or by estimate. For the marker, that is about 0.03 N·m.
2. **Ask.** Name the language and where it runs, and request the checks. A good prompt is below.
3. **Read.** Go line by line. For each variable, ask what unit it holds. For each module call, ask whether that function exists and what unit it takes.
4. **Run and compare.** Run the code in Thonny and compare the output with your prediction, including its order of magnitude.
5. **Save.** Keep your working version, and save the assistant's version under a new name.
6. **Explain.** Write one sentence about what the code does and which assumptions it makes. When the code predicts something physical, such as a hand position, measure it later and explain any difference.

```text
I am a first-year mechanical engineering student. I will run this code
with Python 3 in Thonny on my laptop, not on a Pico. Write a function
joint_torque_nm(mass_kg, distance_m) that returns the torque in N*m for a
mass hanging at a horizontal distance. Put the unit in every variable name,
add a docstring that states the assumptions, and show one example call
with the answer I should expect for 0.020 kg at 0.150 m.
```

!!! mascot-tip "Make the Request a Check"
    ![Gage tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Ending the prompt with "show the answer I should expect" gives you a number to compare with your own prediction. If the assistant's expected value and the value the code actually prints disagree, you have found the bug before you used any result.

The MicroSim below turns this reading into practice on nine short programs.

#### Diagram: AI Snippet Inspector

<iframe src="../../sims/ai-snippet-inspector/main.html" width="100%" height="602px" scrolling="no"></iframe>

[Run AI Snippet Inspector Fullscreen](../../sims/ai-snippet-inspector/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>AI Snippet Inspector</summary>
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
</details>

You now have a way to tell an AI-written program from a verified one. A program that matches your estimate, uses the right units, and survives a boundary test has earned some trust. A program that fails any of these tests goes back to the assistant with the evidence. Chapter 8 shows how to read the errors and run those tests in a systematic way.

!!! mascot-celebration "You Can Read, Run, and Check Python"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You just traced variables line by line, wrote unit-labeled names, converted degrees to radians, and computed a two-link hand position that agrees with a published example. That is the skill that lets you use an assistant's code without being at its mercy.

## Key Takeaways

- A computer program is an exact, ordered, repeatable list of instructions, so a program you can read is a stronger witness than a chat reply.
- Use Thonny to run Python 3 on your laptop, and check that the interpreter says Local Python 3 before you run anything.
- Save numbered versions of your files, and put an assistant's suggestion in a new file instead of over your working one.
- A variable is a name for a stored value, and `=` means store, not equal. Variables do not update themselves.
- Put the unit in every variable and function name. Python never checks units, so the name is your only protection.
- Know the data type of each value: text must be converted before you calculate with it, `/` always gives a float, and floats carry rounding noise past the sixteenth digit.
- Use `**` for powers, add parentheses when the order is in doubt, and test an average by asking whether it lies between its inputs.
- Use `if`, `elif`, and `else` for limit checks and test the boundary values. A `range` stops before its stop value.
- A list holds a series of values, counted from index 0. A for loop does something for each item, and a while loop repeats until its condition fails.
- A function is written once and tested alone. Check the order and units of its arguments, and look for a missing `return`.
- Comments and docstrings record intent and assumptions, but the code is what runs.
- Import a module before using it. The `math` trig functions use radians, and a function name an assistant gives you may not exist.
- Check code an assistant wrote with the same loop as everything else: predict, ask, read, run and compare, save, and explain.
