# FAQ Coverage Gaps

Generated: 2026-12-11

These 18 of the learning graph's 311 concepts are not named anywhere in the [FAQ](../faq.md). Priority follows each concept's Concept Impact Score (CIS), which counts how much of the graph depends on it, directly or transitively. See the [FAQ Quality Report](faq-quality-report.md) for how coverage was measured.

## Critical Gaps (High Priority)

High-impact concepts that other concepts build on:

1. **Digital Output** (Chapter 10)
    - CIS: 55, with 5 direct dependents
    - Category: Technical Details
    - Suggested question: "How do I turn a pin on and off from MicroPython?"

## Medium Priority Gaps

Concepts with a moderate number of dependents:

1. **Manufacturing Process** (Chapter 15)
    - CIS: 14, with 4 direct dependents
    - Category: Best Practices
    - Suggested question: "How does the manufacturing process change a design?"
2. **Stress and Strain** (Chapter 9)
    - CIS: 8, with 3 direct dependents
    - Category: Technical Details
    - Suggested question: "What are stress and strain, and how do they set a factor of safety?"
3. **Time Delay** (Chapter 10)
    - CIS: 6, with 2 direct dependents
    - Category: Common Challenges
    - Suggested question: "Why does `time.sleep()` make my program miss button presses?"
4. **Multimodal Input** (Chapter 2)
    - CIS: 5, with 2 direct dependents
    - Category: Core Concepts
    - Suggested question: "Can I give an assistant a photo of my circuit or part?"
5. **Print Statement** (Chapter 7)
    - CIS: 5, with 1 direct dependent
    - Category: Technical Details
    - Suggested question: "How do I print a value with its unit in Python?"

## Low Priority Gaps

Leaf or near-leaf concepts:

1. **Image Understanding Limits** (Chapter 2): pair with Multimodal Input above.
2. **Verification Log** (Chapter 5): "What goes in a verification log?"
3. **I2C Bus** (Chapter 10): "What is I2C, and how do I find a sensor on the bus?"
4. **Technical Presentation** (Chapter 17): "What makes a good technical presentation?"
5. **AI-Assisted Problem Setup** (Chapter 9): "How should I ask an assistant to set up a mechanics problem?"
6. **Line-by-Line Explanation** (Chapter 8): "How do I get an assistant to explain code line by line?"
7. **Onboard Temperature Sensor** (Chapter 12): "How accurate is the Pico's built-in temperature sensor?"
8. **Accelerometer** (Chapter 12): "How does an accelerometer measure tilt?"
9. **Feedback Control Idea** (Chapter 12): "What is feedback control?"
10. **Parametric Model** (Chapter 15): "What is a parametric CAD model?"
11. **Dimensional Tolerance** (Chapter 15): "What is a dimensional tolerance?"
12. **Bill of Materials** (Chapter 15): "What goes in a bill of materials?"

## Recommendations

1. Add the critical gap, **Digital Output**, in the next FAQ update. One question on switching a pin can also cover **Time Delay**.
2. Add the five medium-priority concepts. Several pair naturally: Multimodal Input with Image Understanding Limits, and Stress and Strain with the existing factor of safety answer.
3. Address the low-priority gaps when the FAQ is next regenerated, or leave them to the glossary, which defines every one of them.
