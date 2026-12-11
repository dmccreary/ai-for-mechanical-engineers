# FAQ Quality Report

Generated: 2026-12-11

This report scores the [FAQ](../faq.md) against the faq-generator rubric. The chatbot export is in `faq-chatbot-training.json` in this folder, and the concepts the FAQ does not yet cover are listed in [FAQ Coverage Gaps](faq-coverage-gaps.md).

## Overall Statistics

- **Total Questions:** 120
- **Total Answer Words:** about 20,400 (prose only, not counting code and math)
- **Overall Quality Score:** 100/100 by the rubric (see the limitations section below)
- **Content Completeness Score:** 100/100
- **Concept Coverage:** 94% (293 of 311 learning graph concepts)

## Content Completeness

| Input | Finding | Score |
|---|---|---|
| Course description | Title, audience, prerequisites, topics, and Bloom's Taxonomy outcomes present; quality score 98 | 25/25 |
| Learning graph | 311 concepts, 499 dependency edges, valid DAG (no cycles) | 25/25 |
| Glossary | 311 terms (generated in a parallel session during this run) | 15/15 |
| Chapter content | 17 chapters, about 187,000 words | 20/20 |
| Concept coverage in chapters | All 311 concepts appear in a chapter's Concepts Covered table | 15/15 |
| **Total** | | **100/100** |

## Category Breakdown

| Category | Questions | Avg Words | Bloom Levels | With Examples | Linked |
|---|---|---|---|---|---|
| Getting Started | 14 | 146 | Remember 9, Understand 5 | 3 | 14 |
| Core Concepts | 34 | 163 | Remember 4, Understand 16, Apply 10, Analyze 4 | 26 | 34 |
| Technical Details | 29 | 163 | Remember 8, Understand 13, Apply 5, Analyze 3 | 26 | 29 |
| Common Challenges | 16 | 185 | Understand 5, Apply 6, Analyze 5 | 12 | 16 |
| Best Practices | 18 | 183 | Analyze 3, Apply 10, Evaluate 4, Create 1 | 16 | 18 |
| Advanced Topics | 9 | 206 | Analyze 2, Evaluate 4, Create 3 | 6 | 9 |

Difficulty: 40 easy, 63 medium, 17 hard. Answers grow longer and harder from Getting Started to Advanced Topics.

## Bloom's Taxonomy Distribution

| Level | Count | Actual | Target | Deviation |
|---|---|---|---|---|
| Remember | 21 | 17.5% | 20% | −2.5% ✓ |
| Understand | 39 | 32.5% | 30% | +2.5% ✓ |
| Apply | 31 | 25.8% | 25% | +0.8% ✓ |
| Analyze | 17 | 14.2% | 15% | −0.8% ✓ |
| Evaluate | 8 | 6.7% | 7% | −0.3% ✓ |
| Create | 4 | 3.3% | 3% | +0.3% ✓ |

Total absolute deviation: 7.2%. Bloom's Score: 25/25.

## Answer Quality Analysis

- **Examples:** 89/120 (74%). Target: 40%+ ✓
- **Links:** 120/120 (100%) link to at least one chapter or MicroSim page. Target: 60%+ ✓
- **Average Length:** 170 words (range 113 to 243). Target: 100–300 ✓
- **Complete Answers:** 120/120 ✓
- **Anchor links:** 0 ✓
- **Broken internal links:** 0 ✓

Answer Quality Score: 25/25

## Concept Coverage

293 of 311 concepts (94%) are named in at least one question or answer. Coverage Score: 30/30.

The 18 concepts not covered are listed with priorities in [FAQ Coverage Gaps](faq-coverage-gaps.md). The highest-impact gap is **Digital Output** (Concept Impact Score 55), followed by **Manufacturing Process** (14) and **Stress and Strain** (8).

## Organization Quality

- Logical categorization: ✓ six standard categories, in learning order
- Progressive difficulty: ✓ from 13 of 14 easy questions in Getting Started to 8 of 9 hard questions in Advanced Topics
- No duplicates: ✓ no question pair above 80% similarity
- Clear questions: ✓ every question is a full sentence ending in "?"

Organization Score: 20/20

## Overall Quality Score: 100/100

- Coverage: 30/30
- Bloom's Distribution: 25/25
- Answer Quality: 25/25
- Organization: 20/20

## Limitations of This Score

The rubric is saturated, so the score says less than it seems. Read these before relying on it:

1. **Coverage means "named," not "explained."** A concept counts as covered when its name, or a specific phrase for it, appears in the FAQ. Single-word concepts such as Force, Power, and Prompt are counted when they are mentioned, even where no answer is about them.
2. **Bloom levels and difficulty were assigned by the generator**, not rated by a second reader.
3. **Examples were detected by markup**: an answer counts as having one if it has a bold "Example" label or a code block.
4. **Reading level is a heuristic.** The estimated Flesch-Kincaid grade averages 7.7. Answers built mainly from bullet lists score falsely high, because a list item without a period reads as one long sentence. The top outlier, "What does this course not cover?" at 21.9, is a single bulleted list.
5. **Facts were checked against the chapters, not against outside sources.** The worked examples reuse the chapters' numbers (the 50 g pod, 0.092 N·m torque, 0.075 N·m limit, servo pulse range, divider values). A few illustrative values are new to the FAQ and should get an author's glance: the classroom-air Fermi estimate, the caliper uncertainty example, the hypothetical 0.5 W servo draw, the sample verification report table, and the 100 vs 98 rpm plot example.

## Recommendations

### High Priority

1. Add a question on **Digital Output** and **Time Delay** together, for example "How do I switch a pin on and off, and why does `time.sleep()` make my Pico miss a button press?"
2. Have the author review the illustrative values listed in limitation 5.

### Medium Priority

1. Add a question on **Multimodal Input** and **Image Understanding Limits**, such as "Can I give an assistant a photo of my circuit or part?"
2. Add a question on **Stress and Strain**, linked to the existing factor of safety answer.
3. Add a question on the **Verification Log**, which the FAQ mentions only indirectly.
4. Getting Started has examples in only 3 of 14 answers. That suits overview questions, but one or two more concrete examples would help.

### Low Priority

1. Cover the Chapter 12 sensors not yet named (onboard temperature sensor, accelerometer) and the feedback control idea.
2. Cover the Chapter 15 manufacturing terms (parametric model, dimensional tolerance, bill of materials).
3. Re-run this report after the glossary is reviewed, and align any FAQ wording that differs from a final glossary definition.

## Suggested Additional Questions

1. "How do I turn a pin on and off from MicroPython?" (Technical Details: Digital Output)
2. "Why does `time.sleep()` make my program miss button presses?" (Common Challenges: Time Delay, Millisecond Timing)
3. "Can I give an assistant a photo of my circuit or part?" (Core Concepts: Multimodal Input, Image Understanding Limits)
4. "What are stress and strain?" (Technical Details: Stress and Strain)
5. "What goes in a verification log?" (Best Practices: Verification Log)
6. "How does the manufacturing process change a design?" (Best Practices: Manufacturing Process, Dimensional Tolerance)
7. "What is I2C, and how do I find a sensor on the bus?" (Technical Details: I2C Bus)
8. "How should I ask an assistant to set up a mechanics problem?" (Best Practices: AI-Assisted Problem Setup)
9. "How do I get an assistant to explain code line by line?" (Best Practices: Line-by-Line Explanation)
10. "What makes a good technical presentation?" (Best Practices: Technical Presentation)
