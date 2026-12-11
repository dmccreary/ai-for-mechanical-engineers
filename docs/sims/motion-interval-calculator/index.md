---
title: "Motion Interval Calculator"
description: "Calculate displacement, distance, average velocity, average speed, acceleration, and final velocity for eight one-dimensional motions, then watch the motion with velocity and acceleration arrows."
image: /sims/motion-interval-calculator/motion-interval-calculator.png
og:image: /sims/motion-interval-calculator/motion-interval-calculator.png
status: built
library: p5.js
bloom_level: Apply
---

# Motion Interval Calculator

<iframe src="main.html" width="100%" height="647px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/motion-interval-calculator/main.html" width="100%" height="647px" scrolling="no"></iframe>
```

## Description

Eight challenges describe a hand sliding along a rail, with +x to the right. The first three are about position and time: the hand moves out from x = 0.040 m to 0.190 m, comes back, and then both legs are treated as one round trip. The next four are about changing velocity, including the chapter's worked example of a hand that speeds up from rest at 0.90 m/s² for 0.20 s. The last challenge drops a pod from rest for 0.15 s, with up taken as positive and g = 9.81 m/s².

You type every requested value with its sign before anything moves. When you press **Check**, the motion plays in slow motion on a rail marked in meters. A blue arrow shows the velocity and an orange arrow shows the acceleration, both drawn to scale within each challenge, and a readout gives t, x, v, and a. In challenge 5 the two arrows point opposite ways: the hand still moves toward +x while its acceleration is negative.

A value counts as correct when it is within 2% of the model value, or within 0.005 of zero when the model value is zero, and it has the right sign. Each challenge allows two tries. The values are illustrative, and the legs of challenges 1 to 3 are drawn at constant velocity.

## How to Use

1. Read the situation and the question. Type each value below the drawing, with a minus sign where the quantity points toward −x or down.
2. Press **Check** or Enter. Watch the arrows and compare their directions with your signs. Press **Replay** to watch again.
3. If you were wrong, read the feedback, fix your values, and press **Check** once more. After a second wrong try the model values and the worked steps appear.
4. After the eighth challenge the summary shows your first-attempt count and the feedback for each challenge you did not get on the first try. Mastery is 7 of 8. Press **Try again** to start over.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate displacement, distance traveled, average velocity, average speed, acceleration, final velocity, and distance covered for eight one-dimensional hand motions, with each answer within 2% of the model value and with the correct sign.

**Time:** about 15 minutes.

**Activity:** Before each challenge, students write the sign they expect for every requested value and say why. After the motion plays, they mark any sign the arrows contradicted. Pairs then compare challenges 3, 5, and 7 and explain in one sentence each why a negative acceleration does not always mean slowing down.

**Check for understanding:**

- A hand moves out 0.150 m and back in 1.10 s. Why is its average speed 0.273 m/s while its average velocity is zero?
- In challenge 5 the hand is still moving toward +x. Why is its acceleration negative?
- In challenge 7 the acceleration is negative the whole time. When is the hand slowing down, and when is it speeding up?
- Why is the pod's final velocity negative but the distance it fell positive?

## References

- [Chapter 9: Displacement and Velocity](../../chapters/09-mechanics-models-ai/index.md#displacement-and-velocity)
- [Chapter 9: Acceleration](../../chapters/09-mechanics-models-ai/index.md#acceleration)
