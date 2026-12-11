---
title: "Sled Acceleration Predictor"
description: "Calculate the normal force, friction force, and acceleration of a 0.50 kg sled pulled by a string at an angle, then release it and compare your numbers with the labeled free-body diagram."
image: /sims/sled-acceleration-predictor/sled-acceleration-predictor.png
og:image: /sims/sled-acceleration-predictor/sled-acceleration-predictor.png
status: built
library: p5.js
bloom_level: Apply
---

# Sled Acceleration Predictor

<iframe src="main.html" width="100%" height="652px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/sled-acceleration-predictor/main.html" width="100%" height="652px" scrolling="no"></iframe>
```

## Description

A 0.50 kg sled sits on a bench, and a string pulls it with force F at angle θ above horizontal. Its weight is 4.905 N with g = 9.81 m/s². Each of six challenges gives F, θ, and the friction coefficient μ. You type the normal force N, the size of the friction force f, and the acceleration a before the sled moves. Challenge 1 is the chapter's worked example: 2.0 N at 30° with μ = 0.30 gives N = 3.905 N, f = 1.17 N, and a = 1.12 m/s².

At the start the free-body diagram shows only the weight and the pull, drawn to scale. When you press **Check**, the normal force and friction arrows appear with their model values, dashed lines show the pull's x and z parts, and the sled is released. It slides along the bench in real time with a readout of t, x, and v, and stops after 0.50 m or 1.5 s. Whenever θ is above 0, the normal arrow is shorter than the weight arrow, because the string lifts part of the sled's weight. In challenge 5 the pull's x part is smaller than μN, so the sled stays put and friction only matches the pull.

Each value counts as correct within ±0.05 of the model value. The model uses one coefficient μ for both sliding and not sliding, as the chapter does. After the six challenges, free exploration unlocks. Sliders for F (0 to 5.0 N), θ (0 to 60°), and μ (0.05 to 0.50) update the arrows, N, f, and a at once.

## How to Use

1. Read F, θ, and μ. Work the vertical balance for N, then the friction, then the horizontal balance for a.
2. Type N and f in newtons and a in m/s² (positive toward +x), then press **Check** or Enter. Press **Replay** to release the sled again.
3. If you were wrong, read the feedback, fix your values, and press **Check** once more. After a second wrong try the model values appear.
4. After the sixth challenge the summary shows your first-attempt count. Mastery is 5 of 6. Press **Free exploration** to try your own values, or **Try again** to repeat the challenges.

## Lesson Plan

**Learning objective** (Apply): The learner will calculate the normal force, the friction force, and the acceleration of a 0.50 kg sled pulled by a string, for six combinations of pull force, pull angle, and friction coefficient, with each value within 0.05 of the model value.

**Time:** about 15 minutes.

**Activity:** Students draw the free-body diagram and write the force table for each challenge on paper before typing anything. After each release they compare the arrows with their diagram. In free exploration, pairs keep F = 2.0 N and μ = 0.30 and find which of 0°, 15°, 30°, 45°, and 60° gives the largest acceleration, then explain why the steepest pull is not the best.

**Check for understanding:**

- Why is N less than the sled's weight in challenge 1 but equal to it in challenge 2?
- In challenge 5, why is the friction force 1.30 N and not μN = 2.08 N?
- A classmate uses N = mg in challenge 1 and gets 0.52 m/s². Which step of the setup went wrong?
- With no friction the sled in challenge 1 would accelerate at 3.46 m/s². Why is that a useful check on 1.12 m/s²?

## References

- [Chapter 9: Friction](../../chapters/09-mechanics-models-ai/index.md#friction)
- [Chapter 9: Free-Body Diagram](../../chapters/09-mechanics-models-ai/index.md#free-body-diagram)
- [Chapter 9: Newton's Second Law](../../chapters/09-mechanics-models-ai/index.md#newtons-second-law)
