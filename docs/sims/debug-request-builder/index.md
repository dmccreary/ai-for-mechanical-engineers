---
title: "Debug Request Builder"
description: "Judge whether each of ten candidate pieces belongs in a request to an AI assistant for help with a failing program, including what to leave out for privacy, then see the finished request."
image: /sims/debug-request-builder/debug-request-builder.png
og:image: /sims/debug-request-builder/debug-request-builder.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Debug Request Builder

<iframe src="main.html" width="100%" height="502px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/debug-request-builder/main.html" width="100%" height="502px" scrolling="no"></iframe>
```

## Description

The scenario is the chapter's torque bug. A function that should add the torques of several parts about a joint prints 0.02943 N·m for two identical parts of 20 g at 150 mm, where the right total is 0.05886 N·m. You are writing a request to an assistant for help.

Ten candidate pieces of that request appear one at a time. For each one you judge **Include** or **Leave out** before the reason is shown. Six belong: the exact output, the minimal failing example, the expected value with how you worked it out, the Python version and where it runs, what you already checked, and a request for the cause and a test. Four do not, even though some look helpful: a paraphrase of the message, the whole 300-line lab file, a settings file holding a password and an access key, and an instruction to make the error go away any way the assistant can.

After the tenth candidate, the summary shows the request built from the six pieces that belong, including the six-line minimal failing example. Python 3.11 prints 0.02943 for that program.

## How to Use

1. Read the scenario and the candidate piece.
2. Ask two questions: will the assistant need it to find the cause, and is it safe to share?
3. Click **Include** or **Leave out**, then press **Commit**. You get one try per candidate. Read the reason, then press **Next candidate**.
4. After candidate 10, the summary shows your count out of 10, each candidate you missed, and the finished request. Mastery is 9 of 10. Press **Try again** to start again at candidate 1.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge whether each of 10 candidate pieces of information belongs in a request to an assistant for help with a failing program, including the privacy exclusions, with at least 9 of 10 correct on the first attempt.

**Time:** about 10 minutes.

**Activity:** Students judge all ten candidates alone. In pairs, they then take a bug from their own recent work and write a request with the same six parts. The partner checks it against the list and marks anything private that must come out before it is sent.

**Check for understanding:**

- Why is the exact text of a message better than your memory of it, even when you remember the gist?
- The whole lab file contains the bug. Why is it still a worse choice than the six-line example?
- What could go wrong if you ask the assistant to "make the error go away, any way you can"?

## References

- [Chapter 8: AI-Assisted Debugging](../../chapters/08-errors-ai-code-debugging/index.md#ai-assisted-debugging)
- [Chapter 8: Minimal Failing Example](../../chapters/08-errors-ai-code-debugging/index.md#minimal-failing-example)
- [Chapter 8: Error Message Reading](../../chapters/08-errors-ai-code-debugging/index.md#error-message-reading)
