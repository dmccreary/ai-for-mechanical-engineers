---
title: "Actuator Chain Fault Finder"
description: "Attribute nine servo and DC motor symptoms to the failing link in the command-to-motion chain and to a hardware, software, or assumption fault, using illustrative meter readings."
image: /sims/actuator-chain-fault-finder/actuator-chain-fault-finder.png
og:image: /sims/actuator-chain-fault-finder/actuator-chain-fault-finder.png
status: built
library: p5.js
bloom_level: Analyze
---

# Actuator Chain Fault Finder

<iframe src="main.html" width="100%" height="582px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/actuator-chain-fault-finder/main.html" width="100%" height="582px" scrolling="no"></iframe>
```

## Description

Every actuator in Chapter 12 sits at the end of the same six-link chain: **L1 Program**, **L2 Signal pin and wire**, **L3 Driver** (motor scenarios only), **L4 Supply**, **L5 Ground join**, and **L6 Actuator and load**. Nine scenarios, in fixed order, each give a symptom and a few meter readings. Six use a hobby servo on GP16 (pin 21) with a separate 5 V supply and a ground join to Pico pin 38. Three use a DC motor through a driver, with IN1 on GP18 (pin 24), IN2 on GP19 (pin 25), a separate 6 V motor supply, and a ground join to Pico pin 23.

For each scenario you name the failing link and the kind of fault:

- **Hardware:** wiring, power, ground, or a part
- **Software:** code logic or values
- **Assumption:** a belief about a part, the board, or the physics that is not true

The chapter's prediction for a working chain is shown above the readings. A meter on a PWM signal reads about the duty fraction times 3.3 V, so a 1.5 ms pulse every 20 ms reads 0.25 V (7.5% duty), a 2.5 ms pulse reads 0.41 V (12.5%), and 50% duty reads 1.65 V. All readings are illustrative. Several scenarios share the symptom "nothing moves", so the readings, not the symptom, have to point to the link.

## How to Use

1. Read the setup, the predicted readings for a working chain, and the meter readings.
2. Choose a failing link from the **Link** list and a kind of fault from the **Fault** list. The link you choose is highlighted on the chain. Press **Check**.
3. If either choice is wrong, the hint tells you which one. Change it and press **Check** again. Only a right first try counts toward the score.
4. After the answer appears, the failing link is marked in red on the chain. Press **Next scenario**.
5. After scenario 9 the summary shows your count out of 9 and the Why sentence for each scenario you missed. Mastery is 7 of 9. Press **Try again** to restart.

## Lesson Plan

**Learning objective** (Analyze): The learner will attribute each of nine servo and motor symptoms to the failing link in the command-to-motion chain and to a hardware, software, or assumption fault, using the supplied meter readings, in 7 of 9 scenarios.

**Time:** about 12 minutes.

**Activity:** Students work alone through the nine scenarios, writing for each one the first reading that disagrees with the chapter's prediction before they choose. In pairs, they then compare scenarios 1, 3, and 8, which all say "nothing moves", and write the single cheapest test that separates them. Finish by turning one scenario into the evidence-first prompt from the Hardware Fault Isolation section.

**Check for understanding:**

- Scenarios 1, 3, and 8 have the same symptom. Which reading separates each one from the others?
- In scenario 4 the code runs without an error and the meter reads exactly what the code commands. Why is the fault an assumption and not software?
- In scenario 7 the supply reads 6.0 V with the motor free. Why is that reading not enough to clear the supply?

## References

- [Chapter 12: Actuator](../../chapters/12-sensors-actuators/index.md#actuator)
- [Chapter 12: Servo Motor](../../chapters/12-sensors-actuators/index.md#servo-motor)
- [Chapter 12: Motor Driver](../../chapters/12-sensors-actuators/index.md#motor-driver)
- [Chapter 12: Hardware Fault Isolation](../../chapters/12-sensors-actuators/index.md#hardware-fault-isolation)
