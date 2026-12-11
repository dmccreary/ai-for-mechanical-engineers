---
title: "Limiting Case Probe"
description: "Choose limiting-case and special-value tests to decide which of two candidate formulas to keep for a voltage divider, an arm torque, and a pendulum period."
image: /sims/limiting-case-probe/limiting-case-probe.png
og:image: /sims/limiting-case-probe/limiting-case-probe.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Limiting Case Probe

<iframe src="main.html" width="100%" height="652px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/limiting-case-probe/main.html" width="100%" height="652px" scrolling="no"></iframe>
```

## Description

An assistant hands you a formula, and the number it gives looks sensible. This MicroSim asks you to test it before you keep it. Each of three scenarios shows two candidate formulas, labeled only Formula A and Formula B:

- the echo-line voltage divider, where one formula has the resistors swapped,
- the shoulder torque against arm angle, where one formula has the sine and cosine swapped,
- the period of a simple pendulum, where one formula has g and L swapped.

Each scenario offers four tests. A test states what must happen physically, such as 0 V when R2 is a wire, and then shows the value each formula gives, marked ✓ when it agrees and ✗ when it disagrees. Some tests separate the formulas. Others, such as equal resistors or an arm angle of 45°, give the same answer from both and cannot tell them apart. If you try to keep a formula after running only tests of that second kind, the sim tells you to choose a better test and does not accept the answer.

Every value is computed from the formula shown, with V_in = 5.0 V and R1 = 1.0 kΩ for the divider, 0.092 N·m horizontal torque for the arm, and g = 9.81 m/s² for the pendulum. The values are illustrative, for a teaching circuit, a teaching arm, and an ideal pendulum.

## How to Use

1. Read the scenario and the two formulas. Decide which tests could tell them apart before you press anything.
2. Press **Test 1** to **Test 4** to run tests. Each result stays in the table with what must happen and what each formula gives.
3. Press **Keep Formula A** or **Keep Formula B**. You get one try per scenario, and at least one test must have run.
4. Read the feedback. The table then shows every test, with a column that says whether the test separates the two formulas.
5. Press **Next scenario**. After the third scenario the summary lists your answers, the tests you ran, and whether your first test could separate the formulas. Three of three shows mastery. Press **Try again** to start over.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge which of two candidate formulas to keep in each of three scenarios, after choosing the limiting-case or special-value tests to run, with all three judgments correct.

**Time:** about 10 minutes.

**Activity:** Before pressing any button in a scenario, each student writes down the one test they expect to separate the formulas and the result it must give. They then run that test first. Afterward, pairs compare their first choices against the summary's "Your first test" line and discuss any first test that could not separate the formulas.

**Check for understanding:**

- Why does the test at 45° fail to catch a sine swapped for a cosine, while the test at 60° catches it?
- Equal resistors give 2.5 V from both divider formulas. What does that tell you about the formulas, and what does it not tell you?
- Formula B for the pendulum passes all four tests. Is it proved correct? What would you do next?

## References

- [Chapter 5: Limiting Case Check](../../chapters/05-verifying-ai-output/index.md#limiting-case-check)
- [Chapter 5: Special Value Check](../../chapters/05-verifying-ai-output/index.md#special-value-check)
- [Chapter 5: Checks on Reasoning](../../chapters/05-verifying-ai-output/index.md#checks-on-reasoning)
