---
title: "AI Circuit Advice Auditor"
description: "Judge ten statements of wiring and circuit advice, written in an assistant's style, as Accept or Reject, and name the fault in each rejected one using Ohm's law, power, and the Pico limits."
image: /sims/ai-circuit-advice-auditor/ai-circuit-advice-auditor.png
og:image: /sims/ai-circuit-advice-auditor/ai-circuit-advice-auditor.png
status: built
library: p5.js
bloom_level: Evaluate
---

# AI Circuit Advice Auditor

<iframe src="main.html" width="100%" height="592px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/ai-circuit-advice-auditor/main.html" width="100%" height="592px" scrolling="no"></iframe>
```

## Description

Ten statements of wiring and circuit advice appear one at a time in a chat bubble. They are examples written for this book in the style assistants use, not recordings of any product. Some are sound, and some sound just as confident while breaking a rule or getting the arithmetic wrong. For each one you decide whether you would power it.

The course rules for judging are shown with each statement: a Pico pin supplies 5 mA or less, no signal above 3.3 V on a pin, servos and motors get a separate supply with a shared ground, the two arm kits' supplies are never mixed, and every part stays below its power rating (a typical resistor is rated 1/4 W). A rejected statement has exactly one fault:

- **A:** Current too high
- **B:** Voltage too high for a pin
- **C:** Wrong, mixed, or missing supply
- **D:** Power rating exceeded
- **E:** Arithmetic error

The statements cover LED resistors of 100 Ω and 1 kΩ, an HC-SR04 echo line with and without a 2.2 kΩ and 3.3 kΩ divider, servo supplies, a resistor across 12 V, a current off by a factor of 10, a borrowed arm-kit adapter, and a continuity check. The key has 4 Accept and 6 Reject statements, so rejecting everything does not pass. A statement counts as correct only when the verdict and, for a Reject, the fault both match. A calculator row under the controls gives \( I = V/R \) and \( P = V^2/R \) for any voltage across a resistance.

## How to Use

1. Read the statement and the course rules, and use the calculator to check any number it gives.
2. Click **Accept** or **Reject**. For a Reject, choose the fault from the **Fault** list. Then press **Check**. Only this first answer is scored.
3. Read the feedback, which names the trap behind a wrong choice, then press **Next statement**.
4. After statement 10 the summary shows your count out of 10 and each statement you missed. Mastery is 8 of 10.
5. Press **Replay missed** for a second, unscored look at the ones you missed, or **Try again** to restart.

## Lesson Plan

**Learning objective** (Evaluate): The learner will judge ten statements from an assistant's wiring and circuit advice as accept or reject, and name the fault in each rejected statement, using Ohm's law, power, and the Pico voltage limits, in 8 of 10 statements.

**Time:** about 12 minutes.

**Activity:** Students judge all ten statements alone, writing the calculation behind each numeric statement before committing. In pairs, they then rewrite each rejected statement so it would be accepted, naming the rule or the corrected number, and compare their rewrites with the chapter's worked example in the AI Wiring Advice Check section.

**Check for understanding:**

- Statement 6 computes 0.44 W correctly. Why is it still rejected, and what resistor rating or resistance would fix it?
- Statement 7 says 2.27 mA. Which fault is that, and how does the "volts over kilohms gives milliamps" habit catch it?
- Why is "the plug fits" never evidence that two supplies match?

## References

- [Chapter 11: AI Wiring Advice Check](../../chapters/11-electricity-circuit-safety/index.md#ai-wiring-advice-check)
- [Chapter 11: Electrical Safety Check](../../chapters/11-electricity-circuit-safety/index.md#electrical-safety-check)
- [Chapter 11: LED Current Limiting Resistor](../../chapters/11-electricity-circuit-safety/index.md#led-current-limiting-resistor)
- [Chapter 11: Pico Voltage Limits](../../chapters/11-electricity-circuit-safety/index.md#pico-voltage-limits)
