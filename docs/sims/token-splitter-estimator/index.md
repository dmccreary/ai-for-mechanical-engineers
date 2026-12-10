---
title: "Token Splitter and Estimator"
description: "The learner will estimate the token count of a text from its word count and content type, landing within 25% of the sim's displayed count for at least 4 of 5 passages."
status: scaffold
library: p5.js
bloom_level: Apply
---

# Token Splitter and Estimator



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 2: How AI Assistants Work and Where They Fail](../../chapters/02-how-ai-assistants-work/index.md).

```text
Type: microsim
**sim-id:** token-splitter-estimator<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** estimate<br/>
**Learning Objective:** The learner will estimate the token count of a text from its word count and content type, landing within 25% of the sim's displayed count for at least 4 of 5 passages.

**Prerequisites:** token, tokenizer, the three-quarters-of-a-word rule of thumb (all defined in the section "Token" above).

**Evidence of Mastery:** For each of 5 passages the learner commits an estimate before the sim reveals its count. An estimate is correct when it is within 25% of the displayed count. Mastery is 4 of 5 correct. Reading the revealed count without first committing an estimate is not evidence.

**Misconceptions:** (1) One token is one word. (2) Numbers and equations cost the same as plain words. (3) Token counts only matter for cost.

**Instructional Rationale:** Estimation is an Apply task. The learner uses a rule on new text and then sees how well it worked, which builds a feel for where the rule breaks, such as on code and numbers.

**Content:**

Five fixed passages, each shown with its word count: (1) a plain-English paragraph of 60 words, (2) a 60-word paragraph full of part numbers and units, (3) a six-line MicroPython snippet, (4) a short equation block with a worked calculation, (5) a 60-word paragraph in Spanish. Each passage has a precomputed illustrative token split and count stored in the sim. The sim labels these as "illustrative splits; real tokenizers differ."

**Learner Activity:**

1. The learner reads a passage and its word count and types an estimated token count.
2. The sim reveals the split as colored chips, the count, and the ratio of tokens to words.
3. After five passages a summary shows the ratio for each content type and the learner's score.

**Feedback:** "Within 25%: good estimate" or "Off by x%: this kind of text uses more tokens per word than prose." The summary lists which content types used the most tokens per word.

**Starting State:** The first passage and an empty estimate box.

**Chapter Anchors:** The 0.75 words-per-token rule, the 20% allowance for code and equations, and the sentence "The shoulder servo needs 0.0294 N·m" with its illustrative split.
```

## Related Resources

- [Chapter 2: How AI Assistants Work and Where They Fail](../../chapters/02-how-ai-assistants-work/index.md)
