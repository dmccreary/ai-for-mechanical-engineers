---
title: "Debug Request Builder"
description: "The learner will judge whether each of 10 candidate pieces of information belongs in a request to an assistant for help with a failing program, including the privacy exclusions, with at least 9 of 10 correct on the first attempt."
status: scaffold
library: p5.js
bloom_level: Evaluate
---

# Debug Request Builder



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 8: Errors, AI-Generated Code, and Debugging](../../chapters/08-errors-ai-code-debugging/index.md).

```text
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
```

## Related Resources

- [Chapter 8: Errors, AI-Generated Code, and Debugging](../../chapters/08-errors-ai-code-debugging/index.md)
