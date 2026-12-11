---
title: "Vector Component Resolver"
description: "Label eight quantities as scalar or vector, then resolve vectors into x and z components and add two vectors by components, with each answer checked against a drawing."
image: /sims/vector-component-resolver/vector-component-resolver.png
og:image: /sims/vector-component-resolver/vector-component-resolver.png
status: built
library: p5.js
bloom_level: Apply
---

# Vector Component Resolver

<iframe src="main.html" width="100%" height="627px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/vector-component-resolver/main.html" width="100%" height="627px" scrolling="no"></iframe>
```

## Description

Part A is a short warm-up. Eight quantities from the chapter appear one at a time, such as the pod's mass of 0.050 kg and its weight of 0.49 N straight down. You label each one scalar or vector and read why at once. The warm-up is practice and is not scored.

Part B has six scored challenges in a fixed order. The first three ask you to resolve one vector into its components: the 2.0 N string pull at 30°, the hand's velocity of 0.18 m/s at 120°, and the pod's weight of 0.49 N at 270°. The last three ask you to add two vectors by components: the two 0.10 m arm links at 30° and 90°, forces of 3.0 N and 4.0 N at right angles, and two 5.0 N forces pointing opposite ways. Angles are measured counterclockwise from +x, with x to the right and z up.

Nothing is drawn until you press **Check**. Then the plot shows the given vectors in gray (tip to tail when there are two), your (x, z) answer as a thick orange arrow, and, once the challenge is finished, the model answer in blue. Dashed legs show the components. A sign error puts your arrow in the wrong quadrant, and swapped sine and cosine tilts it the wrong way, so the picture shows the mistake as well as the score.

A value counts as correct when it is within 2% of the given vector's magnitude (the larger one, for a sum) and has the right sign. A direction must be within 1°. Each challenge allows two tries. All values are illustrative.

## How to Use

1. In Part A, read the quantity and press **Scalar** or **Vector**. Read the reason, then press **Next quantity**.
2. In Part B, read the challenge and type every value below the plot, with its sign. Press **Check** or Enter.
3. Compare your orange arrow with the gray given vectors. If you were wrong, read the feedback, fix your values, and press **Check** once more. After a second wrong try the model values and worked steps appear.
4. After the sixth challenge the summary shows your first-attempt count and the feedback for each challenge you did not get on the first try. Mastery is 5 of 6. Press **Try the challenges again** to repeat Part B.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate the x and z components of a vector and the components, magnitude, and direction of the sum of two vectors for six challenge cases, with each answer within 2% of the model value.

**Time:** about 15 minutes.

**Activity:** Students sketch each vector on paper and predict the signs of its components before typing any number. They then work the six challenges alone. In pairs, students compare the challenges they missed and explain the mistake using the plot: which quadrant the arrow landed in, and why.

**Check for understanding:**

- Without a calculator, which component of a 2.0 N force at 30° is larger, and how do you know?
- The hand's velocity is 0.18 m/s at 120°. What does the negative x component tell you about the motion?
- Two links of 0.10 m each give a hand distance of 0.1732 m, not 0.20 m. When would adding the lengths give the right answer?
- Why does the sum of two 5.0 N forces at 0° and 180° have no direction?

## References

- [Chapter 9: Scalar and Vector](../../chapters/09-mechanics-models-ai/index.md#scalar-and-vector)
- [Chapter 9: Vector Components](../../chapters/09-mechanics-models-ai/index.md#vector-components)
