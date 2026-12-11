---
title: "Test Prediction Bench"
description: "Judge whether each of 15 test cases on three short Python functions will pass or fail, by working each call through the code before seeing what Python returns."
image: /sims/test-prediction-bench/test-prediction-bench.png
og:image: /sims/test-prediction-bench/test-prediction-bench.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Test Prediction Bench

<iframe src="main.html" width="100%" height="572px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/test-prediction-bench/main.html" width="100%" height="572px" scrolling="no"></iframe>
```

## Description

Three short Python functions from the chapter each get five test cases. For every test, the sim shows the function, the test call, and the expected value worked out by hand. You judge whether the test will pass or fail before the sim reveals what Python 3.11 actually returned.

- **Function 1**, `total_torque_nm`, adds the torque of several parts about a joint. It is the chapter's print-debugging example.
- **Function 2**, `holds_marker`, decides whether a servo can hold the marker from Chapter 1, using a limit of half the stall torque.
- **Function 3**, `pin_area_m2`, is the corrected pin area from the Logic Error section.

The sim does not say which functions are buggy. Two of them are, and most of their tests pass anyway: a single item, a zero input, or a load far above the limit gives the same answer from the wrong code as from the right code. The summary names the tests in each function that could tell the bug from correct code, which is the chapter's point that a test is only useful if the wrong code would give a different answer.

A test passes when the output is within 1% of the expected value (within 1e-9 when the expected value is 0), or when a True or False output matches the expected True or False. A test that raises an error fails. Every actual output is what Python 3.11 printed for the call, including the floating-point noise in 0.019620000000000002. The values 20 g, 150 mm, 0.18 N·m, and 2 mm are illustrative values from Chapter 1.

## How to Use

1. Read the function and what it should return, then read the test call and the expected value.
2. Work the call through the code by hand, in the units the code actually uses.
3. Click **Pass** or **Fail**, then press **Commit**. You get one try per test. Read the actual output and the reason, then press **Next test**.
4. After test 15, the summary shows your count out of 15, the tests that could catch each bug, and each test you missed with its actual output. Mastery is 12 of 15. Press **Try again** to start again at test 1.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge whether each of 15 test cases, applied to 3 short functions, will pass or fail, by reading each function and comparing its code with the hand-worked expected value, with at least 12 of 15 judgments correct on the first attempt.

**Time:** about 15 minutes.

**Activity:** Students judge all 15 tests alone. In pairs, they then write one new test for `holds_marker` that the bug would fail, with the expected value worked out by hand, and run it in Thonny against the buggy function and against a fixed version that divides the mass by 1000.

**Check for understanding:**

- Four of the five tests on `holds_marker` pass. Why does that not show that the function is correct?
- Why does a test with one payload pass on `total_torque_nm` even though the function has a bug?
- What makes test 6 able to catch the unit bug when test 10, with a heavier mass, cannot?

## References

- [Chapter 8: Test Case](../../chapters/08-errors-ai-code-debugging/index.md#test-case)
- [Chapter 8: Print Debugging](../../chapters/08-errors-ai-code-debugging/index.md#print-debugging)
- [Chapter 8: Minimal Failing Example](../../chapters/08-errors-ai-code-debugging/index.md#minimal-failing-example)
- [Chapter 8: Logic Error](../../chapters/08-errors-ai-code-debugging/index.md#logic-error)
