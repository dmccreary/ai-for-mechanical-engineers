---
title: "Source Trail Ranker"
description: "Sort twelve sources in three scenarios into Settles it, Confirm first, or Lead only, by how far each can be trusted for a stated engineering claim."
image: /sims/source-trail-ranker/source-trail-ranker.png
og:image: /sims/source-trail-ranker/source-trail-ranker.png
status: built
library: p5.js
bloom_level: Evaluate
---

# Source Trail Ranker

<iframe src="main.html" width="100%" height="607px" scrolling="no"></iframe>

[Run MicroSim in Fullscreen](main.html){ .md-button .md-button--primary }

To embed this MicroSim in another page:

```html
<iframe src="https://dmccreary.github.io/ai-for-mechanical-engineers/sims/source-trail-ranker/main.html" width="100%" height="607px" scrolling="no"></iframe>
```

## Description

How far you can trust a source depends on the claim you need it for. This MicroSim gives you three claims: the maximum supply voltage of the lab's SV-9 servo (an illustrative part), the tip deflection formula for an end-loaded cantilever, and the echo-pin voltage of the lab's HC-SR04 module at 5 V. Each claim comes with four sources that look alike at first glance, such as a maker's data sheet beside a distributor's copy, or lecture slides beside a handbook table.

You place every source in one of three bins, and each bin says what you may do with the source:

- **Settles it:** you may use the source's value for this claim.
- **Confirm first:** use it after checking it against a primary source or a measurement.
- **Lead only:** use it to find where to look, not as evidence.

The chapter's four questions of source reliability decide each placement: accountability, closeness, conditions and version, and traceability. The key has 3 sources that settle it, 4 to confirm first, and 5 leads. Whatever the bins say, the lab rule holds: a 5 V signal never goes to a Pico pin without the divider. All sources are illustrative.

## How to Use

1. Read the claim and the four source cards.
2. Use the four selects below the drawing to place each source in a bin. Each card shows its current bin, and you can change a placement until you check.
3. Press **Check** once all four are placed. The scenario locks, the selects close, and each card shows the key bin and the reason.
4. Press **Next scenario**. After the third scenario the summary shows your score out of 12, the count for each bin, and every source you misplaced with its reason. Ten of twelve shows mastery. Press **Try again** to start over.

## Lesson Plan

**Learning objective** (Evaluate): The learner will assess twelve sources across three scenarios by placing each in one of three bins (settles it, confirm first, lead only), with at least 10 of 12 placed correctly on the first attempt.

**Time:** about 10 minutes.

**Activity:** Before pressing Check in each scenario, students write one of the four reliability questions next to each placement, the one that decided it. After the summary, pairs compare their misplaced sources and name the question they skipped.

**Check for understanding:**

- An assistant gives 7.2 V for the SV-9, and the data sheet also says 7.2 V. Why is the assistant reply still only a lead?
- Why does a distributor's listing that names the data sheet revision rank above a seller's copy that does not name the maker?
- The Learning MicroPython book is trustworthy. Why does it still not settle the voltage on your own module's echo pin?

## References

- [Chapter 5: Source Reliability](../../chapters/05-verifying-ai-output/index.md#source-reliability)
- [Chapter 5: Primary Source](../../chapters/05-verifying-ai-output/index.md#primary-source)
- [Chapter 5: Engineering Handbook](../../chapters/05-verifying-ai-output/index.md#engineering-handbook)
- [Chapter 5: Datasheet](../../chapters/05-verifying-ai-output/index.md#datasheet)
