---
title: "Decomposition Dependency Builder"
description: "The learner will organize 6 subproblems of the sensor-pod arm task into four rounds by their dependencies, placing at least 5 of the 6 in the correct round."
status: scaffold
library: p5.js
bloom_level: Analyze
---

# Decomposition Dependency Builder



<iframe src="main.html" width="100%" height="600"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

## Specification

The full specification below is extracted from
[Chapter 3: Framing Engineering Problems and Writing Prompts](../../chapters/03-framing-problems-prompts/index.md).

```text
Type: microsim
**sim-id:** decomposition-dependency-builder<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** organize<br/>
**Learning Objective:** The learner will organize 6 subproblems of the sensor-pod arm task into four rounds by their dependencies, placing at least 5 of the 6 in the correct round.

**Prerequisites:** problem decomposition, subproblem, interface, dependency order, round (all defined in the section "Problem Decomposition" above).

**Evidence of Mastery:** For each of the 6 subproblems the learner commits a round number from 1 to 4 before the correct round is shown. A placement is correct when it equals the Round column in Content. Mastery is 5 of 6 correct on the first commit. Dragging a subproblem between rounds before committing is exploration and is not evidence.

**Misconceptions:** (1) Subproblems should be solved in the order they are written. (2) A subproblem that needs two answers can go in the same round as one of them. (3) Everything depends on everything.

**Instructional Rationale:** Analyze-level organization means finding the structure of how parts depend on each other. Placing items into rounds forces the learner to read each "needs" link and apply the round rule, which is the reasoning that decomposition teaches.

**Content:**

The task shown: "Will the Pico-controlled arm hold the sensor pod at a set angle?" The learner sees the six subproblems below with their "Needs" lists, and four rounds numbered 1 to 4.

| ID | Subproblem | Needs | Round | Why (shown as feedback) |
|---|---|---|---|---|
| S1 | Calculate the torque the shoulder needs to hold the pod and link with the arm horizontal | Nothing | 1 | It uses only the givens, so it can start at once. |
| S2 | Read the servo data sheet for stall torque, supply voltage, and stall current | Nothing | 1 | It needs no other answer, so it runs in the same round as S1. |
| S3 | Compare the calculated torque with the requirement of half the stall torque, and decide pass or fail | S1, S2 | 2 | It needs the torque from S1 and the stall torque from S2, both round 1. |
| S4 | Choose a separate servo supply that matches the data sheet voltage and shares ground with the Pico | S2 | 2 | It needs only the voltage and current from S2, so it is one round after S2. |
| S5 | Write and run the Pico program that moves the servo to the held angle | S3, S4 | 3 | It needs the pass decision from S3 and the supply and wiring from S4, both round 2. |
| S6 | Measure the torque the real arm holds and compare it with the calculated value | S1, S5 | 4 | It needs the calculated torque from S1 and the working arm from S5, which is round 3. |

**Provenance:** The six subproblems and their "Needs" lists come from the chapter's worked example in the section "Problem Decomposition".

**Rules:** The round of a subproblem is 1 if its Needs is "Nothing", and otherwise 1 plus the largest round among the subproblems it needs. The rounds in the table follow this rule. A placement is correct when it equals the Round column. After all six are committed, the sim shows that S1 and S2 can be done at the same time.

**Learner Activity:**

1. The learner reads S1 with its Needs list and places it in a round from 1 to 4, then presses Commit.
2. The sim shows whether the round is correct and the Why sentence, and the next subproblem appears. S1 to S6 are shown in order.
3. After the sixth, the sim draws the six subproblems in their rounds with arrows from each needed answer, and highlights the two that can run in parallel.
4. The learner can then move any subproblem to see which later ones lose their inputs, which shows why order matters.

**Feedback:** Six subproblems, fixed order, one attempt each. Correct: "Correct: round <n>. <Why>". Incorrect: "Not quite: round <n>. <Why>". A running count "Correct: n of 6" is shown. The summary says "Mastery reached" when the count is 5 or more, and otherwise restates the round rule with "Try again". Trying again restarts at S1.

**Starting State:** S1 and the four empty rounds, with the question "Which round can this subproblem first be solved in?"

**Chapter Anchors:** Six subproblems, four rounds, S1 and S2 in round 1, S3 and S4 in round 2, S5 in round 3, S6 in round 4.
```

## Related Resources

- [Chapter 3: Framing Engineering Problems and Writing Prompts](../../chapters/03-framing-problems-prompts/index.md)
