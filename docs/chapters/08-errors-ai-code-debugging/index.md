---
title: "Errors, AI-Generated Code, and Debugging"
description: "Read Python syntax, runtime, and logic errors, ask an assistant for code, then read, test, debug, and review that code with known-answer test cases, edge cases, and a checklist."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 16:53:25"
version: 1.11
---

# Errors, AI-Generated Code, and Debugging

## Summary

This chapter covers the three kinds of errors and how to read error messages, then shows how to ask an AI assistant for code, read it line by line, test it, and debug it with help. It ends with a code review checklist and a warning about invented library functions.

## Concepts Covered

This chapter covers the following 13 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Syntax Error | 11 |
| Error Message Reading | 4 |
| Runtime Error | 6 |
| Code Reading | 3 |
| Logic Error | 5 |
| AI Code Generation | 8 |
| Line-by-Line Explanation | 1 |
| Print Debugging | 4 |
| AI-Assisted Debugging | 3 |
| Invented Library Function | 2 |
| Minimal Failing Example | 1 |
| Test Case | 2 |
| Code Review Checklist | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 2: How AI Assistants Work and Where They Fail](../02-how-ai-assistants-work/index.md)
- [Chapter 3: Framing Engineering Problems and Writing Prompts](../03-framing-problems-prompts/index.md)
- [Chapter 5: Verifying AI Output](../05-verifying-ai-output/index.md)
- [Chapter 7: Python Fundamentals with Thonny](../07-python-fundamentals/index.md)

!!! mascot-welcome "Code That Runs Is Not Code That Is Right"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    By the end of this chapter you will be able to take a function an assistant wrote, break it on purpose with a handful of numbers you can check by hand, and either trust it or send it back with evidence. Error messages stop being scary and become directions. Trust, then measure!

[Chapter 7](../07-python-fundamentals/index.md) taught you to read, run, and predict short programs. Real programs, and nearly every program an assistant writes for you, do not work the first time. This chapter is about what to do next. You will learn to read the message when Python complains, to find the problem when Python stays silent, and to test code you did not write before you rely on it.

The chapter follows the course loop: predict, ask, check, measure, explain. An assistant's code is a claim, like any other answer from it. The test that matters is a number you worked out yourself.

Every program and every error message in this chapter was run with Python 3.11 on a laptop, and the output shown is what that run printed. Python's wording changes between versions, and the Python inside your Thonny may be a different version, so its messages may be worded differently from what you see here. The ideas do not change. Where a message includes a file path, we show only the file name.

## The Three Kinds of Errors

An **error** here means any gap between what you meant a program to do and what it does. The useful way to sort errors is by when, and how loudly, you find out about them.

| Kind | When you find out | What Python does | Typical causes |
|---|---|---|---|
| Syntax error | Before any line runs | Refuses to start and points at the problem | Missing bracket, colon, or quote; wrong indentation |
| Runtime error | While the program runs | Stops at the failing line and prints a traceback | Misspelled name, wrong type, divide by zero, bad index |
| Logic error | Only if you check the answer | Runs to the end and prints a result | Wrong formula, wrong unit, loop that stops early |

*Learning Python* covers the same three kinds, with a short exercise, in [Three types of errors](https://dmccreary.github.io/learning-python/chapters/23-error-handling-debugging/#three-types-of-errors). We add what matters for checking code written by an assistant: a syntax error or a crash costs you minutes, and a logic error can cost you a design.

### Syntax Error

A **syntax error** is a line that breaks Python's grammar, so Python cannot understand the program and refuses to run any of it. Python reads the whole file before it runs the first line. One missing character on line 40 therefore stops lines 1 to 39 from running, even though they were fine.

Syntax errors have a few usual sources. You mistype something. Or you paste an assistant's code and lose its indentation, or the chat cut the reply off before the last closing bracket. Whatever the source, Python reports what it expected and where.

**Worked example.** The program below computes the marker torque from Chapter 1. It is missing one character: the closing bracket on line 3. Predict what Python does with line 4, the `print`, before you read on.

```python
mass_kg = 0.020
distance_m = 0.150
torque_nm = (mass_kg * 9.81 * distance_m
print("Torque:", torque_nm, "N*m")
```

Output:

```text
  File "arm_torque.py", line 3
    torque_nm = (mass_kg * 9.81 * distance_m
                ^
SyntaxError: '(' was never closed
```

The `print` never runs, and neither does line 1 or 2, because Python stopped before starting. The message names the exact problem, and the caret `^` sits under the bracket that was opened and never closed. The fix is to add `)` at the end of line 3. Some Python versions report this same mistake as a plain `invalid syntax` on the line after the real mistake, which is line 4 here. So the rule is to look at the line Python names and the line above it.

The table shows four more syntax errors, each from a short program that was run, with the message Python 3.11 printed.

| Mistake | Message Python 3.11 printed | What to look for |
|---|---|---|
| `if torque_nm <= limit_nm` with no colon | `SyntaxError: expected ':'` | The end of an `if`, `for`, `while`, or `def` line |
| `if torque_nm = limit_nm:` | `SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?` | One equal sign where a comparison needs two |
| `print` line not indented under an `if` | `IndentationError: expected an indented block after 'if' statement on line 3` | The line after a colon needs four spaces |
| `print "Done"` | `SyntaxError: Missing parentheses in call to 'print'. Did you mean print(...)?` | Old Python 2 style from an old example |

An `IndentationError` is a kind of syntax error, so it follows the same rules.

### Runtime Error

A **runtime error** is a failure that happens while a program is running. The grammar was fine, so Python started, ran line after line, and then reached an instruction it could not carry out. Python stops at that line and *raises an exception*, which is a named error with a message. It prints a **traceback**, a report of the line where it stopped and the calls that led there, ending with the exception's name and message. Everything before the failing line has already run, so any `print` output before it still appears. Nothing after it runs.

**Worked example.** This is the same torque program, now with a typing slip on line 5: `distnace_m` for `distance_m`. A `print("Start")` is added at the top to show which lines ran.

```python
print("Start")
mass_kg = 0.020
distance_m = 0.150
weight_n = mass_kg * 9.81
torque_nm = weight_n * distnace_m
print("Torque:", torque_nm, "N*m")
```

Output:

```text
Start
Traceback (most recent call last):
  File "arm_torque.py", line 5, in <module>
    torque_nm = weight_n * distnace_m
                           ^^^^^^^^^^
NameError: name 'distnace_m' is not defined. Did you mean: 'distance_m'?
```

`Start` printed, so lines 1 to 4 ran. Line 5 failed because Python has no variable called `distnace_m`; it only knows `distance_m`. The last line gives the exception name, `NameError`, and the reason. The `Did you mean` hint appears in newer Python versions and only for near misses, so do not count on it. Line 6 never ran. The fix is to correct the spelling.

Most runtime errors an engineer meets come from a short list. Each row below comes from a run in this chapter's scratch folder.

| Exception | Message from the run | Usual cause | What to check |
|---|---|---|---|
| `NameError` | `name 'torque_Nm' is not defined. Did you mean: 'torque_nm'?` | Misspelled name or wrong capital letter | Every name in the line |
| `TypeError` | `can't multiply sequence by non-int of type 'float'` | Text where a number is needed (`"0.150"` in quotes) | The type of each value (Chapter 7) |
| `ValueError` | `could not convert string to float: '150 mm'` | The right type with an unusable value, such as a unit left in the text | What you pass to `float(...)` |
| `ValueError` | `math domain error` | A math function given an input it cannot take, such as `math.sqrt(-4)` | Whether the input can be negative |
| `ZeroDivisionError` | `division by zero` | A divisor that is zero, often an empty list or a zero input | Where the divisor comes from |
| `IndexError` | `list index out of range` | Asking for item 2 of a two-item list (counting starts at 0) | The index and the list length |

*Learning Python* has a similar table of [common exception types](https://dmccreary.github.io/learning-python/chapters/23-error-handling-debugging/#common-exception-types). A runtime error is the friendly kind of failure, because Python tells you it happened and where.

### Error Message Reading

**Error message reading** is the skill of pulling three facts out of what Python prints when a program fails: what kind of failure it was (the exception name), what Python says about it (the message), and where it happened (the file, the line, and the chain of function calls that led there). The three facts take half a minute to find once you know where to look.

The standard guide is to read from the bottom up. *Learning Python* explains this in [Reading a traceback](https://dmccreary.github.io/learning-python/chapters/23-error-handling-debugging/#reading-a-traceback). In short, the last line gives the exception type and message, the line above it shows the code that failed, and the line above that gives the file and line number. We do not repeat that lesson here. We add the case it leaves out: when a function calls another function, the traceback has more than one entry, and the failing line is not always where the mistake is.

The program below defines two functions. `pin_area_m2` turns a pin's diameter in millimeters into a cross-section area in square meters. `pin_stress_pa` divides a force by that area to get the stress in pascals. The last two lines try a 2 mm pin, then a pin with a diameter of 0.

```python
import math

def pin_area_m2(diameter_mm):
    radius_m = diameter_mm / 2 / 1000
    return math.pi * radius_m ** 2

def pin_stress_pa(force_n, diameter_mm):
    return force_n / pin_area_m2(diameter_mm)

print(pin_stress_pa(5000, 2.0))
print(pin_stress_pa(5000, 0))
```

Output:

```text
1591549430.9189534
Traceback (most recent call last):
  File "pin_stress.py", line 11, in <module>
    print(pin_stress_pa(5000, 0))
          ^^^^^^^^^^^^^^^^^^^^^^
  File "pin_stress.py", line 8, in pin_stress_pa
    return force_n / pin_area_m2(diameter_mm)
           ~~~~~~~~^~~~~~~~~~~~~~~~~~~~~~~~~~
ZeroDivisionError: float division by zero
```

**Step 1: Read the last line.** `ZeroDivisionError: float division by zero`. Some division had a divisor of 0.0.

**Step 2: Read the code line just above it.** `return force_n / pin_area_m2(diameter_mm)`, on line 8, in `pin_stress_pa`. The only division on that line has `pin_area_m2(diameter_mm)` as its divisor, so that area was zero.

**Step 3: Read upward for the calls.** Line 11 called `pin_stress_pa(5000, 0)`. The traceback lists the calls in order, oldest first, so the newest call is closest to the error.

**Step 4: Decide where the mistake is.** The first call printed 1591549430.9 Pa, which is 1.59 GPa and agrees with Chapter 1's pin stress for 5000 N on a 2 mm pin. So the code is sound. A diameter of 0 gives an area of 0, and Python cannot divide by it. Python noticed the problem on line 8, but the bad input came in on line 11. The question for the engineer is whether a 0 mm pin is a mistake in the data or a case the function should reject with a clear message.

!!! mascot-encourage "A Wall of Red Text Is Mostly Padding"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    A page of error text looks worse than it is, and nearly everyone's first reaction is to look away. You have already read tables and equations, so read this one the same way: find the last line, then the line number, then the quoted code, and ignore everything else on the first pass.

If you still do not understand a message, copy its last line and the code line quoted above it into a search box, or give both to an assistant along with your code (see AI-Assisted Debugging below). The next section is about the error that prints no message at all.

### Logic Error

A **logic error** is a mistake that does not stop the program and does not print a message, so the program finishes and shows a wrong answer. Python checks grammar and arithmetic. It never checks meaning, so it cannot tell that your formula is the wrong formula or that a number is in the wrong unit.

Logic errors are the dangerous kind for engineers, because the output looks like a result. A wrong torque or stress prints in the same tidy format as a right one.

**Worked example.** The function below computes the cross-section area of a round pin from its diameter, then the stress in the pin. It was written quickly, as an assistant might write it. Chapter 1's hand estimate for a 2 mm pin carrying 5000 N is about 1.6 GPa. Predict whether this program agrees.

```python
import math

def pin_area_m2(diameter_mm):
    diameter_m = diameter_mm / 1000
    return math.pi * diameter_m ** 2

def pin_stress_pa(force_n, diameter_mm):
    return force_n / pin_area_m2(diameter_mm)

stress_pa = pin_stress_pa(5000, 2.0)
print("Pin stress:", round(stress_pa / 1e6), "MPa")
```

Output:

```text
Pin stress: 398 MPa
```

No error, no warning, and a tidy number. The prediction was about 1590 MPa, so the program's answer is four times too small. The cause is in `pin_area_m2`. The area of a circle is \( \pi r^2 \) or \( \pi d^2 / 4 \), and the function used \( \pi d^2 \), the diameter in place of the radius. Squaring the diameter makes the area four times too big, so the stress comes out four times too small. A stress that is too small is the dangerous direction for a design.

One known answer finds it. Chapter 1 gives the area of a 2 mm pin as \( 3.14 \times 10^{-6} \) m². The program's function returns \( 1.26 \times 10^{-5} \) m² for the same pin. After changing the return line to `math.pi * diameter_m ** 2 / 4`, the corrected program prints `Pin stress: 1592 MPa`, which matches the hand estimate.

!!! mascot-thinking "Silence Is Not Evidence"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A crash tells you something is wrong. A clean run tells you only that Python could follow the instructions, not that the instructions mean what you meant. The only defense against a logic error is an answer you got some other way, which is why Chapter 5 had you predict before you ask.

The next MicroSim practices sorting the three kinds.

#### Diagram: Error Kind Sorter

<iframe src="../../sims/error-kind-sorter/main.html" width="100%" height="502px" scrolling="no"></iframe>

[Run Error Kind Sorter Fullscreen](../../sims/error-kind-sorter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Error Kind Sorter</summary>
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
</details>

## Asking for Code and Reading It

### AI Code Generation

**AI code generation** is asking an assistant to write code from a description in plain language. The assistant does not understand your arm. As Chapter 2 explained, it continues text so that it looks like code it has seen, so the result is likely to look right whether or not it is right. Unless the assistant has a tool that runs code, it has not run what it wrote. Even then, you check.

Your request decides the quality of the first draft. Chapter 3's prompt elements apply directly, and three more matter for code: say what version of the language you use and where it runs (laptop or board), say how units must appear in names, and ask for example answers you can compare with your own. If the code is for a Pico, name which board, the original Pico or the Pico 2 W, because the two differ in details.

**Worked example.** You need a function for the distance from the shoulder to the hand of a two-link arm. First predict. With both links 0.10 m and the arm straight, the reach is 0.20 m. With the elbow bent 60°, Chapter 7's example gave about 0.173 m. With the elbow bent 90°, the two links form the legs of a right triangle, so the reach is \( 0.10 \times \sqrt{2} \approx 0.141 \) m.

The request below follows the rules above.

```text
I am a first-year mechanical engineering student. I will run this in
Python 3 in Thonny on my laptop, not on a Pico. Write a function
hand_reach_m(link1_m, link2_m, elbow_deg) that returns the distance in
meters from the shoulder to the hand of a two-link arm moving in one
plane. The elbow angle is the bend from a fully straight arm, so 0
means straight. Put the unit in every variable name, add a docstring
that states the assumptions, and give me three example calls with the
results I should expect: elbow angles 0, 60, and 90 degrees, both
links 0.10 m.
```

An assistant might reply with code like the program below. The reply is an example written for this book in the style assistants use, not a recording of any one product, and a real reply will differ in details. Before the code, here is what it does. It converts the elbow angle to radians, uses the law of cosines to find the squared distance, and takes the square root. The law of cosines gives

\[ r^2 = l_1^2 + l_2^2 + 2\, l_1 l_2 \cos\theta_e \]

where:

- \( r \) is the distance from shoulder to hand, in meters (m)
- \( l_1 \) and \( l_2 \) are the two link lengths, in meters (m)
- \( \theta_e \) is the elbow bend from a straight arm, in degrees (°)

```python
import math

def hand_reach_m(link1_m, link2_m, elbow_deg):
    """Return the shoulder-to-hand distance in meters for a two-link arm.

    elbow_deg is the bend from a straight arm (0 means fully straight).
    Assumes both links are rigid and the arm moves in one plane.
    """
    elbow_rad = math.radians(elbow_deg)
    reach_sq = link1_m ** 2 + link2_m ** 2 + 2 * link1_m * link2_m * math.cos(elbow_rad)
    return math.sqrt(reach_sq)

print(round(hand_reach_m(0.10, 0.10, 0), 4))
print(round(hand_reach_m(0.10, 0.10, 60), 4))
print(round(hand_reach_m(0.10, 0.10, 90), 4))
```

Output:

```text
0.2
0.1732
0.1414
```

The three answers match the three predictions: 0.20, 0.173, and 0.141 m. That is the right outcome for a first draft, and it earns trust only for those three inputs. The request asked for examples, but the assistant's own expected values are claims too. Your predictions, worked out before you asked, are what make the comparison mean something.

### Code Reading

**Code reading** is working out what a piece of code does by reading it, without running it. It is the skill that lets you catch a mistake before it costs a run, and the only way to review code when you cannot run it, such as code meant for a board you do not have in your hand.

Four questions cover most of it, and the table answers them for `hand_reach_m` above.

| Question | Answer for `hand_reach_m` |
|---|---|
| What goes in, and in what units? | Two lengths in meters and one angle in degrees |
| What comes out, and in what unit? | One number, a distance in meters |
| What does each step do? | Convert degrees to radians, add the terms of the law of cosines, take the square root |
| What does it assume? | A rigid arm in one plane, and an elbow angle measured from straight |

Two further habits help. Start with the `return` line and ask what it needs, then find where each of those values comes from. And when the docstring and the code disagree, trust the code, since the docstring is what the author intended. In this function the docstring says the angle is measured from a straight arm, and the `+` in front of the cosine term agrees: at 0° the cosine is 1, which gives \( (l_1 + l_2)^2 \). If the sign had been `-`, a straight arm would have returned the difference of the two link lengths, which is 0 for equal links, and the docstring would have been wrong.

What the reading does not tell you: whether `math.cos` takes radians (it does, which is why the `math.radians` line is there), or what happens for an angle of 400°. Reading raises questions. Running tests answers them.

### Line-by-Line Explanation

A **line-by-line explanation** is a request that an assistant explain a piece of code one line at a time, in plain language, naming the unit of every variable. Use it when your own code reading stalls on a line, such as `** 2` or `math.radians(...)`. A good request is: "Explain each line of this function in one sentence, say what unit each variable holds, and do not change the code."

The explanation is a claim like any other. Compare each sentence with its line, and test any doubtful line alone. Typing `math.radians(60)` in the Shell prints `1.0471975511965976`, which is 60° expressed as \( \pi/3 \) radians. If the assistant said it returns degrees, you caught an error.

### Invented Library Function

An **invented library function** is a function, method, or module name that an assistant writes with complete confidence and that does not exist in the library it names. It is the code form of the invented reference from [Chapter 2](../02-how-ai-assistants-work/index.md): the name follows the pattern of real names, so it looks right.

Run the program below, which asks the `math` module for a function to limit an angle to a range. The assistant meant well, but the module in the Python used for this book has no such function.

```python
import math

angle_deg = 95
safe_deg = math.clamp(angle_deg, 0, 90)
print(safe_deg)
```

Output:

```text
Traceback (most recent call last):
  File "clamp_test.py", line 4, in <module>
    safe_deg = math.clamp(angle_deg, 0, 90)
               ^^^^^^^^^^
AttributeError: module 'math' has no attribute 'clamp'
```

An `AttributeError` like this one is the usual sign. You can check any name before you run a long program: `print("clamp" in dir(math))` prints `False`, and `dir(math)` lists every name in the module. The official [math module documentation](https://docs.python.org/3/library/math.html) is the reference. A missing module behaves differently: `ModuleNotFoundError: No module named 'x'` can mean the module is invented, or can mean it is real and not installed on your machine. Search for it in the official package documentation before you install anything an assistant names. A working replacement here is `min(max(95, 0), 90)`, which gives 90.

## Finding the Bug

When the program misbehaves, the next step is to find the line that causes it. Four tools do that: printing values, shrinking the program, testing with known answers, and, with care, asking an assistant.

### Print Debugging

**Print debugging** is finding a bug by adding `print` statements that show the values a program is using at each step, then comparing those values with what you expected. It works because a logic error is a program doing something other than what you think it does, and printing shows what it is doing. *Learning Python* has a short section on [debugging with print](https://dmccreary.github.io/learning-python/chapters/23-error-handling-debugging/#debugging-with-print).

**Worked example.** The function below should add up the torque that several small parts exert on a shoulder joint. Each part is a pair of mass in grams and reach in millimeters, and the torque of one part is mass times g times reach, in base units. The loop converts each pair and adds it to a running total. The three parts are 20 g at 150 mm, 35 g at 90 mm, and 50 g at 40 mm.

First predict: the three torques are about 0.03, 0.03, and 0.02 N·m, so the total is about 0.08 N·m.

```python
def total_torque_nm(payloads):
    """payloads is a list of (mass_g, reach_mm) pairs."""
    for mass_g, reach_mm in payloads:
        total_nm = 0
        total_nm = total_nm + (mass_g / 1000) * 9.81 * (reach_mm / 1000)
    return total_nm

payloads = [(20, 150), (35, 90), (50, 40)]
print("Total torque:", round(total_torque_nm(payloads), 4), "N*m")
```

Output:

```text
Total torque: 0.0196 N*m
```

The answer is 0.0196 N·m, about a quarter of the prediction. A quick reasoning check also fails it: every torque here is positive, so the total cannot be smaller than the largest single torque, which is near 0.03 N·m. Now add prints inside the loop. The version below shows each part's torque and the running total. Lines starting with `print` are temporary.

```python
def total_torque_nm(payloads):
    """payloads is a list of (mass_g, reach_mm) pairs."""
    for mass_g, reach_mm in payloads:
        total_nm = 0
        torque_nm = (mass_g / 1000) * 9.81 * (reach_mm / 1000)
        print("item:", mass_g, "g at", reach_mm, "mm -> torque", round(torque_nm, 5), "N*m")
        total_nm = total_nm + torque_nm
        print("running total:", round(total_nm, 5), "N*m")
    return total_nm

payloads = [(20, 150), (35, 90), (50, 40)]
print("Total torque:", round(total_torque_nm(payloads), 4), "N*m")
```

Output:

```text
item: 20 g at 150 mm -> torque 0.02943 N*m
running total: 0.02943 N*m
item: 35 g at 90 mm -> torque 0.0309 N*m
running total: 0.0309 N*m
item: 50 g at 40 mm -> torque 0.01962 N*m
running total: 0.01962 N*m
Total torque: 0.0196 N*m
```

Each part's torque is correct: 0.02943, 0.0309, and 0.01962 N·m. The running total is the problem. It should grow to 0.06033 after the second part, but it drops back to 0.0309 and then to 0.01962. The cause is the line `total_nm = 0` inside the loop, which resets the total on every pass, so the function returns only the last part. The fix is to move that line above the loop. Remove the prints once the bug is gone, or keep a copy of the version with them.

### Minimal Failing Example

A **minimal failing example** is the smallest program, with the smallest inputs, that still shows the bug. Make one by deleting everything that does not change the result: extra lines, extra data items, and unrelated functions. After each deletion, run again, and put the deletion back if the bug disappears.

For the torque function, three parts are more than the bug needs. Two identical parts are enough, and their right answer is easy to work out: twice 0.02943 N·m, which is 0.05886 N·m.

```python
def total_torque_nm(payloads):
    for mass_g, reach_mm in payloads:
        total_nm = 0
        total_nm = total_nm + (mass_g / 1000) * 9.81 * (reach_mm / 1000)
    return total_nm

print(total_torque_nm([(20, 150), (20, 150)]))
```

Output:

```text
0.02943
```

The program is six lines, and the answer is exactly half of the correct 0.05886. A minimal example is easier for you to reason about, and it is what you give an assistant or a classmate so they do not have to read your whole project. It also serves as the first test for the fix.

### Test Case

A **test case** is one input paired with the output you expect for it, where you worked out the expected output without running the code you are testing. The expected value must come from somewhere independent: a hand calculation, a worked example from this book, a data sheet, or a limiting case from Chapter 5 such as zero or a straight arm. A test case whose expected value was copied from the program's own output proves nothing.

A good set of test cases covers three kinds of input. A *typical* case is an ordinary input with a known answer. An *edge case* is an input at the boundary of what the function should handle, such as zero, a single item, or an empty list. And a *unit trap* is an input where a wrong unit gives a wildly wrong answer. Edge cases matter because a function can be right everywhere in the middle and wrong at the ends.

The program below runs five test cases against the buggy `total_torque_nm` and prints PASS or FAIL for each. It compares numbers with `math.isclose`, which accepts a small difference. Comparing decimals with `==` is unreliable, because computers store them with tiny rounding noise: `0.1 + 0.2 == 0.3` is `False` in Python. The setting `rel_tol=0.01` allows a 1% difference, and `abs_tol=1e-9` is there because a 1% window around an expected value of 0 would be zero wide. A bug that raises an error is reported as ERROR.

```python
import math

def total_torque_nm(payloads):
    """payloads is a list of (mass_g, reach_mm) pairs."""
    for mass_g, reach_mm in payloads:
        total_nm = 0
        total_nm = total_nm + (mass_g / 1000) * 9.81 * (reach_mm / 1000)
    return total_nm

# (name, input, expected N*m worked out by hand)
test_cases = [
    ("one payload, Chapter 1 marker", [(20, 150)], 0.02943),
    ("two identical payloads", [(20, 150), (20, 150)], 0.05886),
    ("three different payloads", [(20, 150), (35, 90), (50, 40)], 0.0800),
    ("zero reach", [(20, 0)], 0.0),
    ("no payloads", [], 0.0),
]

for name, payloads, expected_nm in test_cases:
    try:
        actual_nm = total_torque_nm(payloads)
    except Exception as err:
        print("ERROR", name, "->", type(err).__name__)
        continue
    ok = math.isclose(actual_nm, expected_nm, rel_tol=0.01, abs_tol=1e-9)
    print("PASS" if ok else "FAIL", name, "| expected", expected_nm, "got", round(actual_nm, 5))
```

Output:

```text
PASS one payload, Chapter 1 marker | expected 0.02943 got 0.02943
FAIL two identical payloads | expected 0.05886 got 0.02943
FAIL three different payloads | expected 0.08 got 0.01962
PASS zero reach | expected 0.0 got 0.0
ERROR no payloads -> UnboundLocalError
```

Read the result carefully. Two of the five tests pass, and the function is still wrong. The single-payload test and the zero-reach test pass because with only one item the reset on each pass does no harm. A test can only separate right from wrong if the wrong code would give a different answer, which is the lesson of the special value check in [Chapter 5](../05-verifying-ai-output/index.md). The empty-list edge case turned up a second problem: with no payloads the loop never runs, so `total_nm` is never created, and Python raises an `UnboundLocalError`. Moving `total_nm = 0` above the loop fixes both failures. After that move, all five tests print PASS.

!!! mascot-tip "Pick Friendly Test Numbers"
    ![Gage tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Test with numbers you can work out in your head, such as 0, 1, 10, 100, two identical items, or a 3-4-5 triangle. Write the expected answer in your notebook before you run anything, so the program cannot talk you into believing its own output.

The MicroSim below practices predicting which tests a function will fail.

#### Diagram: Test Prediction Bench

<iframe src="../../sims/test-prediction-bench/main.html" width="100%" height="572px" scrolling="no"></iframe>

[Run Test Prediction Bench Fullscreen](../../sims/test-prediction-bench/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Test Prediction Bench</summary>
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
</details>

### AI-Assisted Debugging

**AI-assisted debugging** is asking an assistant to help find and fix a bug. It is a good use of an assistant, because the assistant can read a short program quickly and has seen many of the same bugs. The risks are the ones from every chapter in this book: an answer that looks right, a fix that hides the bug, or a change that breaks something else. The companion book *Learning MicroPython* covers the basic move, pasting the full error and your code, in [Debugging with AI](https://dmccreary.github.io/learning-micropython/chapters/22-advanced-hardware-ai/#debugging-with-ai). We add three habits that make the help more reliable.

First, send a minimal failing example, not the whole project. Second, send what you expected and how you worked it out, next to what you got, with units. Third, never accept the fix on the assistant's word. Run your test cases again, all of them, and ask for the cause so that you can judge the reasoning. Also leave out anything private. A file with a password or access key must never go into a chat (see Chapter 4).

**Worked example.** Here is a request for the torque bug, built from the minimal failing example.

```text
My Python 3.11 program (Thonny, on my laptop) should add the torque of
several parts about a joint. Each part is (mass in g, reach in mm).
Expected: two identical parts of 20 g at 150 mm should give 0.05886 N*m
(0.02943 N*m each). Actual: it prints 0.02943. Here is the minimal
version:

[the six-line program from the Minimal Failing Example section]

I already checked that one part alone gives the right torque. What
causes this, what is your fix, and what test should I rerun?
```

Suppose the assistant first proposes this change: multiply the returned total by the number of payloads. Look at what it does.

```python
def total_torque_nm(payloads):
    for mass_g, reach_mm in payloads:
        total_nm = 0
        total_nm = total_nm + (mass_g / 1000) * 9.81 * (reach_mm / 1000)
    return total_nm * len(payloads)
```

The fix is plausible, and it passes the minimal example: the function now returns 0.05886 for two identical parts. Run the full test list from the Test Case section, though, and the output is:

```text
PASS one payload, Chapter 1 marker | expected 0.02943 got 0.02943
PASS two identical payloads | expected 0.05886 got 0.05886
FAIL three different payloads | expected 0.08 got 0.05886
PASS zero reach | expected 0.0 got 0.0
ERROR no payloads -> UnboundLocalError
```

The fix works only when all the payloads are identical. For three different payloads, it takes the last torque, 0.01962 N·m, and multiplies it by 3 to get 0.05886. It fits the one example it was shown. A better answer, which a good assistant (or you) would give, is that the real cause is the reset, and the line `total_nm = 0` belongs above the loop. That version returns 0.05886 for the two-part example, about 0.07995 for the three-part case, and 0 for an empty list, so all five tests pass.

!!! mascot-warning "A Fix That Silences Is Not a Fix"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Assistants sometimes make an error go away instead of finding its cause, by wrapping the failing line in a try-and-ignore block, returning 0 when something fails, or hard-coding the answer your example expects. Ask "what was the cause?" with every fix, and rerun every test, not just the one that failed.

The MicroSim below practices building a request that an assistant can act on.

#### Diagram: Debug Request Builder

<iframe src="../../sims/debug-request-builder/main.html" width="100%" height="502px" scrolling="no"></iframe>

[Run Debug Request Builder Fullscreen](../../sims/debug-request-builder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Debug Request Builder</summary>
Type: microsim
**sim-id:** debug-request-builder<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of 10 candidate pieces of information belongs in a request to an assistant for help with a failing program, including the privacy exclusions, with at least 9 of 10 correct on the first attempt.

**Prerequisites:** minimal failing example, test case, AI-assisted debugging, error message reading (all defined in the sections above), and the privacy rules of Chapter 4.

**Evidence of Mastery:** For each of the 10 candidate pieces the learner commits Include or Leave out before the reason is shown. A judgment is correct when it matches the Correct choice column in Content. Mastery is 9 of 10 correct on the first attempt. Reading the assembled request afterward is not evidence.

**Misconceptions:** (1) Sending the whole file is safer because the assistant sees everything. (2) A paraphrase of an error is as good as the exact text. (3) A request should ask only for the fix. (4) Secrets in a file are safe because the chat is private.

**Instructional Rationale:** Judging each candidate against a stated purpose (a request the assistant can act on, without private data) makes the learner apply the chapter's three habits, and the four exclusions give the learner practice rejecting pieces that look helpful.

**Content:**

The scenario shown to the learner: a program that should add the torques of several small parts about a joint prints 0.02943 N·m for two identical parts of 20 g at 150 mm. The expected total is 0.05886 N·m. The learner is building a request for an assistant. The 10 candidates, in fixed order:

| # | Candidate piece of the request | Correct choice | Why (shown as feedback) |
|---|---|---|---|
| 1 | The exact text of the output or error message, copied from the Shell | Include | Exact text lets the assistant see what you see, and a paraphrase can drop the clue. |
| 2 | The six-line minimal failing example that still prints 0.02943 | Include | A short program is easier to read and keeps the bug in view. |
| 3 | What you expected (0.05886 N·m, twice 0.02943 N·m) and how you worked it out, next to what you got | Include | The assistant cannot know what is right without an expected value. |
| 4 | The Python version and where it runs (Python 3.11, Thonny, a laptop and not a Pico) | Include | Messages and available functions differ by version and by board. |
| 5 | What you already checked (one part alone gives the right torque) | Include | It narrows the search and stops the assistant from suggesting what you have ruled out. |
| 6 | A request for the cause of the bug and for a test to rerun after the fix | Include | A cause lets you judge the fix, and a test lets you check it. |
| 7 | Your memory of the message: "something about the total being wrong" | Leave out | A paraphrase loses the exact words that identify the problem. |
| 8 | The whole 300-line lab file, with the bug somewhere inside it | Leave out | It hides the bug among unrelated code and sends more of your work than needed. |
| 9 | Your lab's settings file, which contains an account password and an access key | Leave out | Passwords and keys never go into a chat, as Chapter 4 explained. |
| 10 | The instruction "make the error go away, any way you can" | Leave out | It invites a fix that silences the symptom, as in the warning above. |

After the learner judges all 10, the sim shows the request assembled from the six included pieces:

"I am running Python 3.11 in Thonny on my laptop, not on a Pico. This program should add the torque of several parts about a joint, but for two identical parts of 20 g at 150 mm it prints 0.02943 N*m. I expected 0.05886 N*m, which is twice the 0.02943 N*m of one part. [the six-line program] I already checked that one part alone gives 0.02943 N*m. What is the cause, what is your fix, and what test should I rerun?"

**Provenance:** Candidates 1 to 6 and 8 to 10 come from the chapter's section AI-Assisted Debugging and its worked example. Candidate 7 is written for this sim. The assembled request is written for this sim from the chapter's example request. The values 20 g, 150 mm, 0.02943 N·m, and 0.05886 N·m come from the chapter's worked examples.

**Rules:** A judgment is correct when it matches the Correct choice column. There are 6 Include and 4 Leave out items. The assembled request contains exactly the 6 included pieces regardless of the learner's choices, so the learner sees the correct final request. The score counts first commitments only.

**Learner Activity:**

1. The learner reads the scenario and candidate 1.
2. The learner chooses Include or Leave out and presses Commit.
3. The sim shows whether the choice was right and the Why sentence. The learner presses Next.
4. After candidate 10, the sim shows the count correct out of 10, each missed candidate with its correct choice and Why sentence, and the assembled request.

**Feedback:** Ten candidates, fixed order, one attempt each. Correct: "Correct: <choice>. <Why>". Incorrect: "Not quite: <choice>. <Why>". A running count "Correct: n of 10" is shown. The summary says "Mastery reached" when the count is 9 or more, and otherwise says "Re-read the section on AI-assisted debugging and try again"; trying again restarts at candidate 1.

**Starting State:** The scenario, candidate 1, two choices (Include and Leave out), and the question "Does this belong in the request?"

**Chapter Anchors:** The chapter's example request (Python 3.11, Thonny, laptop, 0.05886 expected, 0.02943 printed, minimal six-line program) and its three habits: send a minimal example, send expected and actual with units, and do not accept the fix on the assistant's word. The chapter also states that passwords and keys never go into a chat.
</details>

### Code Review Checklist

A **code review checklist** is a short fixed list of questions you ask about every piece of code you did not write, in the same order, so that a careless review does not skip the boring one that would have caught the bug. Pilots and shops use checklists for the same reason: most failures come from steps that were skipped, not steps that were hard.

Use these questions for any code an assistant gives you:

1. **Does it run?** Syntax errors and crashes come out here.
2. **Do the names exist?** Check every imported module and every function from a library against the documentation.
3. **What are the units?** Follow every number from input to output. Look for a unit change with no conversion.
4. **Does a known answer match?** Run at least one hand-worked test case that the wrong code would fail.
5. **What happens at the edges?** Try zero, one item, an empty list, and the largest and smallest sensible values.
6. **What does it assume?** Look for hidden assumptions such as g, a direction, or a horizontal arm, and compare them with your situation.
7. **Does anything hide failure?** Look for code that catches an error and carries on, or returns a default.
8. **What can it move or switch on?** If the code drives a motor, a servo, or a robot arm, nothing runs on the hardware until you have reviewed it and the emergency stop check from Chapter 16 is done.

**Worked example.** An assistant gives you a function that answers the Chapter 1 question: can the shoulder servo hold the marker, with torque at or below half the stall torque? It takes the mass in grams, the reach in millimeters, and the stall torque in N·m.

```python
def holds_marker(mass_g, reach_mm, stall_torque_nm):
    torque_nm = mass_g * 9.81 * reach_mm / 1000
    return torque_nm <= 0.5 * stall_torque_nm
```

The table records the review, with each finding from a run.

| Check | What was done | Finding |
|---|---|---|
| 1. Does it run? | Called `holds_marker(20, 150, 0.18)` | It runs and prints `False` |
| 2. Do the names exist? | Read for imports and library calls | None are used, so nothing to check |
| 3. Units | Followed `mass_g` into the formula | Grams are multiplied by 9.81 as if they were kilograms, so the torque is 1000 times too large; only the reach is divided by 1000 |
| 4. Known answer | Hand: 0.020 kg × 9.81 × 0.150 m = 0.02943 N·m, below the 0.09 N·m limit, so the answer should be `True` | The function returned `False`, so it fails |
| 5. Edges | Tried mass 0, mass 500 g, and a negative mass | Mass 0 gives `True`, which is right. Mass 500 g gives `False`, which is right by luck, because the 1000 times error is above the limit either way. A negative mass gives `True`, and nothing rejects it |
| 6. Assumptions | Read for assumptions | Static arm, horizontal reach, weight straight down, and a fixed g; none is stated in the code |
| 7. Hidden failure | Read for `try` blocks and defaults | None found |
| 8. Hardware | Read for pins and motion | None; the function only returns `True` or `False` |

The function has a unit bug that only check 4 found. Two of its tests passed, which is the reason check 4 asks for a hand-worked case the wrong code would fail. After dividing the mass by 1000 on the torque line, the same calls give `True` for 20 g, `False` for 500 g, and `True` for 0 g. The review also noted two improvements to ask for: the function should return the torque as well as the verdict so you can see the number, and it should reject a negative mass.

!!! mascot-celebration "You Can Test Code You Did Not Write"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now read a Python error message from the bottom up, tell a syntax, runtime, and logic error apart, shrink a failing program to a minimal example, and review an assistant's function with known-answer test cases and a checklist. That is the skill that makes an assistant's code something you can use instead of something you hope about.

## Key Takeaways

- A syntax error stops the program before it starts, a runtime error stops it on one line while it runs, and a logic error lets it finish with a wrong answer and no message.
- Read an error message from the bottom up: exception name and message, the code line, then the file and line. The failing line is where Python noticed the problem, and it may not be where the mistake is.
- Python's wording changes between versions, so read the idea of the message and not its exact text.
- A clean run is not evidence of a correct program. Only an answer you got another way, such as a hand calculation, can show a logic error.
- Ask an assistant for code with the language, where it runs, units in names, and example answers you worked out first. If the code is for a board, name the board.
- Read code by asking what goes in, what comes out, what each step does, and what it assumes. Test any line you are unsure of by running it alone.
- A function name that an assistant gives you may not exist. Check it against the library's documentation, for example with `dir(math)`.
- To debug, print the values at each step. Then shrink the program until it is a minimal failing example.
- A test case needs an expected value that was worked out independently, and it must be able to separate right code from wrong code. Include edge cases such as zero and an empty list.
- Give an assistant the exact error, a minimal example, your expected and actual values, and the version. Never include passwords or keys. Rerun all your tests on its fix, and ask for the cause.
- Review code with a checklist: it runs, names exist, units are consistent, a known answer matches, edges are tested, assumptions are stated, nothing hides failure, and nothing moves hardware before review.
