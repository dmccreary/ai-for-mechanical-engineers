---
title: "Function Call Tracer"
description: "Calculate the value each of 8 Python function calls returns, then judge whether the result makes sense against a hand expectation, before the sim reveals the answer."
image: /sims/function-call-tracer/function-call-tracer.png
og:image: /sims/function-call-tracer/function-call-tracer.png
status: built
library: p5.js
bloom_level: Apply
---

# Function Call Tracer

<iframe src="main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/function-call-tracer/main.html" width="100%" height="627px" scrolling="no"></iframe>
```

## Description

Three Python functions stay on screen: `joint_torque_nm(mass_kg, distance_m)`, `stress_pa(force_n, area_m2)`, and `mm_to_m(length_mm)`. Eight calls follow, one at a time. For each one you work out the number the call returns, by putting each argument into its parameter, and then judge whether that number makes sense against a hand expectation: about 0.03 N·m for the chapter's 20 g marker at 150 mm, and about 5 MPa for an illustrative 1000 N on 0.0002 m².

Six calls give sensible results and two do not, and Python raises no error for either. One passes a distance in millimeters to a parameter that expects meters, and the other swaps the force and the area in the stress function. Among the sound calls, one uses keyword arguments in a different order, which is allowed, and the last nests one function call inside another.

After you check, the sim shows the value the call returns exactly as Python 3 prints it, for example `29.430000000000003` and `2.0000000000000002e-07`, with a one-sentence reason. A typed number counts when it is within 1% of the returned value; `2e-7`, `0.0000002`, and `5,000,000` are all accepted forms.

## How to Use

1. Read the definitions and the call. Type the number the call returns in the **Returns** box.
2. Choose **Makes sense** or **Does not make sense**, comparing the number with the hand expectation.
3. Press **Check**. You get one try per call. Read the returned value and the reason, then press **Next call**.
4. After call 8 the summary shows your count of correct numbers and correct judgments, and lists each missed call. Mastery is 7 of 8 for both. Press **Try again** to restart at call 1.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate the value returned by each of 8 function calls and judge whether each result makes sense, with at least 7 of 8 values within 1% and at least 7 of 8 judgments correct on the first attempt.

**Time:** about 10 minutes.

**Activity:** Students trace the eight calls alone, writing which parameter receives each argument before calculating. In pairs, they compare calls 3 and 6 and write one sentence for each explaining why Python did not stop the mistake. Each pair then types the three functions into Thonny, runs calls 3 and 6, and rewrites each so that it gives a sensible answer.

**Check for understanding:**

- Why does `joint_torque_nm(0.020, 150)` return a number instead of an error, and how does the parameter name warn you?
- Swapping the two arguments of `joint_torque_nm` gives the same torque, but swapping those of `stress_pa` does not. Why?
- In `joint_torque_nm(0.020, mm_to_m(150))`, which call runs first, and what value does `distance_m` receive?

## References

- [Chapter 7: Function](../../chapters/07-python-fundamentals/index.md#function)
- [Chapter 7: Variable](../../chapters/07-python-fundamentals/index.md#variable)
