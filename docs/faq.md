# AI for Mechanical Engineers FAQ

This page answers the questions students most often ask about the course, its tools, and its central habit of checking every AI answer. Questions are grouped from getting started through advanced topics. Each answer links to the chapter where the idea is taught in full.

## Getting Started Questions

### What is AI for Mechanical Engineers about?

This course teaches first-year mechanical engineering students to use artificial intelligence to become better engineers, not just faster ones. You will use AI assistants to understand concepts, set up and check calculations, write code, plan experiments, explore designs, and communicate results. Through all of it, you keep responsibility for every answer you submit.

The central habit is a five-step loop: **predict, ask, check, measure, explain**. You make your own estimate, ask an assistant for help, check the reply with units, physics, and independent sources, measure the real system with a Raspberry Pi Pico where you can, and explain any difference. An AI answer is treated as a claim to be tested, never as a result.

The 17 chapters move from engineering basics and how assistants work, through verification, Python, and the Pico, to measurement, design, robot arm safety, and a four-week team capstone. The [course description](course-description.md) lists every topic and learning outcome.

### Who is this textbook written for?

The book is written for first-year college students in mechanical engineering. It also serves students in related engineering majors, and instructors who want to add responsible AI use to an introductory engineering course.

The writing assumes you are new to three things at once: programming, electronics, and AI tools. Explanations are short, every new idea gets a worked example with real numbers, and most sections include an interactive MicroSim. For example, [Chapter 7](chapters/07-python-fundamentals/index.md) starts Python from "what is a computer program?" and [Chapter 11](chapters/11-electricity-circuit-safety/index.md) starts electricity from "a voltage is always between two points."

If you are an instructor, the [course description](course-description.md) gives the format, the lab equipment list, and the outcomes in Bloom's Taxonomy form.

### What background do I need before starting?

You need high school algebra and trigonometry. High school physics helps but is not required, and most students take Calculus I at the same time.

You do **not** need any prior experience with programming, electronics, or AI tools. The book teaches Python from scratch in [Chapter 7](chapters/07-python-fundamentals/index.md), MicroPython on the Pico in [Chapter 10](chapters/10-pico-micropython/index.md), and the electricity needed for safe lab work in [Chapter 11](chapters/11-electricity-circuit-safety/index.md).

Trigonometry is the skill most worth refreshing. Sine and cosine appear when you split a force into components in [Chapter 9](chapters/09-mechanics-models-ai/index.md) and when you predict where a two-joint arm's hand will be in [Chapter 16](chapters/16-robot-arms-safe-ai/index.md). If you can find the horizontal side of a right triangle from its hypotenuse and angle, you are ready.

### How is the course organized over a semester?

The course runs one semester of 15 weeks for 3 credits. Each week has a reading with interactive MicroSims and a lab with a Raspberry Pi Pico board. The last four weeks hold a team design project.

The 17 chapters fall into six groups:

- **Foundations (Chapters 1–6):** engineering and units, how AI assistants work, framing problems and prompts, context and privacy, verifying AI output, and learning with integrity.
- **Programming (Chapters 7–8):** Python in Thonny, then errors and debugging AI-written code.
- **Mechanics (Chapter 9):** forces, statics, stress, energy, and heat, checked with AI.
- **Physical computing (Chapters 10–12):** the Pico, electricity and safety, sensors and actuators.
- **Data (Chapters 13–14):** measurement, uncertainty, calibration, logging, plotting, and comparing models with data.
- **Design and practice (Chapters 15–17):** engineering design, robot arms and safe AI control, communication and the capstone.

See the [list of chapters](chapters/index.md) for each chapter's summary.

### What does "predict, ask, check, measure, explain" mean?

It is the loop the whole course is built on. Each step has a specific job:

1. **Predict.** Write your own estimate and a tolerance before you ask anything.
2. **Ask.** Give the assistant a well-framed problem.
3. **Check.** Test the reply with units, magnitude, limiting cases, independent methods, and sources.
4. **Measure.** Test the real system, usually with a Pico and a sensor.
5. **Explain.** Account for any gap between the prediction, the reply, and the measurement.

**Example.** In the book's running example, you predict that a 50 g sensor pod and a 25 g link, 150 mm out on a horizontal arm, need about 0.092 N·m of holding torque. An assistant replies 0.1104 N·m. Your prediction tells you to look for an error, and the check finds it: the reply placed the link's weight at the end of the link instead of its midpoint.

The first three steps are taught in [Chapter 5](chapters/05-verifying-ai-output/index.md). The last two, measuring and explaining the gap, are taught in [Chapter 14](chapters/14-logging-plotting-models/index.md).

### Which AI assistant should I use with this book?

Any general-purpose AI chat assistant will work. The course is **vendor-neutral**: every skill is written to work in any assistant, so it does not depend on one company, product, or model version.

There are two reasons for this choice. First, products and versions change every few months, and the habits of framing, checking, and measuring transfer to all of them. Second, comparing two assistants is itself a skill the book teaches in [Chapter 4](chapters/04-context-privacy-iteration/index.md), where disagreement between assistants is treated as a pointer to something worth checking.

Whatever you use, record the assistant's name and version in your AI use log, because two versions can answer the same prompt differently ([Chapter 2](chapters/02-how-ai-assistants-work/index.md)). Your instructor's syllabus decides which tools are allowed on each assignment.

### What hardware and software will I use in the labs?

The lab has two microcontroller boards: the original **Raspberry Pi Pico** (RP2040 chip) and the **Raspberry Pi Pico 2 W** (RP2350 chip, with Wi-Fi and Bluetooth). You program them in MicroPython with the Thonny editor, and you write data analysis scripts in Python on a laptop. Every core lab runs on either board, and wireless activities are optional extensions for the Pico 2 W.

The lab parts are low-cost:

- A Pico or Pico 2 W, USB cable, breadboard, and jumper wires
- LEDs, resistors, push buttons, and potentiometers
- A digital multimeter, ruler, digital calipers, and a kitchen or postal scale
- A temperature sensor and an ultrasonic distance sensor
- Two or more hobby servos with a separate servo power supply
- A small DC motor with a driver board

The lab also has two shared full desktop robot arms, one Feetech-servo SO-ARM101 kit and one Hiwonder SO-ARM101 kit, used for demonstrations and team projects. See [Chapter 10](chapters/10-pico-micropython/index.md) to get started with the boards.

### What are MicroSims, and how should I use them?

MicroSims are small interactive simulations embedded in the chapters. Each one runs in your browser and targets one idea. The book has more than 60 of them, such as the [Next-Token Sampler](sims/next-token-sampler/index.md) for how a language model picks words, the [Check Selector Drill](sims/check-selector-drill/index.md) for matching a check to a claim, and the [Two-Joint Pose Predictor](sims/two-joint-pose-predictor/index.md) for arm kinematics.

Many MicroSims ask you to commit to a prediction before they reveal the answer. That design is deliberate: it is the same predict-then-check habit the course teaches for AI answers.

To get the most from one:

1. Read the paragraph before it so you know what question it answers.
2. Write down your prediction before you move any control.
3. Change one control at a time and explain what happened.

The [list of MicroSims](sims/index.md) has every simulation in one place.

### Who is Gage?

Gage is the book's mascot, a beaver who builds things and then measures them to see whether they hold. Gage is a good-humored skeptic about every answer, including their own, and often asks "How would we check that?" Gage's catchphrase is "Trust, then measure!"

Gage appears in six roles, and each role is a signal:

- **Welcome** at the start of a chapter, to say why it is worth your time.
- **Thinking** when an idea deserves a slower read.
- **Tip** for a shortcut that saves effort.
- **Warning** for a common trap and the way out of it.
- **Encourage** when a topic is hard for nearly everyone.
- **Celebration** when you finish something real.

A warning box is worth reading even when you skim, because it names a mistake many students make and gives the fix. Gage introduces themselves at the start of [Chapter 1](chapters/01-engineering-units-estimation/index.md).

### What are the companion textbooks, and when should I use them?

Four companion textbooks supply subject matter that this book does not repeat:

- [Learning Python](https://dmccreary.github.io/learning-python/) for Python fundamentals
- [Learning MicroPython](https://dmccreary.github.io/learning-micropython/) for the Pico, electronics, sensors, and motors
- [Controlling a Robot Arm](https://dmccreary.github.io/robot-arm/) for arm anatomy, kinematics, safety, and AI agents on hardware
- [3D Printing Course](https://dmccreary.github.io/3d-printing-course/) for printing, CAD, materials, and metrology

This book gives a short recap of each linked topic, then spends its own pages on what is new: using AI on the topic, checking its output, and measuring with a Pico. When a chapter links to a companion section, follow the link if you need the background, then come back for the verification work.

One caution: some early companion examples use `Pin(25)` for the onboard LED, which does not work on a Pico 2 W. Use `Pin("LED", Pin.OUT)` instead. The [references page](references.md) maps each topic to its companion pages.

### Where can I look up a term I don't understand?

Start with the [glossary](glossary.md). It defines every concept in the book's learning graph, 311 terms in alphabetical order, from **3D Printing** to **Worked Example in a Prompt**. Many entries include a short example and point to related terms.

Two other tools help you see how a term fits into the course:

- Each chapter opens with a **Concepts Covered** table listing the terms it teaches.
- The [Learning Graph Viewer](sims/graph-viewer/index.md) shows every concept and the concepts it depends on, so you can trace what to review before a hard topic.

**Example.** If "transducer equation" is unclear when you meet it again in Chapter 12, the glossary gives the definition, and the graph viewer shows that it builds on **Sensor** from Chapter 11 and **Mathematical Model** from Chapter 9. Reviewing those two first usually clears up the confusion.

When you ask an assistant to explain a term, compare its answer with the glossary definition. A mismatch is a claim worth checking.

### What does this course not cover?

The course teaches how to *use* AI assistants responsibly in introductory engineering work. It does not cover:

- Training, fine-tuning, or building machine learning models from scratch
- The mathematics of neural networks, such as backpropagation
- Software engineering of AI applications or building AI agents
- Detailed 3D printing, slicing, and CAD operation (see the [3D Printing Course](https://dmccreary.github.io/3d-printing-course/))
- Complete instruction in Python or MicroPython (see the companion books)
- Building a six-axis arm or using ROS (see [Controlling a Robot Arm](https://dmccreary.github.io/robot-arm/))
- Finite element analysis, computational fluid dynamics, advanced control theory, or circuit design
- C or C++ embedded programming, industrial robotics, and PLC programming

These limits keep the focus on habits you can use in every later engineering course. The [course description](course-description.md) gives the full list.

### Why does the course use a robot arm as its running example?

A robot arm combines nearly every topic in an introductory course in one machine: statics, geometry, motors, power, sensing, code, and safety. It is also a clear case where a wrong AI answer has physical consequences.

You first work with one or two hobby servo joints on a Pico. You then predict where a two-joint arm's hand will be, check an AI-assisted calculation against a ruler, and explain the difference. Later you study what must be true before an AI system is allowed to command a machine that moves.

The lab's two full desktop arms, one Feetech-servo kit and one Hiwonder kit, are shared for demonstrations and team projects. You use them but do not build them. The two kits run at different supply voltages: the Feetech kit's leader arm uses a 5 V supply, and both Hiwonder arms use 12 V adapters. The plugs differ by only 0.4 mm, so a wrong adapter can still fit. That is why you read the supply label before every first power-up. [Chapter 16](chapters/16-robot-arms-safe-ai/index.md) covers the arm in depth.

### Why should I learn to check AI answers instead of just using them?

Because an assistant sounds equally sure when it is wrong, and you own every number you submit. Professional responsibility, public safety, and the engineering code of ethics all say the same thing: the engineer who signs the work answers for it, whatever tool produced it ([Chapter 1](chapters/01-engineering-units-estimation/index.md)).

**Example.** In [Chapter 5](chapters/05-verifying-ai-output/index.md), an assistant's reply to the pod torque problem computed a total of 0.1104 N·m and then said it was "under the limit" of 0.09 N·m. The reply contradicted itself. It also used the servo's stall torque at 6.0 V when the lab supply is 5.0 V. A two-minute self-consistency check and a data sheet lookup caught both errors. The corrected answer, 0.092 N·m against a 0.075 N·m limit, reversed the verdict.

Checking is also faster in the long run. A wrong number caught at your desk costs minutes. The same number caught after a part is printed, or a servo strips its gears, costs much more.

## Core Concept Questions

### What does it mean to treat AI output as a claim?

It means a reply is a bundle of separate claims, and none of them is a result until a check that could have failed has failed to reject it. This is the central idea of [Chapter 5](chapters/05-verifying-ai-output/index.md).

A single reply usually contains several kinds of claims:

- **Numbers**, such as "the torque is 0.11 N·m"
- **Formulas**, such as "torque equals mass times g times length"
- **Facts**, such as "the servo stalls at 0.18 N·m"
- **Sources**, such as a cited handbook page
- **Verdicts**, such as "so the requirement is met"

Each kind needs a different check. A number gets a unit and magnitude check, a formula gets a limiting case check, a fact gets a primary source, and a verdict gets compared with the requirement. A reply can have correct arithmetic and a wrong verdict, so splitting the claims is the first step. The [Claim Checker](sims/claim-checker/index.md) MicroSim gives you practice.

### How does a large language model produce an answer?

A **large language model** is a neural network trained on a very large amount of text to predict what text comes next. Your message is cut into **tokens**, which are words or pieces of words. The model then builds its reply one token at a time. At each step it computes a probability for every possible next token, picks one, adds it to the text, and repeats. This is **next-token prediction**.

An **AI chat assistant** wraps the model with hidden instructions, your conversation history, tools such as web search, and safety filters.

Three consequences matter for engineering work:

- Fluent text comes from patterns in the training data, not from checking facts.
- The output is **probabilistic**, so two runs of the same prompt can differ.
- A long chain of steps accumulates risk, because every token is a new chance to go wrong.

The [Next-Token Sampler](sims/next-token-sampler/index.md) lets you watch this choice happen. [Chapter 2](chapters/02-how-ai-assistants-work/index.md) explains the full stack.

### Why can an AI assistant give a confident wrong answer?

The tone of a reply and its correctness come from the same prediction process, and nothing in that process ties confidence to truth. A **confident wrong answer** therefore carries no warning in its tone.

Several mechanisms produce one:

- **Outside the training data.** The model is reliable inside the range of its data and unreliable outside it.
- **Hallucination.** The model produces fluent text with no basis.
- **Context overflow.** Your earlier instructions, such as the units or board name, scrolled out of the context window.
- **Arithmetic errors.** The model predicts digits instead of computing them.
- **Leading questions.** Your wording pulled the reply toward the answer you hoped for.

**Example.** Asked for code to blink a Pico's LED, an assistant may confidently give `Pin(25, Pin.OUT)`. That line works on the original Pico, which dominates its training text, but not on a Pico 2 W. The answer is fluent, plausible, and wrong for your board.

The defense is not to judge tone but to predict first and then check. See [Chapter 2](chapters/02-how-ai-assistants-work/index.md) and [Chapter 10](chapters/10-pico-micropython/index.md).

### What is a hallucination?

A **hallucination** is fluent, confident text that has no basis in the model's training data or in any source. It reads like any other part of the reply, which is what makes it dangerous.

Two related failures are common in engineering work:

- An **invented reference** is a citation to a paper, book, handbook page, or web page that does not exist, or that exists but does not say what the reply claims.
- An **invented library function** is a function name that looks right but does not exist in the library, such as `math.clamp` in Python.

Hallucinations are most likely when you ask about something rare, very recent, or very specific, such as an exact part rating. To check a reference, ask four questions: does it exist, does it match the citation, does it say the claim, and does it fit your conditions? [Chapter 2](chapters/02-how-ai-assistants-work/index.md) explains why hallucinations happen, and [Chapter 5](chapters/05-verifying-ai-output/index.md) shows how to verify references.

### What is a token, and why does it matter to me?

A **token** is the unit of text a language model reads and writes. It may be a whole word, part of a word, a piece of a number, or a punctuation mark. For ordinary English, one token is about three-quarters of a word, or about four characters. Code, equations, and tables use more tokens per word.

Tokens matter because everything about an assistant is measured in them: how long a reply can be, how much of a conversation the model can hold, and what a service charges.

**Example.** To estimate the tokens in a 1,000-word lab handout, divide by 0.75 words per token, which gives about 1,333 tokens. If the handout has code or tables, add about 20%, for roughly 1,600 tokens. Do this before you paste a long document, so you know whether it will fit in the context window.

Try the [Token Splitter and Estimator](sims/token-splitter-estimator/index.md), and see [Chapter 2](chapters/02-how-ai-assistants-work/index.md).

### What is a context window?

The **context window** is everything the model can use when it writes a reply: hidden instructions, your messages, its earlier replies, and any attached documents. It has a fixed size in tokens. Anything outside it does not exist for the model.

**Conversation memory** is not a memory at all. The product simply resends the chat text with every new message. When a chat grows longer than the window, **context overflow** silently drops or compresses the oldest messages.

**Example.** A chat has an 8,000-token window, and each exchange uses about 600 tokens. Your first message said "Use SI units, and my board is a Pico 2 W." After 13 exchanges the chat holds 7,800 tokens. In exchange 14 it reaches 8,400, so the oldest content, including your units and board, is dropped. Answers may drift to US units or code for the wrong board, and nothing on the screen says so.

The fix is to restate key facts in every request that matters, or to start a fresh chat with a short summary. See the [Context Window Slider](sims/context-window-slider/index.md) and [Chapter 2](chapters/02-how-ai-assistants-work/index.md).

### How does training data limit what an assistant knows?

**Training data** is the text a model learned from, and it sets what the model can do. A model is reliable inside the range of its data and unreliable outside it. It cannot know about anything after its **training cutoff date**, and it knows rare topics less well than common ones.

**AI bias** is the tilt that the data leaves behind. If most examples of a topic in the data share one assumption, the model tends to make that assumption too, even when it does not fit your case.

**Example.** Most Pico code written online targets the original Pico (RP2040). An assistant asked about "the Pico" will usually assume that board, so its advice may be correct for the RP2040 and wrong for the Pico 2 W (RP2350). The fix is to name your exact board, so the reply can be checked against it.

The [Training Data Coverage Explorer](sims/training-data-coverage-explorer/index.md) shows how answer quality falls off outside the data. See [Chapter 2](chapters/02-how-ai-assistants-work/index.md).

### What is an engineering problem?

An **engineering problem** is a task stated precisely enough to solve and check. It has four parts:

- **Givens:** the known values, each with a unit and a source
- **Unknowns:** the quantities you must find. An unknown is a quantity, never a yes-or-no question.
- **Assumptions:** what you take to be true to make the problem solvable
- **Constraints:** the limits on what you may choose or change

**Example.** "Can the servo lift the pod?" is a yes-or-no question, not yet an engineering problem. A well-posed version is: "Find the holding torque, in N·m, at the shoulder servo for a 50 g pod on a 150 mm link held horizontal, assuming a static hold, then compare it with the servo's rated limit at 5.0 V."

Writing the assumptions down also shows where to measure, because each one is something the real system might not satisfy. [Chapter 1](chapters/01-engineering-units-estimation/index.md) introduces the idea, and [Chapter 3](chapters/03-framing-problems-prompts/index.md) turns it into a full problem card.

### What is the difference between a requirement and a constraint?

A **requirement** describes the result the design must achieve. It is measurable and testable. A **constraint** limits the choices you may make to get there. In the book's words, a requirement describes the result, and a constraint tells you which knobs you may turn.

**Example** for the sensor-pod arm:

- **Requirement:** the shoulder's holding torque must be at most half the servo's stall torque at the lab's 5.0 V supply.
- **Constraints:** you must use the lab's SV-9 servo and the 5.0 V supply, and the link may be no longer than 150 mm.

A requirement that no design could fail tests nothing. A good one can fail. In this example, a massless link passes and a 25 g link fails, so the requirement does its job.

[Chapter 15](chapters/15-engineering-design-ai/index.md) adds the full form of a **measurable requirement**: a quantity, a limit, a condition, and a test method. See [Chapter 3](chapters/03-framing-problems-prompts/index.md) for the distinction.

### Why must engineering assumptions be written down?

An **engineering assumption** is something you take to be true so that a problem can be solved. The book sets three rules for one: it must be written down, its direction of error must be known, and it must have a test. Be most careful with assumptions that make the design look easier.

**Example.** If you assume the arm's link is massless, the shoulder torque for the 50 g pod is 0.074 N·m, which passes a 0.09 N·m limit. The real 25 g link adds 0.018 N·m, for a total of 0.092 N·m, which fails. The massless assumption erred in the unsafe direction and flipped the verdict.

Written assumptions also protect you when working with AI. An assistant makes its own assumptions and rarely lists them. When your assumptions are on paper, you can ask for the assistant's list and compare the two. Any assumption it made that you did not is a **hidden assumption** to check.

The [Assumption Sensitivity Explorer](sims/assumption-sensitivity-explorer/index.md) shows how much each assumption moves an answer. See [Chapter 3](chapters/03-framing-problems-prompts/index.md).

### What is structured problem solving?

**Structured problem solving** is a written sequence of steps that turns a vague task into a checked answer. [Chapter 3](chapters/03-framing-problems-prompts/index.md) uses this order:

1. Restate the problem in your own words.
2. List the givens and unknowns, each given with a symbol, number, unit, and source.
3. State your assumptions.
4. State the requirements and constraints.
5. Decompose the problem into smaller parts.
6. Sketch it.
7. Calculate and check.
8. Judge what the result means.

Two steps deserve a closer look. **Problem decomposition** splits a task into subproblems small enough to estimate and check, in a dependency order, so you know which result feeds which. An **engineering sketch** shows the geometry, force directions, dimensions, and the unknown. It catches mistakes a paragraph hides, such as using a link's length where the horizontal distance belongs once the link is tilted.

The last step is **engineering judgment**: deciding what a number means when it lands close to a limit, using the uncertainty of each input. **Example.** A torque 2% under its limit, computed from inputs known only to 5%, is not a clear pass.

The same written frame becomes your prompt. Try the [Decomposition Dependency Builder](sims/decomposition-dependency-builder/index.md) and the [Arm Sketch Distance Reader](sims/arm-sketch-distance-reader/index.md).

### What makes a good engineering prompt?

A **prompt** is the only information the assistant has about your situation, so a good prompt carries your problem card into it. The essential parts are:

- A **prompt goal statement**: one sentence saying what the reply must produce
- **Givens in a prompt**, each with its unit and where it came from
- **Units in a prompt**: the unit system, and the unit wanted for each result
- **Assumptions in a prompt** and **constraints in a prompt**
- An **output format request** that ends with a fixed last line you can compare

Optional parts include **audience and level setting**, **role prompting**, a **worked example in a prompt**, and a **step-by-step request**.

**Example:**

```text
Goal: Find the holding torque at the shoulder servo, in N·m.
Givens: pod mass 50 g, uniform link mass 25 g, link length 150 mm, link horizontal.
Assumptions: static hold; the link's weight acts at its midpoint.
Units: SI; show each intermediate value with its unit.
Format: numbered steps, then a last line "Total torque = ___ N·m".
```

Make your own hand prediction before you send it. [Chapter 3](chapters/03-framing-problems-prompts/index.md) covers each part, and the [Prompt Element Diagnoser](sims/prompt-element-diagnoser/index.md) lets you spot what a weak prompt is missing.

### What is context engineering?

**Context engineering** is choosing what the assistant sees. Since the model knows only what is in its context window, the quality of a reply depends heavily on what you put there and what you leave out.

Test each item you might include on three questions:

- **Relevance:** does the task need it?
- **Correctness:** is it verified, or is it an old guess?
- **Permission:** are you allowed to share it?

Then price it in tokens, because every item uses space that could hold something else.

Three practices from [Chapter 4](chapters/04-context-privacy-iteration/index.md) put this into action. **Attaching source documents** lets you trace a value to a page: attach the smallest useful part and ask for the quoted line. **Device context** names the board, firmware, part, supply, and pins. A **prompt template** fixes the structure so only the values change, which makes an empty field obvious before you send.

### How do I improve a prompt when the first reply isn't good enough?

Use **iterative refinement**: revise the prompt in small steps, each chosen because a check found a specific defect in the last reply. Three rules from [Chapter 4](chapters/04-context-privacy-iteration/index.md) keep it honest:

- **Predict first**, so you can tell a good reply from a merely smooth one.
- **Name the defect, then change one thing.** If you change three lines and the reply improves, you will not know which line helped.
- **Stop by rule.** Stop when the reply is within your tolerance, uses only assumptions you accepted, and has the format you asked for. Then measure. If four or five rounds pass with no progress, go back to your problem card or start a fresh conversation.

Each kind of defect has a usual fix. A reply with no checkable number needs a goal and givens. A bare number needs a Units line. A reply that quietly changed your problem needs the missing value stated. A single wrong step calls for a **follow-up question** that points at that one line.

When the assistant would otherwise guess at missing facts, use **ask before answering**: tell it to list the questions it needs answered first, then answer them with measured values.

**Example.** A reply gives "73.6" with no unit. Add "Units: SI; give the result in N·m" and change nothing else. Practice with the [Prompt Revision Stepper](sims/prompt-revision-stepper/index.md).

### How do I use the predict-ask-check loop?

The **predict-ask-check loop** is the first three steps of the course loop. You write down what you expect, ask the assistant, then compare and test. The comparison has three possible outcomes:

- **Agree:** the reply falls inside your tolerance and uses only assumptions you accepted. Move on to an independent check or a measurement.
- **Disagree:** the two numbers differ by more than your tolerance. Do not average them. One of three suspects is wrong: the reply, your prediction, or the problem statement you gave.
- **No prediction:** you have nothing to compare with, so every reply looks equally believable. This is the outcome the loop exists to prevent.

**Example.** You predict 0.092 N·m with a 5% tolerance, so anything from 0.087 to 0.097 N·m agrees. The assistant replies 0.1104 N·m, which is 20% high, so the outcome is *disagree*. Reading the steps shows the reply put the link's weight at the end of the link rather than its midpoint. Your prediction was right, and the reply was wrong.

See [Chapter 5](chapters/05-verifying-ai-output/index.md).

### Why should I make a prediction before asking an assistant?

Because once you see a number, your own estimate moves toward it. This effect is called **anchoring**, and it is strong even when you know about it. A prediction written down first cannot be moved.

A prediction also gives you something to compare with. Without one, every reply looks equally believable, and you have no way to tell a 20% error from a correct answer.

The prediction does not need to be precise. It needs a number, a unit, and a tolerance. A quick hand calculation, a Fermi estimate, or a limiting case is enough. **Example:** before asking how long a 2 m drop takes, estimate with \( t = \sqrt{2h/g} = \sqrt{4/9.81} \approx 0.64 \) s, and write "0.6 s, within 10%." Any reply of 2 s or 0.06 s is now obviously wrong.

[Chapter 5](chapters/05-verifying-ai-output/index.md) covers **prediction before asking**, and [Chapter 1](chapters/01-engineering-units-estimation/index.md) teaches the estimation tools.

### What is a physical quantity, and why must units stay attached?

A **physical quantity** is a measurable property written as a number times a **unit of measure**, such as 150 mm or 9.81 m/s². The number alone means nothing: "150" could be millimeters, grams, or seconds. Only quantities of the same kind can be compared or added, so 150 mm + 50 g is meaningless, and a unit check catches it at once.

**Unit conversion** multiplies by factors equal to one, then checks that the units cancel. **Example:**

\[ 150\ \text{mm} \times \frac{1\ \text{m}}{1000\ \text{mm}} = 0.150\ \text{m} \]

The millimeters cancel, leaving meters. If the units do not cancel to what you want, the factor is upside down.

**Scientific notation** keeps very large and very small quantities readable. An LED current of 0.0039 A is \( 3.9 \times 10^{-3} \) A, or 3.9 mA. Writing the power of ten makes a factor-of-1,000 slip hard to miss.

Keep units on every intermediate value, both in your own work and in the replies you ask for. An assistant's bare number cannot be checked, and Python never checks units, so put them in variable names too. See [Chapter 1](chapters/01-engineering-units-estimation/index.md) and the [Unit Conversion Chain Builder](sims/unit-conversion-chain-builder/index.md).

### What is dimensional analysis, and what can it prove?

**Dimensional analysis** checks that both sides of an equation have the same dimensions, such as length, mass, and time. If they do not, the equation is wrong. It is one of the fastest checks you can run on a formula an assistant gives you.

**Example.** The pendulum period formula is \( T = 2\pi\sqrt{L/g} \). The dimensions are \( \sqrt{\text{m} / (\text{m/s}^2)} = \sqrt{\text{s}^2} = \text{s} \), a time, so the formula passes. If an assistant gave \( T = 2\pi\sqrt{g/L} \), the dimensions would be 1/s, so the formula is certainly wrong.

The limit is important: dimensional analysis can prove some equations wrong, but it can never prove one right. The formula \( T = \sqrt{L/g} \), missing its \( 2\pi \), passes the check and is still wrong by a factor of more than six. A passing result means "not ruled out," so follow it with a limiting case or special value check.

Practice with the [Dimensional Analysis Checker](sims/dimensional-analysis-checker/index.md). See [Chapter 1](chapters/01-engineering-units-estimation/index.md).

### How do I make a Fermi estimate?

A **Fermi estimate** breaks a quantity you cannot guess directly into factors you can guess within a factor of a few, then multiplies them. The goal is the right **order of magnitude**, the nearest power of ten, not an exact answer.

**Example:** about how much does the air in a classroom weigh?

1. Size the room: about 10 m × 8 m × 3 m, or 240 m³.
2. Recall the density of air: about 1.2 kg/m³.
3. Multiply: 240 × 1.2 ≈ 290 kg, a few hundred kilograms.

If an assistant now tells you the air weighs 30 kg or 3,000 kg, you know it is off by a factor of ten, and you know to look for the error.

The method works because errors in the factors partly cancel: one guess is a bit high, another a bit low. Write each factor down so you can see which one matters most. Try the [Fermi Estimate Stepper](sims/fermi-estimate-stepper/index.md), and see [Chapter 1](chapters/01-engineering-units-estimation/index.md).

### What is stakes-based verification?

**Stakes-based verification** means matching the amount of checking to the cost of being wrong. Rate a decision from 1 to 3 on three factors:

- **Severity:** 1 is an inconvenience, 2 is lost time, money, or a grade, 3 is injury or damage to shared equipment.
- **Reversibility:** 1 can be undone in minutes, 2 with effort, 3 not at all.
- **Exposure:** 1 affects only you, 2 your team, 3 other people.

The highest of the three scores is the verification level:

| Level | Checks to run | Who else looks |
|---|---|---|
| 1 | A prediction, a unit check, and a magnitude check | No one |
| 2 | The applicable checklist items, one independent method or primary source, and a log entry | A teammate reads the log |
| 3 | Everything in level 2, plus a measurement and the lab's own procedure | An instructor or lab technician, before anything moves |

**Example:** renaming a variable is level 1. A torque margin in a design report is level 2. Running an assistant-written motion command on a shared lab arm is level 3. An assistant's answer is never the only basis for a level 3 decision. See [Chapter 5](chapters/05-verifying-ai-output/index.md).

### How do I find the first wrong step in an AI solution?

The **first wrong step** is the earliest step that fails a check against its own inputs. Finding it matters because later steps may be perfectly good arithmetic on a wrong value. Fixing only the final answer leaves the real error in place.

Work through the solution in order. For each step, ask whether its output follows from its inputs, using a hand calculation, a unit check, or a physical argument.

**Example.** An assistant's pod torque solution had four steps:

1. Pod torque = 0.050 × 9.81 × 0.150 = 0.0736 N·m
2. Link torque = 0.025 × 9.81 × 0.150 = 0.0368 N·m
3. Total = 0.1104 N·m
4. The total is under the 0.09 N·m limit, so the requirement is met.

Step 1 passes. Step 2 fails: a uniform link's weight acts at its midpoint, 0.075 m out, so its torque is 0.0184 N·m. Step 3 is correct arithmetic on the wrong value, and step 4 contradicts step 3 on its own. Correct step 2, then recompute everything after it. See [Chapter 5](chapters/05-verifying-ai-output/index.md).

### What is the attempt-first rule?

The **attempt-first rule** says that before you ask an assistant for help with a problem, you put your own prediction, setup, and steps into the prompt. You ask for help with *your* attempt, not for an answer to a blank problem.

The rule protects **productive struggle**, the effortful work in which learning actually happens. It also gets you better help, because the assistant can see exactly where your reasoning went off track and diagnose a misconception instead of handing you a solution you cannot reproduce.

**Example prompt:**

```text
I'm finding the holding torque of a 25 g uniform link, 150 mm long, held horizontal.
My setup: torque = 0.025 kg × 9.81 m/s² × 0.150 m = 0.0368 N·m.
I'm not sure about the distance. Don't give me the answer.
Ask me one question that points at my mistake.
```

If you cannot write any attempt at all, that is a sign you need an explanation of the idea first, not an answer to the problem. See [Chapter 6](chapters/06-learning-with-ai-integrity/index.md).

### What is the difference between using AI as a tutor and as an answer machine?

**Tutor use** keeps you thinking: the assistant asks questions, gives hints, and checks your explanations. **Answer-machine use** replaces your thinking: the assistant produces the result and you copy it. Both can produce a correct homework answer. Only one leaves you able to do the work later.

The test the book uses is what you can do unaided afterward. If you can solve a similar problem with the chat closed, the AI helped you learn. If you cannot, it did the learning for you.

**Cognitive offloading**, handing a task to a tool, is not always bad. It is fine for tasks you can already do and can check, such as reformatting a table. It is harmful for the skills you are in the course to build, such as setting up a free-body diagram.

The [Learning Use Sorter](sims/learning-use-sorter/index.md) gives you scenarios to classify. See [Chapter 6](chapters/06-learning-with-ai-integrity/index.md).

### What is a mathematical model?

A **mathematical model** is a set of equations that predicts one aspect of a real system. It has inputs, parameters, outputs, and assumptions. A model is a tool for answering one question, not a copy of the object.

Every model has a **validity range**, the set of conditions where its assumptions hold well enough for your tolerance. Outside that range, the model may still give a number, but the number means little.

**Example.** The pendulum period \( T = 2\pi\sqrt{L/g} \) assumes small swings. At small amplitudes it is very accurate. As the swing angle grows, the real period gets longer than the formula predicts, and at large angles the error is no longer small. The model is not wrong; it is being used outside its range. Stating "valid for swings up to N degrees, within X%" turns a formula into a usable engineering model.

When an assistant gives you a formula, ask for its assumptions and validity range. Explore this with the [Model Validity Range Explorer](sims/model-validity-range-explorer/index.md), and see [Chapter 9](chapters/09-mechanics-models-ai/index.md).

### What is the difference between mass and weight, and between scalars and vectors?

**Mass** is the amount of matter in an object, measured in kilograms, and it is the same everywhere. **Weight** is the force of gravity on that mass, \( W = mg \), measured in newtons, and it changes with \( g \). A 50 g pod has a mass of 0.050 kg and, on Earth, a weight of \( 0.050 \times 9.81 = 0.49 \) N. A kitchen scale measures that force but displays grams.

A **scalar** needs only a number and a unit, such as mass, temperature, or distance traveled. A **vector** also needs a direction, such as force, **displacement**, **velocity**, or acceleration. Velocity and acceleration carry signs: slowing down while moving in the +\( x \) direction is a negative acceleration.

Vectors add by **components**, not by magnitudes. Split each one into \( A\cos\theta \) and \( A\sin\theta \), measuring \( \theta \) from the +\( x \) axis, add the components, then take the magnitude.

**Example.** Two 10 N forces at right angles do not make 20 N. Their components give \( \sqrt{10^2 + 10^2} \approx 14.1 \) N. Never add magnitudes unless the vectors point the same way. When you ask an assistant, state your axes and sign convention. Try the [Vector Component Resolver](sims/vector-component-resolver/index.md), and see [Chapter 9](chapters/09-mechanics-models-ai/index.md).

### What is a free-body diagram, and where do AI diagrams go wrong?

A **free-body diagram** shows one chosen body and every force acting *on* it, with directions, axes, and a sign convention. It is the setup step for nearly every statics and dynamics problem.

The key rule is that every force needs an **agent**, something that exerts it: gravity, a surface, a rope, a hand. If you cannot name the agent, the force does not belong on the diagram.

AI-drawn or AI-described diagrams commonly make these errors:

- Adding a "force of motion" that has no agent
- Setting the normal force equal to \( mg \) when the surface is tilted or something else pushes down
- Setting static friction equal to \( \mu N \) before sliding starts. Until then, static friction equals whatever force it resists.
- Including forces the body exerts on other bodies
- Leaving out a support reaction

Ask the assistant for a list of forces with their agents, then check each one against these rules before any arithmetic. Practice with the [Free-Body Diagram Auditor](sims/free-body-diagram-auditor/index.md), and see [Chapter 9](chapters/09-mechanics-models-ai/index.md).

### How do I check an equilibrium answer by taking moments about a different point?

An object in **static equilibrium** has no acceleration, so the forces on it sum to zero **and** the moments sum to zero, about any point you choose. That freedom gives you a built-in **independent method check**: solve with moments about one point, then check with moments about another. The two routes use different distances, so an error in one rarely repeats in the other.

A **moment** is a force times its perpendicular distance from the point. A uniform link's weight acts at its **center of mass**, the midpoint.

**Example.** A horizontal 150 mm link (25 g, weight 0.245 N) carries a 50 g pod (weight 0.49 N) at its tip, and the shoulder servo holds it.

1. **Moments about the shoulder:** \( 0.49 \times 0.150 + 0.245 \times 0.075 = 0.0736 + 0.0184 = 0.092 \) N·m. That is the torque the servo must supply.
2. **Forces:** the shoulder must push up with \( 0.49 + 0.245 = 0.735 \) N.
3. **Moments about the tip:** the servo's torque balances the shoulder's 0.735 N force acting 0.150 m away, minus the link's weight acting 0.075 m away: \( 0.110 - 0.018 = 0.092 \) N·m. Same answer, different route.

If the two routes disagree, one has a wrong force, distance, or sign. **Newton's second law**, \( \sum F = ma \), is the general case, and equilibrium is the special case \( a = 0 \). See [Chapter 9](chapters/09-mechanics-models-ai/index.md) and the [Sled Acceleration Predictor](sims/sled-acceleration-predictor/index.md).

### What is a microcontroller, and how is it different from my laptop?

A **microcontroller** is a complete small computer on a single chip: processor, memory, and input/output pins. The Raspberry Pi Pico is one. Unlike a laptop, it has no operating system. Your program owns the processor completely.

That difference has practical effects:

- Nothing else will stop a loop that never ends. You stop it from Thonny or by unplugging the board.
- A file named `main.py` runs by itself every time the board powers up. If that file moves a servo, the servo moves every time you plug in the board.
- The pins connect directly to the outside world, so a wiring mistake can damage the chip.

**Practical rule:** develop and test with Thonny's Run button, and do not leave a `main.py` on the board that moves hardware.

The Pico runs **MicroPython**, which is Python 3 plus a `machine` module for controlling pins. See [Chapter 10](chapters/10-pico-micropython/index.md) and the companion [Learning MicroPython](https://dmccreary.github.io/learning-micropython/) book.

### What is the difference between accuracy and precision?

**Precision** is how closely repeated readings agree with each other. **Accuracy** is how close a reading is to the true value, as given by a **reference standard**. Precision needs only the readings. Accuracy needs something outside them.

**Example.** A kitchen scale weighs a 100.0 g reference mass five times and reads 101.0, 101.1, 100.9, 101.0, and 101.0 g. The readings agree within about 0.1 g, so the scale is precise. But they average about 1 g high, so it is not accurate. The offset is a **systematic error**, and calibration against the reference can remove it.

The reverse also happens. A scale that reads 99, 101, 100, 102, and 98 g averages exactly 100 g, so it is accurate on average, but it is not precise.

Note that more digits on a display do not mean more accuracy. A reading of 101.03 g from a scale that is 1 g off is still 1 g off. See [Chapter 13](chapters/13-measurement-uncertainty/index.md).

### How do I report a measurement with its uncertainty?

A complete **measurement** is a value, a unit, and an uncertainty, together with the method. The uncertainty says how far the true value might reasonably be from your number.

The book combines three contributions by adding their squares and taking the square root:

- The **standard error of the mean**, \( s/\sqrt{n} \), from the scatter of repeated readings
- **Half a resolution step** of the instrument's display
- The **instrument accuracy** from its data sheet

Then round the uncertainty to one significant figure (two if its first digit is 1), and round the value to the same decimal place.

**Example.** Five caliper readings average 152.34 mm with \( s = 0.20 \) mm, so \( s/\sqrt{5} = 0.089 \) mm. The resolution is 0.01 mm, so half a step is 0.005 mm. The stated accuracy is ±0.02 mm. Combined: \( \sqrt{0.089^2 + 0.005^2 + 0.02^2} \approx 0.091 \) mm. Report **152.34 ± 0.09 mm**.

Build one yourself with the [Measurement Result Builder](sims/measurement-result-builder/index.md). See [Chapter 13](chapters/13-measurement-uncertainty/index.md).

### What is the predict-measure-explain loop?

The **predict-measure-explain loop** is how the course closes the gap between a model and the real world. You predict with a model, measure with error bars, and explain the difference.

1. **Predict** a value from a model, with its assumptions stated.
2. **Measure** the real system and quote the uncertainty.
3. **Compute the gap**: measured minus predicted. Compare it with the error bars. A gap inside them means the model and data agree within what you can tell.
4. **Explain** a gap outside the error bars with **error source analysis**, changing one suspected source at a time. Use the mean gap for direction and the root-mean-square (RMS) gap for size.
5. **Predict a new case** and test it. This last step matters: fitting a model to data does not test it, but predicting data you have not yet taken does.

**Example.** A cooling-curve model predicts a mug of water's temperature over time. The measured curve sits consistently a few degrees above the prediction. The direction of the gap suggests a systematic cause, such as a wrong room temperature value, to test next.

See [Chapter 14](chapters/14-logging-plotting-models/index.md) and the [Gap Source Explorer](sims/gap-source-explorer/index.md).

### What is the engineering design process?

The **engineering design process** is the loop engineers follow from a need to a tested product. In this book it runs through these stages:

1. A **need statement** that names who needs what result, without naming a solution
2. **Measurable requirements**
3. **Brainstorming** and **concept sketching**
4. A **trade study** that screens ideas, then a **decision matrix** that scores survivors
5. **Materials selection** and **design for manufacturability**
6. **CAD** and a **prototype**
7. A **design verification test** with a pass rule fixed before testing
8. **Failure mode analysis**, **design iteration**, and a **design review**

It is a loop, not a line. A failed test sends you back to the earliest step that could be wrong, which is often the requirements, not the part.

AI helps most at the widening stages, such as brainstorming and drafting requirements for you to audit. It cannot pick the winner for you or confirm that geometry fits. The [Design Stage Role Sorter](sims/design-stage-role-sorter/index.md) practices that judgment. See [Chapter 15](chapters/15-engineering-design-ai/index.md).

### What are forward and inverse kinematics?

**Forward kinematics** finds where the arm's hand is from its joint angles. **Inverse kinematics** finds the joint angles that put the hand at a target. Forward kinematics always has exactly one answer. Inverse kinematics usually has two answers (elbow up and elbow down), or none if the target is out of reach.

For a two-joint arm with link lengths \( L_1 \) and \( L_2 \), shoulder angle \( \theta_1 \), and elbow angle \( \theta_2 \):

\[ x = L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2), \quad z = L_1\sin\theta_1 + L_2\sin(\theta_1+\theta_2) \]

**Example.** With \( L_1 = L_2 = 0.10 \) m, \( \theta_1 = 30^\circ \), and \( \theta_2 = 60^\circ \): \( x = 0.0866 + 0.10\cos 90^\circ = 0.087 \) m and \( z = 0.050 + 0.10\sin 90^\circ = 0.150 \) m.

When an assistant gives you inverse kinematics angles, run each answer through forward kinematics to see whether it reaches the target, and discard any answer outside the joint limits. Try the [Two-Joint Pose Predictor](sims/two-joint-pose-predictor/index.md), and see [Chapter 16](chapters/16-robot-arms-safe-ai/index.md).

### What does "human in the loop" mean?

**Human in the loop** means a person must approve, or be able to stop, each risky action before and while it happens. In this course it is required for any AI-generated command that moves a machine.

A person in the loop is a real safeguard only when three conditions hold:

- The person sees what will actually happen, such as a dry-run printout of every joint angle, not just a message saying "the plan passed."
- The person has time to read it.
- The person's hand is already near the stop.

A person who approves every prompt without reading is not a safeguard. They are a delay.

**Example.** In the course's arm lab, approval is a button press after a printed plan, and the emergency stop is a separate hardware switch in the servo supply line. The approver reads the angles, confirms they match the intended motion, and keeps a hand by the switch while the arm moves. See [Chapter 16](chapters/16-robot-arms-safe-ai/index.md).

## Technical Detail Questions

### What are SI base units and derived units?

The **SI base units** are the seven units from which every other SI unit is built: the meter (length), kilogram (mass), second (time), ampere (electric current), kelvin (temperature), mole (amount of substance), and candela (luminous intensity). Since 2019, all seven are defined from fixed physical constants.

**Derived units** are built from base units by multiplying and dividing. The ones you will use most are:

| Derived unit | Quantity | In base units |
|---|---|---|
| newton (N) | force | kg·m/s² |
| joule (J) | energy, work | N·m = kg·m²/s² |
| watt (W) | power | J/s |
| pascal (Pa) | pressure, stress | N/m² |
| volt (V) | voltage | W/A |
| ohm (Ω) | resistance | V/A |

Use kilograms and meters inside formulas, even when the givens are in grams and millimeters. Converting first prevents the common factor-of-1,000 errors. **Example:** a 50 g pod at 150 mm is 0.050 kg at 0.150 m, and its torque comes out directly in N·m. See [Chapter 1](chapters/01-engineering-units-estimation/index.md) and the [Unit Conversion Chain Builder](sims/unit-conversion-chain-builder/index.md).

### Why is the pound a tricky unit?

**US customary units** convert exactly to SI. For example, 1 inch is exactly 25.4 mm. The trouble with the pound is that the same word can mean two different quantities:

- A **pound-mass** (lbm) is about 0.4536 kg, a mass.
- A **pound-force** (lbf) is about 4.448 N, a force.

**Example.** "A 2 lb motor" could mean a mass of 0.907 kg or a weight of 8.90 N. Both are correct readings of the same phrase, and an assistant may switch between them within one reply.

The same confusion appears in SI form with a kitchen scale. It actually measures force (the weight pressing down) but displays grams, a unit of mass. It does this by assuming standard gravity.

To avoid errors, ask for SI units in your prompt, write "lbf" or "lbm" whenever you use pounds, and check the units of every result. Mass stays the same everywhere, while weight, \( mg \), is a force that changes with \( g \). See [Chapter 1](chapters/01-engineering-units-estimation/index.md) and [Chapter 9](chapters/09-mechanics-models-ai/index.md).

### How many significant figures should I report?

**Significant figures** are the digits in a number that carry real information. A result should not claim more precision than its inputs support. An assistant that prints a torque as 0.110400 N·m is implying a precision of one part in a hundred thousand that no kitchen scale and ruler can provide.

When you have an uncertainty, the book's rule is simple:

1. Round the uncertainty to one significant figure, or two if its first digit is 1.
2. Round the value to the same decimal place as the uncertainty.

**Example.** A calculation gives 0.09213 N·m with an uncertainty of 0.0034 N·m. Round the uncertainty to 0.003 N·m, then round the value to the same place: **0.092 ± 0.003 N·m**.

When you have no uncertainty estimate, a reasonable default is to keep as many significant figures as the least precise input. Remember that more digits on a display do not mean more accuracy. See [Chapter 1](chapters/01-engineering-units-estimation/index.md) and [Chapter 13](chapters/13-measurement-uncertainty/index.md).

### What is a reasoning model, and does it make answers correct?

A **reasoning model** is a language model that works through intermediate steps before it gives a final answer. On multi-step problems it often does better than a model that answers at once.

But its steps are still generated text, produced by the same next-token prediction. They can contain the same errors as any other reply: a wrong formula, a misread given, an arithmetic slip. A reasoning model's answer is not thereby verified. It is still a claim.

The real benefit for you is that the steps are visible. You can read them in order and look for the **first wrong step**, the earliest step that fails its own inputs. A bare final number gives you nothing to inspect.

**Example.** A reasoning model shows that it converted 150 mm to 0.150 m, then used 0.150 m as the lever arm for a uniform link's weight. You can see the error at that exact step: the weight acts at the midpoint, 0.075 m. A model that only printed "0.1104 N·m" would hide where it went wrong. See [Chapter 2](chapters/02-how-ai-assistants-work/index.md).

### What do web search and code execution tools add to an assistant?

Many assistants can call tools during a reply. Two matter most for engineering work.

A **web search tool** lets the assistant look up pages published after its training cutoff date. This narrows the knowledge gap, but only if you open the source yourself. The assistant's summary of a page is still a claim, and it may misread the page or cite one that does not say what it claims.

A **code execution tool** lets the assistant write and run a program instead of predicting digits. This turns a guessed calculation into a real one, and it removes most arithmetic errors. You still check the code, because the program computes exactly what it was told to compute.

**Example.** An assistant runs code that computes `0.025 * 9.81 * 0.150` and reports 0.0368 N·m. The arithmetic is exact, but the lever arm should be 0.075 m. A correct calculation of the wrong expression is still a wrong answer. Read the inputs and units in the code before you trust its output. See [Chapter 2](chapters/02-how-ai-assistants-work/index.md).

### What are a training cutoff date and a model version?

The **training cutoff date** is the date after which a model has no training data. It knows nothing about parts, firmware releases, library changes, or events after that date unless a web search tool fills the gap. A new board revision or an updated MicroPython function may be invisible to it.

A **model version** is the specific release of a model. Different versions of the same product can give different answers to the same prompt, and a product may change versions without much notice. That affects reproducibility: a result you got last month may not come back the same way today.

Two habits follow from this:

- Ask whether the assistant's knowledge is current for your topic, and check recent facts against a primary source.
- Record the assistant and version in your AI use log, as exactly as the tool shows it.

See [Chapter 2](chapters/02-how-ai-assistants-work/index.md) and the log format in [Chapter 6](chapters/06-learning-with-ai-integrity/index.md).

### What Python basics do I need to read code an assistant writes?

[Chapter 7](chapters/07-python-fundamentals/index.md) teaches Python from scratch. These ideas let you read most short engineering scripts:

- A **variable** is a name for a stored value, and `=` means store, not equal. Put the unit in the name, such as `length_m`, because Python never checks units.
- Each value has a **data type**. Text read from a keyboard or file must be converted before you calculate with it, and `/` always gives a float.
- **Arithmetic expressions** use `**` for powers. Add parentheses when the order is in doubt.
- **Conditional statements** (`if`, `elif`, `else`) handle limit checks. Test the boundary values.
- A **list** holds a series of values, counted from index 0. A **for loop** repeats for each item, and a **while loop** repeats until its condition fails.
- A **function** is written once and tested alone. Check the order and units of its arguments, and look for a missing `return`.
- A **module import** brings in tools such as `math`, whose trig functions use radians.
- **Comments and docstrings** record intent, but the code is what runs.

**Example:**

```python
import math

def torque_nm(mass_kg, arm_m, angle_deg):
    """Holding torque of a weight on a tilted arm."""
    return mass_kg * 9.81 * arm_m * math.cos(math.radians(angle_deg))

print(torque_nm(0.050, 0.150, 0))   # 0.073575, matches the hand calculation
```

Step through code line by line with the [Python Line Tracer](sims/python-line-tracer/index.md).

### What are syntax, runtime, and logic errors?

Python programs fail in three ways:

- A **syntax error** stops the program before it starts, because Python cannot read it. A missing colon or an unclosed parenthesis is typical.
- A **runtime error** stops the program on one line while it runs. Dividing by zero or using a name that was never defined are typical.
- A **logic error** lets the program finish with a wrong answer and no message at all.

**Example** of a logic error:

```python
a_mm = 10.0
b_mm = 20.0
average_mm = a_mm + b_mm / 2   # prints 20.0, not 15.0
print(average_mm)
```

Division happens before addition, so the result is wrong, and Python says nothing. A quick test catches it: an average must lie between its inputs, and 20.0 does not lie between 10.0 and 20.0.

Logic errors are the dangerous kind because a clean run looks like success. Only an answer you got another way, such as a hand calculation, can reveal one. Practice with the [Error Kind Sorter](sims/error-kind-sorter/index.md), and see [Chapter 8](chapters/08-errors-ai-code-debugging/index.md).

### What is an invented library function, and how do I catch one?

An **invented library function** is a function name, given by an assistant, that looks plausible but does not exist in the library or version you are using. It is a hallucination in code form. The program fails with an `AttributeError` when it reaches that line, or with a `ModuleNotFoundError` if a whole module is invented.

You can check any name before you run a long program:

```python
import math
print("radians" in dir(math))   # True: math.radians exists
print("clamp" in dir(math))     # False: there is no math.clamp
```

`dir(math)` lists every name in the module. The official documentation is the final reference. On the Pico, `dir(machine)` in the REPL does the same job for hardware functions.

A missing module needs extra care. `ModuleNotFoundError` can mean the module is invented, or that it is real and simply not installed. Look it up in the official package documentation before you install anything an assistant names, because installing a look-alike package is a security risk. See [Chapter 8](chapters/08-errors-ai-code-debugging/index.md).

### What is a minimal failing example?

A **minimal failing example** is the smallest program that still shows a bug. You make one by removing parts of the program, one at a time, as long as the failure is still there. When nothing more can be removed without the bug disappearing, what remains points directly at the cause.

A minimal failing example helps in three ways:

- It often reveals the bug to you before you ask anyone.
- It gives an assistant or a classmate a problem small enough to reason about.
- It keeps private material, such as passwords, Wi-Fi credentials, or unrelated project code, out of a prompt.

**Example.** A 120-line data logging script writes rows with the wrong time. Cutting away the sensor code, the file writing, and the plotting leaves six lines that compute and print a time difference, and the bug is still there. Those six lines are what you share. See [Chapter 8](chapters/08-errors-ai-code-debugging/index.md) and the [Debug Request Builder](sims/debug-request-builder/index.md).

### What are the differences between the Raspberry Pi Pico and the Pico 2 W?

The two lab boards share a 40-pin header layout, but they differ in ways that can make the same code behave differently:

| Item | Original Pico | Pico 2 W |
|---|---|---|
| Chip | RP2040 | RP2350 |
| RAM | 264 KB | 520 KB (typical) |
| Wireless | None | Wi-Fi and Bluetooth |
| Firmware file | One file for this board | A different file for this board |
| Onboard LED | `Pin("LED")` | `Pin("LED")`, not GPIO 25 |

Knowing these differences is the most useful defense against bad AI advice about the Pico, because an assistant's answer is often right for one board and wrong for the other. That is why this course requires you to name the exact board in every prompt and every lab report.

In MicroPython, `os.uname()` prints the board and firmware version, so you can record exactly what produced a result. Every core lab runs on either board, and wireless activities need a Pico 2 W. Compare them with the [Board Difference Checker](sims/board-difference-checker/index.md), and see [Chapter 10](chapters/10-pico-micropython/index.md).

### What is the REPL, and when should I use it?

The **REPL** (read-evaluate-print loop) is the interactive prompt in Thonny's Shell panel. You type one line of MicroPython, the board runs it right away, and it prints the result. It is the fastest way to test a single idea on the real hardware.

The REPL is especially useful for testing an assistant's claims before you build a whole program on them:

```python
>>> import machine, os
>>> os.uname()          # which board and firmware am I running?
>>> dir(machine)        # does the function the assistant named exist?
>>> from machine import Pin
>>> led = Pin("LED", Pin.OUT)
>>> led.on()            # does the onboard LED respond?
```

Each line gives an answer in a second, and a wrong claim fails immediately instead of halfway through a long program.

Use the REPL for quick experiments, and use a saved file run with Thonny's Run button for anything you want to keep or repeat. Before you blame code for a problem, check that Thonny has selected the right interpreter: MicroPython on the board, not Python on your laptop. See [Chapter 10](chapters/10-pico-micropython/index.md).

### How do I convert an ADC reading to a voltage?

The Pico's **analog-to-digital converter** (ADC) measures a voltage between 0 V and 3.3 V. In MicroPython, `ADC.read_u16()` returns a whole number from 0 to 65535 that spans that range. To convert:

\[ V = \frac{\text{raw}}{65535} \times 3.3\ \text{V} \]

**Example.** A raw reading of 32768 gives \( 32768/65535 \times 3.3 \approx 1.65 \) V, about half of 3.3 V, as expected for a reading near the middle of the range.

The same scale converts other quantities. A linear potentiometer with a known rotation range gives an angle of \( \theta = (\text{raw}/65535) \times \theta_\text{travel} \). PWM output uses the same 0 to 65535 scale in the other direction: `duty_u16` equals the duty fraction times 65535.

Check an assistant's conversion with two special values: a raw reading of 0 must give 0 V, and 65535 must give 3.3 V. A formula that divides by 4095 or 1023 was written for a different ADC or board. Try the [Duty Cycle and ADC Calculator](sims/duty-cycle-adc-calculator/index.md), and see [Chapter 10](chapters/10-pico-micropython/index.md).

### How does pulse width modulation control a hobby servo?

**Pulse width modulation** (PWM) switches a pin rapidly on and off. The fraction of each cycle that the pin is on, the **duty cycle**, carries the information. In MicroPython, `duty_u16` sets it on a 0 to 65535 scale.

A hobby servo reads the *width* of each pulse as an angle command:

- The period is 20 ms, so the PWM frequency is 50 Hz.
- A 1.0 ms pulse commands one end of travel, and a 2.0 ms pulse commands the other.
- That makes `duty_u16` run from about 3277 (1.0/20 × 65535) to 6554 (2.0/20 × 65535).

**Example check.** The middle of the range, a 1.5 ms pulse, should be \( 1.5/20 \times 65535 \approx 4915 \). If an assistant's code sends 32768 to a servo, it is treating the servo like an LED dimmer, and the servo may slam against its stop.

Clamp the commanded angle in code, start at 90°, and power the servo from a separate supply with a shared ground. See [Chapter 12](chapters/12-sensors-actuators/index.md) and [Chapter 10](chapters/10-pico-micropython/index.md).

### Why should I wire buttons to ground with Pin.PULL_UP, and what is debouncing?

A **pull-up resistor setting** connects an input pin weakly to 3.3 V inside the chip, so it reads 1 when nothing is connected. Wire the button between the pin and ground. Pressing the button connects the pin to ground, and it reads 0.

```python
from machine import Pin
button = Pin(14, Pin.IN, Pin.PULL_UP)   # pressed reads 0
```

This course avoids `Pin.PULL_DOWN` with a button to 3.3 V, because it can misread on some Pico 2 family chips. Pull-up wiring works on both lab boards.

**Switch debouncing** deals with a mechanical fact: a button's contacts bounce for a few milliseconds when pressed, so one press can look like several. To debounce in code, ignore any change that comes too soon after the last accepted one. Use `time.ticks_ms()` and `time.ticks_diff()` to measure the time since the last change, because they handle the counter's wrap-around safely.

If an assistant's code counts three presses for one push, missing debouncing is the first suspect. See [Chapter 10](chapters/10-pico-micropython/index.md).

### How do I use Ohm's law to size an LED resistor?

**Ohm's law** is \( V = IR \): the voltage across a resistor equals the current through it times its resistance. An LED needs a resistor in series to limit its current. Size it with:

\[ R = \frac{V_\text{supply} - V_F}{I_\text{target}} \]

where \( V_F \) is the LED's forward voltage from its data sheet. Then round **up** to the next standard value.

**Example.** For a red LED on a 3.3 V Pico pin, assume \( V_F \approx 2.0 \) V (check your LED's data sheet) and a target of 5 mA, the course's limit for a Pico pin. Then \( R = (3.3 - 2.0)/0.005 = 260\ \Omega \). Round up to 330 Ω, the course's safe default for a red LED. The actual current is \( 1.3/330 \approx 3.9 \) mA, under the limit. The resistor's power is \( I^2R \approx 5 \) mW, far below a typical 0.25 W rating.

A handy shortcut: volts divided by kilohms gives milliamps. Check an assistant's resistor value with the same formula, and check its power rating too. See [Chapter 11](chapters/11-electricity-circuit-safety/index.md).

### What are the Pico's voltage limits, and when do I need a voltage divider?

Only signals between 0 V and 3.3 V may go on a Pico GPIO pin. A 5 V signal can damage the pin. Check each board's data sheet for its exact limits.

Many sensors, such as the HC-SR04 ultrasonic distance sensor, output 5 V signals. A **voltage divider**, two resistors in series, scales that signal down:

\[ V_\text{out} = V_\text{in}\,\frac{R_2}{R_1 + R_2} \]

**Example.** With \( R_1 = 2.2\ \text{k}\Omega \) on top and \( R_2 = 3.3\ \text{k}\Omega \) to ground, a 5 V echo signal becomes \( 5 \times 3.3/5.5 = 3.00 \) V, safely under the limit. Check the worst case using the resistors' tolerances, since real resistors vary from their marked values.

Motors and servos need a different rule. They get their own separate power supply, never a GPIO pin's power, and the grounds of the supply and the Pico are joined so the signal has a common reference.

If an assistant's wiring plan connects a 5 V output straight to a pin, reject it. Practice with the [Voltage Divider Pin Safety](sims/voltage-divider-pin-safety/index.md) MicroSim, and see [Chapter 11](chapters/11-electricity-circuit-safety/index.md).

### What is a transducer equation?

A **sensor** turns a physical quantity, such as distance or temperature, into an electrical signal. The **transducer equation** turns that signal back into the quantity. Together they form a sensor chain: quantity, then signal, then ADC counts or time, then a number with a unit.

**Example.** The HC-SR04 ultrasonic sensor reports distance as the duration of an echo pulse. Sound travels about 0.0343 cm per microsecond at about 20 °C, and the pulse covers the distance twice (out and back), so:

\[ d\ (\text{cm}) = \frac{t_\text{echo}\ (\mu\text{s}) \times 0.0343}{2} \]

An echo of 1,000 µs means about 17 cm. Cold air slows sound, which changes the result by a few percent.

Check the constants in any transducer equation, including one from an assistant, against the data sheet and against two known points, such as a ruler at 10 cm and at 30 cm. When a reading is wrong, test one link of the chain at a time. See [Chapter 11](chapters/11-electricity-circuit-safety/index.md) and [Chapter 12](chapters/12-sensors-actuators/index.md).

### What is the difference between random error and systematic error?

**Random error** scatters readings unpredictably above and below the true value. Averaging reduces it: the uncertainty of a mean shrinks as \( 1/\sqrt{n} \), so four times as many readings halve it.

**Systematic error** pushes every reading the same way by about the same amount. Averaging cannot remove it, because every reading carries the same offset. Only comparison with a **reference standard**, followed by calibration, can find and correct it.

**Example.** Timing a pendulum by hand, your reaction time varies from swing to swing. That is random error, and timing ten swings instead of one reduces it. But if the ruler you used to measure the pendulum's length starts 2 mm from its end and you did not notice, every length is 2 mm short. That is systematic error, and no amount of repetition will reveal it.

Ask yourself which kind dominates before you decide what to do. More readings fix one kind, and a reference fixes the other. See [Chapter 13](chapters/13-measurement-uncertainty/index.md).

### What is calibration?

**Calibration** is comparing an instrument's readings with known reference values, fitting a line through the pairs, and then inverting that line to convert future readings into calibrated values. It removes systematic error, but only inside the range you tested.

**Example** with a load cell:

1. Place known masses of 0, 100, 200, and 500 g on it and record the raw counts.
2. Fit a line: counts = \( a + b \cdot m \).
3. Invert it for use: \( m = (\text{counts} - a)/b \).
4. Check with a mass you did not use in the fit, such as 300 g.

The calibration is trustworthy between 0 and 500 g. A reading for 900 g is an extrapolation: the line may still hold, but you have no evidence that it does. A load cell also gives only millivolts, so it needs an amplifier module before the Pico can read it.

When an assistant gives you a sensor's "calibration constants," treat them as typical values, not your sensor's values. Calibrate your own. Try the [Calibration Line Explorer](sims/calibration-line-explorer/index.md), and see [Chapter 13](chapters/13-measurement-uncertainty/index.md).

### What does a moving average filter do, and what does it cost?

**Signal noise** is the random variation in a sensor's readings. A **moving average filter** replaces each reading with the average of the last \( N \) readings. It reduces random noise by about a factor of \( \sqrt{N} \).

The cost is **delay**. Because the filter averages over past readings, its output lags behind real changes. A larger \( N \) gives a smoother signal and a slower response.

| Window \( N \) | Noise reduction | Response to a sudden change |
|---|---|---|
| 1 | none | immediate |
| 4 | about half | a few samples late |
| 16 | about one quarter | many samples late |

**Example.** A distance sensor watching a moving cart is noisy by ±1 cm. A 16-sample window smooths that well, but at 10 samples per second the filtered position trails the true position by about 0.75 s, half the window. That is fine for a slowly cooling mug, and a real problem for a stop decision.

A higher **sampling rate** gives more readings per second to average, which shortens the delay for the same \( N \). Choose \( N \) from how fast the real signal changes. See [Chapter 13](chapters/13-measurement-uncertainty/index.md).

### How do uncertainties combine when I multiply measured values?

For a result that is a product or quotient of measured values, **uncertainty propagation** adds the *relative* uncertainties by squares:

\[ \frac{u_R}{R} = \sqrt{\left(\frac{u_a}{a}\right)^2 + \left(\frac{u_b}{b}\right)^2} \]

**Example.** The pod torque is \( \tau = mgd \). The pod's mass is 50.0 ± 0.5 g, a 1.0% uncertainty, and the distance is 150 ± 2 mm, a 1.3% uncertainty. Treat \( g \) as exact. Then \( \sqrt{1.0^2 + 1.3^2} \approx 1.7\% \), and 1.7% of 0.0736 N·m is 0.0012 N·m. Its first digit is 1, so keep two significant figures: \( \tau = 0.0736 \pm 0.0012 \) N·m.

Two lessons follow. First, the largest relative uncertainty dominates, so improve that measurement first. Here a better length measurement helps more than a better scale.

Second, a small object on a coarse scale can carry a huge relative uncertainty. A 2 g part on a scale with 1 g steps is uncertain by 25% from resolution alone (half a step, 0.5 g, out of 2 g). Weigh ten identical parts together and divide by ten, and the resolution contribution falls to 2.5%.

When an assistant reports a result with an uncertainty, ask which inputs it included and how it combined them. See [Chapter 13](chapters/13-measurement-uncertainty/index.md).

### What is a CSV file, and how should I structure a data log?

A **CSV file** (comma-separated values) is a plain text table with one row per line and commas between columns. Nearly every analysis tool can read it, and you can open it in any text editor to check it.

Structure a log by these rules:

- Put units in the header names, such as `time_s` and `temp_C`.
- Write one row per sample.
- Put only numbers in data cells, with no units or comments mixed in.
- On a Pico, log elapsed time since the program started. On a computer, use ISO 8601 clock times such as `2026-12-08T18:07:18`.
- Flush or close the file so the last rows are not lost.

**Example** on a Pico:

```python
import time
start_ms = time.ticks_ms()
with open("cooling.csv", "w") as f:
    f.write("time_s,temp_C\n")
    # each sample: f.write(f"{elapsed_s:.1f},{temp_c:.2f}\n")
```

Use `"w"` to start a fresh file and `"a"` to add to one. Do not log faster than you need, since the board's storage is small. See [Chapter 14](chapters/14-logging-plotting-models/index.md).

### What are fit residuals, and what do they tell me?

A **fit residual** is the difference between a measured value and the value the fitted model gives at the same point: measured minus fitted. Plotting the residuals is the best test of whether a fit worked.

- **Random scatter around zero** means the model's form fits the data, and what remains is noise.
- **A pattern**, such as a curve, a U-shape, or a steady trend, means the form or a parameter is wrong.

**Example.** A cooling mug of water is fitted with a straight line of temperature against time. The fit looks reasonable, but the residuals form a clear U: positive at the start and end, negative in the middle. That pattern says the data are curved, so a straight line is the wrong form. Newton's law of cooling predicts exponential decay, so plotting \( \ln(T - T_\text{room}) \) against time straightens it. A line fit to *that* gives patternless residuals.

A high correlation value alone can hide this problem, so always look at the residuals. The [Residual Pattern Reader](sims/residual-pattern-reader/index.md) gives you practice. See [Chapter 14](chapters/14-logging-plotting-models/index.md).

### What is a factor of safety?

A **factor of safety** is a part's capacity divided by the demand on it, for the same way of failing:

\[ \text{FoS} = \frac{\text{capacity}}{\text{demand}} \]

A factor of 2 means the part can carry twice what you expect it to carry. The margin covers what you cannot predict exactly: material variation, loads you did not model, wear, and measurement uncertainty.

**Example.** The course's SV-9 servo has a data sheet stall torque of 0.15 N·m at 4.8 V, the row the book uses for the lab's 5.0 V supply. Requiring a factor of safety of 2 sets the working limit at 0.075 N·m. The pod-and-link load of 0.092 N·m exceeds that limit. Its factor of safety is only \( 0.15/0.092 \approx 1.6 \), so the design fails the requirement.

"Same way of failing" matters: stall torque is a capacity for holding, so compare it with a holding demand. Material property values from memory, including an assistant's, are typical values to confirm on a data sheet. See [Chapter 9](chapters/09-mechanics-models-ai/index.md).

### What are work, energy, power, and efficiency?

**Work** is a force along the direction of motion times the distance moved, measured in joules: \( W = Fd \). Lifting an object stores that work as potential energy, and work done against friction becomes heat. **Power** is the rate of doing work, \( P = W/t \), measured in watts. **Efficiency** is useful output divided by input, and it can never exceed 100%.

**Example.** A servo lifts the 50 g pod 0.10 m in 0.5 s.

- Work: \( 0.050 \times 9.81 \times 0.10 \approx 0.049 \) J
- Mechanical power: \( 0.049 / 0.5 \approx 0.098 \) W
- If the servo draws 0.5 W from its supply during the lift (a hypothetical figure you would measure), its efficiency is about \( 0.098/0.5 \approx 20\% \).

Energy bookkeeping is also a strong check on an assistant's answer. A **conservation law check** asks whether energy appears from nothing. A reply that claims more than 100% efficiency, or more energy out than in, is wrong, whatever its other steps say.

**Temperature and heat** are different quantities. Temperature, in °C or K, says how hot something is. Heat, in joules, is energy transferred because of a temperature difference. Track energy through a system with the [Energy Ledger Explorer](sims/energy-ledger-explorer/index.md), and see [Chapter 9](chapters/09-mechanics-models-ai/index.md).

### What is a decision matrix?

A **decision matrix** is a table that scores design alternatives against weighted criteria. Each alternative gets a score on each criterion, each score is multiplied by its criterion's weight, and the weighted scores are summed. The highest total suggests a winner.

It belongs to a larger **trade study**. First you screen out alternatives that fail a requirement, writing down the reason for each. Then you score only the survivors in the matrix.

Two rules keep the matrix honest:

- Write the weights **before** you score any alternative, and be able to defend each weight.
- Run a **weight sensitivity check** afterward, changing each weight within a range you could defend, to see whether the winner changes.

**Example.** Three sensor mounts are scored on cost, stiffness, and ease of printing. If the winner changes when cost's weight moves from 30% to 25%, the decision rests on one opinion, not on the designs. Explore this with the [Decision Matrix Weight Explorer](sims/decision-matrix-weight-explorer/index.md), and see [Chapter 15](chapters/15-engineering-design-ai/index.md).

### What are degrees of freedom in a robot arm?

The **degrees of freedom** (DoF) of an arm are the number of independent motions its joints allow, usually one per joint. They decide what the arm can control.

The course's two-joint arm has 2 degrees of freedom: a shoulder and an elbow moving in one plane. With 2 DoF, it can place its hand at a chosen position (\( x, z \)) in that plane, but it cannot also choose the hand's pointing angle. A third joint at the wrist would add that. Full desktop arms like the lab's SO-ARM101 kits have more joints, so they can control both position and orientation over a larger workspace.

Each joint also has **joint limits**, the range of angles it is allowed to use. Set them inside the mechanical stops, so the motor never drives into a hard end. A pose within the limits can still be unsafe, though. On the course's two-joint arm, about 29% of the joint-limit rectangle exceeds the 0.075 N·m shoulder torque rule. See [Chapter 16](chapters/16-robot-arms-safe-ai/index.md) and the companion [Controlling a Robot Arm](https://dmccreary.github.io/robot-arm/) book.

### What is the difference between repeatability and accuracy for a robot arm?

**Robot repeatability** is how closely an arm returns to the same pose when sent there again and again. It is precision applied to a landing point. **Accuracy** is how far the average landing point is from the target. An arm can be very repeatable and still inaccurate, landing in a tight cluster 5 mm from where it should.

The fixes differ. Poor accuracy is usually a systematic offset, so **joint calibration** fixes it: measure each joint's actual angle against a reference, fit a line, and invert it in your code. Poor repeatability comes from things calibration cannot fix, such as gear slack, a loose servo horn, or a sagging supply.

**Example.** If each joint of the two-joint prototype returns to within ±1° (an illustrative figure), the hand at the home pose (30°, 60°) moves by at most 4.6 mm. That is your prediction. To measure, send the arm home ten times from different directions, mark each landing point from a straight-on photo with a ruler in frame, and report the largest distance from the mean. The mean's offset from the target is the accuracy.

The **arm workspace** is the set of points the hand can reach with its links and joints. Two 0.10 m links reach anywhere from 0 to 0.20 m from the shoulder if the joints turn freely, but joint limits and the torque rule cut that down to a smaller usable region. See [Chapter 16](chapters/16-robot-arms-safe-ai/index.md).

## Common Challenge Questions

### Why does my assistant give different answers to the same question?

There are three common reasons:

- **Probabilistic output.** The model picks each token from a probability distribution, so two runs of the same prompt can take different paths, especially on long or open-ended answers.
- **Different context.** Earlier messages, saved memory, or attached files may differ between the two chats, and all of them shape the reply.
- **Different model version.** The product may have changed models between your two attempts.

Treat a difference between runs as useful information, not as noise to average away. If two runs disagree on a number, at least one is wrong, and the disagreement points you at the step to check.

When you compare two versions of a prompt, which the book calls **prompt comparison**, change only one line, and run each version several times in fresh conversations. One run of each is not enough to tell a real improvement from chance.

**Example.** Ask for a servo's torque limit three times in fresh chats and get 0.18, 0.15, and 0.18 N·m. That spread tells you to look up the data sheet, which shows the value depends on supply voltage. See [Chapter 2](chapters/02-how-ai-assistants-work/index.md) and [Chapter 4](chapters/04-context-privacy-iteration/index.md).

### The assistant forgot my board and units partway through a long chat. What happened?

Most likely **context overflow**. Every chat has a fixed context window. When the conversation grows past it, the product silently drops or compresses the oldest messages. The instructions you gave first, such as "use SI units" and "my board is a Pico 2 W," are the first to go. Nothing on the screen tells you.

A second cause is the opposite problem. A very long chat may still hold your instruction, but it is buried among many later messages, and the model may not weigh it well.

To fix it:

1. **Restate the key facts** (units, board, supply) in every request that matters.
2. Or do a **fresh conversation reset**: start a new chat and paste a short summary containing only verified facts. Do not carry over the assistant's unchecked claims.
3. Check whether the product's **saved memory** is bringing old facts back into the new chat, since saved memory persists across chats.

**Example.** After 30 messages, an assistant starts giving `Pin(25)` and inches. A new chat that opens with "Raspberry Pi Pico 2 W (RP2350), MicroPython, SI units" fixes both. See [Chapter 2](chapters/02-how-ai-assistants-work/index.md) and [Chapter 4](chapters/04-context-privacy-iteration/index.md).

### The assistant agreed with me. Does that mean I am right?

Not necessarily. Agreement is weak evidence, for two reasons.

The first is **leading question bias**. The way you phrase a question pulls the reply toward the answer you seem to want. "My calculation shows 0.07 N·m, so the servo is fine, right?" invites a yes. "Here are the givens. Find the torque and compare it with the limit" does not.

The second is that assistants share much of their training data. When two assistants agree, they may be repeating the same common mistake. The book treats a **cross-assistant check** as a pointer: disagreement tells you where to look, but agreement does not settle anything.

What does count as strong evidence is a check that shares no step with the original route:

- An **independent method**, such as taking moments about a different point
- A **primary source**, such as the part's data sheet
- A **measurement** of the real system

The practical rule from [Chapter 4](chapters/04-context-privacy-iteration/index.md) is to give the assistant facts and withhold your verdict. See also [Chapter 5](chapters/05-verifying-ai-output/index.md).

### My prediction and the assistant's answer disagree. What should I do?

Do not average them, and do not assume the assistant is right. When a prediction and a reply differ by more than your tolerance, one of three suspects is wrong: the reply, your prediction, or the problem statement you gave the assistant.

Work through them in order:

1. **Check the reply for self-consistency.** Do its steps and verdict agree with each other?
2. **Find the first wrong step.** Check each step against its own inputs.
3. **Ask for the assistant's assumption list** and compare it with your problem card. Look for a hidden assumption it made or a missing constraint you forgot to give.
4. **Re-examine your prediction.** Did you leave out a load or use a wrong value?
5. If it is still unresolved, use an **independent method** or a **measurement** to break the tie.

**Example.** Your prediction of 0.092 N·m and the reply's 0.1104 N·m differ. Step 3 reveals the reply placed the link's weight at its end. Your prediction survives, and you log the decision and the reason. Sometimes the prediction is the one that fails, and that is equally useful to learn. See [Chapter 5](chapters/05-verifying-ai-output/index.md).

### My code runs without errors but gives the wrong answer. How do I find the bug?

That is a **logic error**: the program finishes and gives a wrong answer with no message. A clean run is not evidence of a correct program. Here is a dependable way to find the bug:

1. **Get an expected answer another way**, such as a hand calculation, so you know what "right" is.
2. **Print the values at each step** (print debugging). Compare each printed value with what you expect. The first one that differs is close to the bug.
3. **Shrink the program** into a minimal failing example, so only the faulty part remains.
4. **Write a test case** that would have caught the bug, and keep it.

**Example.** A torque function returns 1,000 times the expected value. Printing each variable shows `arm_m = 150`. The length was passed in millimeters to a function that expects meters. Putting the unit in every variable name, such as `arm_mm` and `arm_m`, makes this mistake visible at a glance, because Python never checks units.

Good test cases include edge cases such as zero and an empty list, and their expected values must be worked out independently. See [Chapter 8](chapters/08-errors-ai-code-debugging/index.md) and [Chapter 7](chapters/07-python-fundamentals/index.md).

### How do I read a Python error message?

Read it from the **bottom up**:

1. The **last line** gives the exception name and a message.
2. The line above it shows the **code** that failed.
3. Above that are the **file name and line number**.

**Example:**

```text
Traceback (most recent call last):
  File "torque.py", line 6, in <module>
    torque_nm = mass_kg * G_MPS2 * arm_m
NameError: name 'arm_m' is not defined
```

The last line says Python met a name, `arm_m`, that was never defined. The code and line number show where. But the line Python reports is where it *noticed* the problem, which may not be where the mistake *is*. Here the real cause may be on an earlier line that created the variable as `arm_mm`.

Python's exact wording changes between versions, so read the idea of the message, not its precise text. When you ask an assistant for help, paste the full message, not a paraphrase. See [Chapter 8](chapters/08-errors-ai-code-debugging/index.md).

### An assistant's Pico code doesn't work on my board. Why?

The most likely cause is **outdated Pico advice**: an answer that was right for an older board, older firmware, or a different device. Assistants produce it often, because most Pico code they learned from was written for the original Pico or for other boards.

Common examples:

| Outdated advice | Why it fails | Use instead |
|---|---|---|
| `Pin(25, Pin.OUT)` for the LED | The Pico 2 W's LED is not on GPIO 25 | `Pin("LED", Pin.OUT)` |
| `Pin.PULL_DOWN` with a button to 3.3 V | Can misread on some Pico 2 family chips | Button to ground, `Pin.PULL_UP` |
| `import board` or `digitalio` | That is CircuitPython, a different system | `from machine import Pin` |
| `RPi.GPIO` | That is for Raspberry Pi computers | `machine.Pin` |
| A 5 V sensor output to a pin | Can damage the pin | A voltage divider |

Check every Pico answer against four things: the **board** it assumes, the **firmware** it assumes, the **pin numbers** it uses, and the **voltage** on every wire. The best prevention is to name your exact board in the prompt, which makes the reply checkable at all. See [Chapter 10](chapters/10-pico-micropython/index.md).

### How do I check an assistant's wiring plan before I power it up?

Treat the plan as a claim, and run the same **electrical safety check** you use on your own circuits. It goes from paper checks to the first power-up, so the checks that cannot hurt anything come first:

1. Name the board, and for a full arm, which kit.
2. Read the supply, board, and part labels. Every voltage must match its part's rating.
3. List every wire going to a pin. Nothing may exceed the Pico's voltage limit of 3.3 V.
4. Check currents with Ohm's law. Every LED path needs an **LED current limiting resistor** and 5 mA or less from a pin.
5. Check each resistor's power, \( P = I^2R \).
6. Trace the breadboard strips against the plan.
7. With power off, test continuity between supply and ground. A beep means a **short circuit**.
8. Confirm servos and motors use a separate supply with a shared ground.
9. Power up with a hand near the plug, and measure against your predictions.

An **AI wiring advice check** adds one rule: the plan must give every resistor value and every voltage, so each one can be tested. A plan that says only "add a resistor" fails.

**Example.** A plan connects an HC-SR04 echo pin straight to GP3. Check 3 fails, because the echo is a 5 V signal, so add a voltage divider. Practice with the [Wiring Plan Checker](sims/wiring-plan-checker/index.md) and the [AI Circuit Advice Auditor](sims/ai-circuit-advice-auditor/index.md). See [Chapter 11](chapters/11-electricity-circuit-safety/index.md).

### My sensor reading looks wrong. How do I find the fault?

Use **hardware fault isolation**: split the failure into hardware, software, or assumption, and test each with a test whose result you predicted beforehand. Change one thing at a time.

A sensor reading passes through a chain: the physical quantity, the sensor's signal, the wiring, the ADC or timer, the code, and the transducer equation. Test one link at a time, starting from whichever is cheapest to check.

**Example.** An HC-SR04 distance sensor always reads 0 cm.

1. **Supply:** predict 5 V at the sensor's power pins, then measure with the multimeter.
2. **Divider:** predict about 3.0 V at the divider output during an echo, and check the resistor values.
3. **Wiring:** confirm the trigger and echo wires go to the GP numbers the code uses, by checking the pin table.
4. **Code:** print the raw echo time before converting it. A raw value of 0 means no echo was timed.
5. **Assumption:** is the target within range and wide enough to reflect sound?

Each test that matches its prediction clears one link. The first one that does not points at the fault. Practice with the [Actuator Chain Fault Finder](sims/actuator-chain-fault-finder/index.md), and see [Chapter 12](chapters/12-sensors-actuators/index.md).

### My measurements scatter a lot. Should I just take more readings?

Sometimes, but first decide which kind of error you are fighting.

More readings help with **random error**. The uncertainty of the mean shrinks as \( 1/\sqrt{n} \), so to halve it you need four times as many readings. Going from 10 readings to 40 is worth it. Going from 100 to 400 rarely is, because other contributions soon dominate.

More readings do **not** help with:

- **Systematic error**, which shifts every reading the same way. Averaging a biased scale's readings gives a precise wrong answer. Only a reference standard reveals it.
- **Resolution.** You cannot average your way below about half a display step reliably, and the book uses half a step as a minimum uncertainty.
- **A changing quantity.** If the thing you measure is drifting, such as a cooling mug, more readings track the change rather than reduce noise.

**Example.** Ten ultrasonic readings of a box 25.0 cm away scatter from 24.6 to 25.4 cm and average 25.0 cm. That is random error, and averaging helps. If they averaged 26.0 cm, more readings would not fix it. Check the temperature assumption in the speed of sound and the sensor's mounting instead. See [Chapter 13](chapters/13-measurement-uncertainty/index.md).

### Why doesn't my model match my measurement?

First, decide whether it really does not match. Compute the **gap**, measured minus predicted, and compare it with the error bars. A gap inside the combined uncertainty means the data cannot tell the model and the measurement apart.

If the gap is larger, do an **error source analysis**. List the suspects, then change one at a time:

- **Model assumptions:** are you outside the model's validity range?
- **Parameter values:** was a constant typical rather than measured?
- **Measurement errors:** is there a systematic error, such as an uncalibrated sensor?
- **Setup:** is the real system the one you modeled?

Use the **mean gap** to see the direction of the error and the **RMS gap** to see its size. A gap that is always on one side points to a systematic cause. A gap that grows with some input points to a model assumption breaking down.

**Example.** A pendulum's measured period is longer than \( 2\pi\sqrt{L/g} \) predicts, and the gap grows with swing angle. The small-swing assumption is failing. Measure at small angles, or use a model valid at larger ones. Fitting the model to the data would hide this. See [Chapter 14](chapters/14-logging-plotting-models/index.md) and [Chapter 9](chapters/09-mechanics-models-ai/index.md).

### How do I keep from becoming dependent on AI?

Dependence happens through **cognitive offloading** of the very skills you are in the course to build. The book offers several ways to notice it and correct it:

- **Unaided competence check.** Every so often, solve a problem of the kind you have been practicing with the chat closed and your notes away. If you cannot, the skill is not yet yours.
- **Retrieval practice.** Recall an idea from memory before you look it up or ask. Retrieval is what makes knowledge stick.
- **Watch your hint ladder rung.** If you always need the last rung, a full worked solution, on one topic, then the hints are not teaching you. Go back to an explanation and try again the next day.
- **The explain-back test.** Can you explain every sentence in your work with the chat closed? If not, you have text you do not own.
- **A study plan with AI** that also reserves time for work without it.

**Example.** After a week of AI-assisted torque problems, a student tries one on paper and stalls at locating the link's weight. That one gap is now the thing to practice. See [Chapter 6](chapters/06-learning-with-ai-integrity/index.md).

### Why can't I trust a citation an assistant gives me?

Because an assistant can produce an **invented reference**: a citation that looks complete, with authors, a title, and a year, but does not exist. Even a real citation may not say what the reply claims, or may describe conditions different from yours.

**Reference verification** asks four questions of every citation:

1. **Does it exist?** Find the actual document yourself.
2. **Does it match?** Are the title, author, and year as cited?
3. **Does it say it?** Find the line that supports the claim and read it.
4. **Does it fit?** Are its conditions, units, and version the same as yours?

**Example.** An assistant cites a handbook table for a servo's stall torque. The handbook exists, and the table exists, but it lists a different servo model and gives the value at 6.0 V. The citation passes questions 1 and 2 and fails questions 3 and 4.

When you cite a fact in your own work, cite the primary source you checked, not the assistant. Cite the assistant only for the specific help it gave. Rank sources with the [Source Trail Ranker](sims/source-trail-ranker/index.md). See [Chapter 5](chapters/05-verifying-ai-output/index.md).

### Why does an assistant make arithmetic mistakes?

A language model does not compute arithmetic the way a calculator does. It predicts the digits of an answer as tokens, based on patterns it has seen. For short, common calculations the prediction is usually right. For long numbers, many steps, or unusual values, it can be wrong while looking just as confident. Numbers are also often split into odd token pieces, which makes digit-level errors more likely.

**Arithmetic errors in AI** are especially dangerous in multi-step engineering problems, because one wrong digit early on carries through every later step.

Three defenses work well:

- **Hand calculation spot check.** Recompute the largest or oddest step yourself.
- **Magnitude check.** Compare the result with your prediction and a physical limit.
- **Code execution.** If the assistant can run code, ask it to compute with a program, then read that program's inputs and units.

For a one-line calculation, such as Ohm's law, the fastest and cheapest option is usually to do it yourself. See [Chapter 2](chapters/02-how-ai-assistants-work/index.md) and [Chapter 5](chapters/05-verifying-ai-output/index.md).

### What should I do with an outlier in my data?

An **outlier** is a data point far from the rest. Handle one by a rule, not by how it looks:

1. **Write the rule before you collect data.** For example: "Exclude any distance reading of 0 cm, which marks a sensor timeout," or "Flag any reading more than three standard deviations from the mean of its neighbors."
2. **Flag it in the analysis**, and exclude it there if the rule says to.
3. **Never delete it from the raw data file.** The raw file is your record of what happened.
4. **Report it**: how many points the rule excluded and why.
5. **Investigate it.** An outlier sometimes reveals a real effect, such as a loose wire or a reflection.

Deleting points after you see them, because they spoil a fit, is fabricating data, even if you did not invent any numbers.

When you use AI for analysis, tell it not to drop or change rows silently, and print the row count before and after each step so you can see any change. See [Chapter 14](chapters/14-logging-plotting-models/index.md).

### Why did an assistant's CAD dimensions or "this will fit" claim fail?

A text-based assistant has firm **AI geometry limits**. It reads and writes text. It does not see your part, cannot run an interference check, does not know your 3D printer's tolerances, and cannot confirm that a file is watertight enough to slice. When it says a part "fits," that word did not come from any measurement.

What it can do is useful: write a parameter table or a CAD script, do arithmetic with named dimensions (which you check), explain a CAD error message, and suggest features to consider, such as fillets or clearance.

Give every claim in an assistant's dimension table one of three verdicts:

- **Matches the request:** check it by comparing with what you asked for.
- **Wrong:** find it by comparing with a rule or a calculation.
- **Cannot be judged from text:** it needs a CAD check, an instrument, or a printed test part.

**Example.** "A 10.0 mm hole fits a 10.0 mm pin" may match your request and still fail, because a printed hole typically comes out smaller than drawn. Only a test print shows by how much. Practice with the [AI CAD Claim Auditor](sims/ai-cad-claim-auditor/index.md). See [Chapter 15](chapters/15-engineering-design-ai/index.md) and the [3D Printing Course](https://dmccreary.github.io/3d-printing-course/).

## Best Practice Questions

### How should I write a prompt about hardware?

Name the exact device. An assistant's hardware answer is a claim about one board, one firmware, and one set of parts. If you do not say which, it will guess, usually the most common device in its training data.

The book's prompt template from [Chapter 4](chapters/04-context-privacy-iteration/index.md) has a **Device** field for this. Fill in the board, firmware version, part model, supply voltage, and the pins you are using. If a full lab arm is involved, name which one: the Feetech-servo kit or the Hiwonder kit.

**Example:**

```text
Role: Act as a skeptical lab reviewer.
Goal: List likely causes of a servo twitching while holding one angle.
Device: Raspberry Pi Pico 2 W (RP2350), MicroPython (version from os.uname()),
  SV-9 hobby servo signal on GP15, separate 5.0 V servo supply, shared ground.
Observations: twitch about twice per second; supply measured 4.7 V while twitching.
Format: a ranked list, each cause with one test I can run, and a last line
  "Most likely cause: ___".
```

Write your own short list of likely causes before you send it, so you can compare. Name the board in your lab report too. See [Chapter 10](chapters/10-pico-micropython/index.md).

### What should I never paste into an AI assistant?

Anything private, secret, or restricted. Before you press send, run the book's **one-minute privacy check** on your prompt and attachments:

1. Look for **people**: names, ID numbers, emails, addresses, photos.
2. Look for **secrets**: passwords, tokens, API keys, and network names, including inside code and screenshots.
3. Look for **confidential material**: anything marked confidential, covered by an agreement, or labeled by your instructor as not to share, such as an exam question.
4. Look for long passages of **someone else's work**.

Then give each item one of three outcomes: send it as it is, send it after removing or replacing the private part, or do not send it.

**Example.** A data logging script contains your Wi-Fi password. Replace it with a placeholder such as `"YOUR_PASSWORD"` before pasting. If you already sent a secret, change it. Deleting the chat does not unsend it.

Remember that some products keep a **saved memory** that persists across chats. Send the least the task needs. Practice with the [Privacy Check Sorter](sims/privacy-check-sorter/index.md), and see [Chapter 4](chapters/04-context-privacy-iteration/index.md).

### How do I disclose and cite my AI use?

The course AI policy asks for three things: disclose AI help in what you submit, cite it, and keep an **AI use log**. Your instructor's syllabus wins wherever it differs.

An **AI use disclosure** is a short statement with your submission. **Example:** "I used an AI assistant to explain the period formula and to find an error in my setup. I wrote the solution and ran the checks myself. See my AI use log, entries 4 and 5."

Each **AI use log** entry has six parts:

1. Date
2. Assistant and version, as exactly as the tool shows it
3. Request: what you asked, in specific terms
4. Use: which part of the reply you used
5. Check: what you did to test it
6. Decision: what you kept, changed, or rejected

An **AI citation** credits the specific passage or help the assistant gave. A *fact*, such as a material property, is cited to the primary source you checked it against, not to the assistant.

Fill in the log entry at the time, before you close the chat, because the check and decision fields are the first to go vague. See [Chapter 6](chapters/06-learning-with-ai-integrity/index.md) and [Chapter 17](chapters/17-communication-capstone/index.md).

### Who owns AI-generated work, and what about intellectual property?

**Intellectual property** (IP) is the set of legal rights that let people control what they create, such as writing, images, software, CAD models, and inventions. It touches AI use in two places:

- **What you paste** may belong to someone else. A few numbers from a data sheet are one thing. Three pages of a textbook are another, and pasting them may break the license or the service's terms. **Confidential information**, such as material covered by an agreement or marked not to share, needs permission before it goes into any prompt.
- **What comes back** has uncertain ownership. The rules for AI-generated text, images, and code differ by country and by service, and they are still changing.

The book does not give legal advice. Its rules are practical: follow your course or employer policy, say when you used an assistant, name your sources, and check the license before you reuse code or a model. If a passage from an assistant looks unusually polished, look for its source, since it may closely follow something the model learned from.

**Academic integrity** asks whether the AI use is allowed, whether the work is still yours, whether the help is disclosed, and whether it rests on real data. Whatever the answer on ownership, **accountability for AI output** stays with you.

**Example.** An assistant's bracket design note closely matches a published guide. Cite the guide, not the assistant, and check its license. See [Chapter 4](chapters/04-context-privacy-iteration/index.md) and [Chapter 6](chapters/06-learning-with-ai-integrity/index.md).

### How can I use AI to study without weakening my learning?

Use techniques that keep you doing the thinking:

- **Socratic tutoring prompt.** Tell the assistant to ask you questions and withhold answers.
- **Hint ladder.** Ask for the faintest help first, one rung at a time: name the idea, then a guiding question, then the setup, then an equation with one blank, and only then a similar solved problem. Try again after each rung.
- **Explain-back technique.** Explain the idea in your own words and ask the assistant to find gaps.
- **Analogy request**, followed by an **analogy breakdown**: ask where the analogy stops working.
- **Misconception diagnosis.** Show your wrong answer and ask what belief would produce it.
- **AI-generated practice problems.** Solve them before you see the key, and remember the key may be wrong.

**Example Socratic prompt:**

```text
I'm learning to find the torque from a link's weight. Act as a tutor.
Ask me one question at a time. Do not give the answer or the formula
unless I ask for a hint, and then give only the smallest hint.
```

Record the highest hint rung you needed, since that shows what to practice. Climb the [Hint Ladder Climber](sims/hint-ladder-climber/index.md), and see [Chapter 6](chapters/06-learning-with-ai-integrity/index.md).

### When should I not use AI?

The book names five situations where the right choice is to work without an assistant:

- **The rules say no.** An assignment, quiz, or exam forbids AI.
- **It is your first attempt at a new skill.** The attempt-first rule comes before any help.
- **You could not check the answer.** You have no estimate, no data sheet, and no test, so you could not tell a right reply from a wrong one.
- **It is a hardware safety decision.** Whether a supply label matches an arm, or whether an emergency stop works, must be checked by you, because the assistant cannot see your bench.
- **The content is private or restricted**, such as an exam question marked not to share.

A sixth, practical case comes from [Chapter 11](chapters/11-electricity-circuit-safety/index.md): when the task is a one-line calculation. Ohm's law takes ten seconds by hand, is easier to check, and uses no data center.

**Example.** Before powering a servo, you are tempted to ask, "Is it safe to plug in this adapter?" The assistant cannot read the label in your hand. Read the label yourself, compare it with the arm's rating, and ask your instructor if you are unsure. See [Chapter 6](chapters/06-learning-with-ai-integrity/index.md).

### How do I choose which check to run on an AI answer?

Match the check to the kind of claim. Each check catches a particular kind of error, and running the wrong one can let an error through.

| Claim type | Checks that catch errors in it |
|---|---|
| A number | Unit check, magnitude check, hand calculation spot check |
| A direction or change | Sign and direction check |
| A formula | Dimensional analysis, limiting case, special value, conservation law |
| A chain of reasoning | Self-consistency check, first wrong step |
| A fact or property | Primary source, data sheet, handbook |
| A citation | Reference verification |
| A verdict | Compare it with the requirement yourself |

Run the cheapest checks first. The book's verification checklist goes from a prediction and unit check, which take seconds, to a source lookup and a measurement, which take longer. Stop when the stakes are covered.

**Example.** An assistant claims a beam's deflection *decreases* as its length increases. A unit check passes, because the units are fine. A limiting case check catches it immediately: a very long beam should sag more, not less. Practice this matching with the [Check Selector Drill](sims/check-selector-drill/index.md), and see [Chapter 5](chapters/05-verifying-ai-output/index.md).

### How do I judge whether a source is reliable?

The book's **source reliability** test asks four questions:

- **Accountability:** who stands behind it, and would they correct an error?
- **Closeness:** is it the **primary source**, the party that measured, built, or defined the thing, or a copy of a copy?
- **Conditions and version:** does it apply to your part, revision, temperature, and supply?
- **Traceability:** can you follow each number back to where it came from?

A manufacturer's **data sheet** usually scores best for a part's ratings, but read it carefully. Typical values are not guarantees, and many ratings depend on conditions. An **engineering handbook** is good for confirming an established formula and the loading case it applies to.

**Example.** A forum post says a servo's stall torque is 0.18 N·m. The data sheet says 0.18 N·m at 6.0 V and 0.15 N·m at 4.8 V. On the lab's 5.0 V supply, the forum figure overstates the servo's strength by 20%. The forum was not exactly wrong. It left out the condition that mattered.

Rank example sources with the [Source Trail Ranker](sims/source-trail-ranker/index.md), and read a real data sheet with the [Datasheet Claim Reader](sims/datasheet-claim-reader/index.md). See [Chapter 5](chapters/05-verifying-ai-output/index.md).

### How should I review code an assistant wrote before running it?

Read it before you run it, and run it before you trust it. Save the suggestion in a **new file** rather than over your working version, so you can always go back.

Then go through the book's **code review checklist**:

- [ ] **It runs.** No syntax or runtime errors.
- [ ] **Names exist.** Every function and module is real, checked with `dir()` or the documentation.
- [ ] **Units are consistent.** Units appear in variable names and match across calls.
- [ ] **A known answer matches.** A test case you worked out by hand gives the expected value.
- [ ] **Edges are tested.** Zero, negative values, an empty list, and limit values behave correctly.
- [ ] **Assumptions are stated.** Comments say what the code assumes.
- [ ] **Nothing hides failure.** No bare `except:` that silently swallows errors.
- [ ] **Nothing moves hardware before review.** A person has read any code that drives a motor or servo.

For each line you are unsure of, ask what goes in, what comes out, and what it assumes, or run that line alone in the REPL. The [AI Snippet Inspector](sims/ai-snippet-inspector/index.md) gives you code to review. See [Chapter 8](chapters/08-errors-ai-code-debugging/index.md) and [Chapter 7](chapters/07-python-fundamentals/index.md).

### How do I ask an assistant for help debugging?

Give it what a skilled human helper would need. A good debugging request includes:

- The **exact error message**, pasted in full, not paraphrased
- A **minimal failing example**, not your whole project
- Your **expected value** and the **actual value** you got
- The **language and version**, and for hardware code, the exact **board and firmware**
- **Nothing private**: no passwords, keys, or Wi-Fi credentials

Then ask for the **cause**, not just a fix. A fix without a cause teaches you nothing and may hide a second problem.

When the assistant returns a fix, **rerun all your tests**, not just the one that failed. A fix that breaks something else is common.

**Example request:**

```text
Python 3.12 on a laptop. This function should return 0.0184 N·m for
mass_kg=0.025, length_m=0.150 (a uniform link, weight at the midpoint).
It returns 0.0368. Minimal code below. Explain the cause before suggesting a fix.
```

Practice assembling requests with the [Debug Request Builder](sims/debug-request-builder/index.md). See [Chapter 8](chapters/08-errors-ai-code-debugging/index.md).

### How can I use AI for brainstorming without getting stuck on its first idea?

Use the assistant to **widen** the list of ideas, never to **pick** one. An AI-generated list is good at volume and variety. It is not good at judging your constraints, and the order of its list means nothing.

The risk is **idea fixation**: staying with the first idea you saw and developing it instead of searching further. A list causes this easily, because the first item looks like the leading candidate.

Three habits resist it:

1. **Sort the list by principle**, not by item. For a sensor mount, the principles might be clamping, snap-fit, magnet, adhesive, and fastener. Several list items may be the same principle.
2. **Ask what is missing.** Which principles have no ideas yet? Ask for ideas in those.
3. **Sketch several concepts** before you evaluate any, so each gets a fair look.

**Example.** An assistant's list for a sensor-pod mount starts with a snap-fit clip, and the team drifts toward it. Sorting by principle shows the list has four snap-fit variants and nothing using a magnet or a hook. That gap is where the next ideas come from. See [Chapter 15](chapters/15-engineering-design-ai/index.md).

### How do I make a decision matrix that is more than one person's opinion?

A decision matrix always contains judgment, in its weights and scores. The goal is to make that judgment visible and to test whether the result depends on it.

1. **Screen first.** Remove alternatives that fail a requirement, with a written reason for each.
2. **Write the weights before the scores.** Weights set after scoring tend to favor the option you already like.
3. **Defend each weight** with a reason tied to the need statement or requirements.
4. **Score with evidence**, such as a measurement, calculation, or data sheet value, wherever one exists.
5. **Run a weight sensitivity check.** Change each weight across a range you could defend, and see whether the winner changes.

A winner that survives every defensible weight change is a **decision**. A winner that flips when one weight moves a few points is a **guess** that depends on one opinion. That is worth knowing, and worth discussing with your team before you commit.

**Example.** Option B wins with cost weighted at 30%. At 25%, option C wins. The team now knows that the decision really turns on how much cost matters, and can settle that question directly. Try it with the [Decision Matrix Weight Explorer](sims/decision-matrix-weight-explorer/index.md). See [Chapter 15](chapters/15-engineering-design-ai/index.md).

### How do I use an assistant for data analysis safely?

**AI-assisted data analysis** works well when you can see and check every step. Four habits from [Chapter 14](chapters/14-logging-plotting-models/index.md) make it safe:

- **Paste the header and a few rows**, not necessarily the whole file. That shows the structure, and you run the resulting code on the full data yourself.
- **Forbid silent changes.** Say in the prompt that no rows may be dropped, filled in, or modified without being reported.
- **Print a row count** before and after each step. A count that changes without explanation means something was dropped.
- **Check one number by hand.** Pick one row and compute its result yourself.

**Example prompt line:** "Write Python that reads `cooling.csv` (columns `time_s,temp_C`) and plots temperature against time with labeled axes and units. Do not drop or change any rows. Print the number of rows read."

Read the code before you run it, and check that the plot's axes carry units. If the assistant offers a conclusion about what the data means, treat it as a claim. Deciding what a result means is your job, and the team AI agreement in [Chapter 17](chapters/17-communication-capstone/index.md) lists it as a task AI does not do.

### How do I keep my own voice when an assistant helps me write?

The rule from [Chapter 17](chapters/17-communication-capstone/index.md) is short: **AI writing assistance may change how a sentence says something. Only your notebook may change what it says.**

In practice:

- Write the first draft yourself, from your notebook.
- Ask the assistant to improve clarity or grammar, not to add content.
- **Compare every number** in the edited version with your draft and notebook. Assistants sometimes round, convert, or "improve" a number, and sometimes add a claim you never made.
- Reject any sentence you cannot explain.

**Author voice and ownership** means you can explain any sentence in your report with the chat closed. If an edited sentence says more than you measured, or uses a term you could not define, it is no longer yours.

**Example.** You wrote "The measured torque margin was not enough." The edited version says "The servo failed due to insufficient torque, consistent with industry findings." The edit invented a failure mode and an outside source. Keep your sentence. Practice spotting this with the [AI Edit or Invent Auditor](sims/ai-edit-or-invent-auditor/index.md).

### How should I keep an engineering notebook when I use AI?

An **engineering notebook** is a dated record written as you work, not afterward. In this course it follows a few rules:

- Write the **prediction before the measurement**, so it cannot be adjusted to fit.
- Name the **board and supply** for every hardware result.
- Record **raw numbers with units**, including readings you later exclude.
- Cross out mistakes rather than erasing them.

The notebook and your **AI use log** point to each other by entry number. A notebook line might read "torque setup checked with assistant, see AI log 7," and AI log entry 7 points back to that notebook page. Then any sentence in a report can be traced to the prompt that touched it.

The notebook feeds everything you write later. In **technical writing**, every number in a report comes from a notebook line and says whether it is *predicted* or *measured*. A **figure and caption** state the board, instrument, number of samples, what the error bars mean, any exclusions, and the finding. A **lab report** puts the prediction before the data and the AI statement last.

**Example.** A report claims a 3.8 mm placement error, and a reader asks where it came from. The answer is a notebook page with the date, ten trials, and the raw values. Find what is missing from sample logs with the [AI Log Gap Finder](sims/ai-log-gap-finder/index.md). See [Chapter 17](chapters/17-communication-capstone/index.md).

### How should a team agree on AI use?

Write a **team AI agreement** in the first week of a team project, keep it with the proposal, and have every member initial it. Settling the rules before a deadline makes shortcuts tempting.

The book's agreement covers:

- **Which tasks may use AI**, such as explaining, drafting code to be read, and editing wording, and which may not, such as inventing data, deciding what a result means, or approving a motion.
- **Logging:** everyone logs every use in the shared AI use log, under their own name.
- **Privacy:** nothing private or restricted is pasted into an assistant.
- **Code review:** someone other than the person who wrote the prompt reads and tests AI-written code before it runs.
- **Disagreements:** when an assistant and a measurement disagree, the measurement wins, and the disagreement goes in the log.
- **Policy:** the instructor's course AI policy overrides anything in the agreement.

Good **team collaboration** also gives each task an owner and a different checker. The person who did the work should not be the only one who checked it. See [Chapter 17](chapters/17-communication-capstone/index.md).

### How do I make an honest data plot?

A **data plot** should let a reader see what you measured and judge it for themselves. Follow these rules:

- Show measured values as **markers** and a model as a **line**.
- Label every axis with its quantity and **unit**.
- Add **error bars**, and say in the caption what they show, such as one standard deviation or the combined uncertainty.
- Show outliers, marked as excluded if your rule excluded them.

A **misleading plot** usually has one of five problems:

1. A truncated axis that exaggerates a small difference
2. Missing units
3. A line drawn through sparse samples, implying data between them
4. A hidden outlier
5. A fit extended beyond the data (extrapolation)

**Example.** Two motor speeds measure 100 and 98 rpm, a 2% difference. With the vertical axis starting at 0, the bars look nearly equal, which they are. With the axis starting at 97 rpm, the taller bar looks three times as tall as the shorter one. Same data, opposite impression.

Check AI-generated plots for these five problems, because plotting libraries often truncate axes by default. Audit plots with the [Plot Honesty Auditor](sims/plot-honesty-auditor/index.md). See [Chapter 14](chapters/14-logging-plotting-models/index.md).

### How do I write a falsifiable prediction for an experiment?

A **falsifiable prediction** is a prediction that the data could prove wrong. It needs three parts: a number with a unit, a tolerance, and a rule that says which results would reject it. A prediction such as "the period will be around 1.4 s" cannot fail, so it tests nothing.

Write it inside an **experiment plan**, before you take any data:

1. **Question:** what are you testing?
2. **Model and prediction:** the number, the tolerance, and the rejection rule.
3. **Variables:** which one you change, and how you hold the others constant.
4. **Method:** instruments, number of trials, and how you will compute the uncertainty.
5. **Outlier rule**, written now, not after you see the data.

**Example.** "A pendulum of length 0.500 ± 0.002 m, released from 10° or less, will have a period of \( 2\pi\sqrt{0.500/9.81} = 1.42 \) s. If the mean of 10 timed sets of 10 swings lies outside 1.39 to 1.45 s, the small-angle model is rejected for this setup."

That prediction can fail, so a passing result means something. See [Chapter 13](chapters/13-measurement-uncertainty/index.md).

## Advanced Topic Questions

### What must be true before an AI is allowed to command a machine that moves?

Several safeguards, each of which works even when the AI is completely wrong. From [Chapter 16](chapters/16-robot-arms-safe-ai/index.md):

1. **Keep the AI at the lowest level that does the job.** In this course the AI writes text you read, or writes a plan you paste into a checker. It does not call tools that move hardware directly.
2. **Validate every command** against fixed rules, in code the AI cannot change, and **refuse a bad plan whole** rather than repairing it.
3. **Dry-run the plan**, and have a **person read** the printout of every step.
4. **Test the hardware emergency stop**, a switch that cuts servo power with no program involved. A software stop can freeze along with the program.
5. **Check the supply label** against the arm, never mixing the Feetech and Hiwonder kits' supplies, and complete the lab's **sign-up** for a full arm.
6. Keep a **person at the stop** while anything moves.

**Example.** An assistant writes a five-step motion plan for the two-joint prototype. The checker refuses it because step 3 moves the elbow 55° at once, over the 40° rule. No step runs, and the plan goes back for revision.

A safety-critical decision is always made by a person. The [AI Arm Move Checker](sims/ai-arm-move-checker/index.md) lets you run plans through the rules.

### How do I judge whether a set of safeguards is adequate?

Count only safeguards that still work when the AI is wrong. An assistant's statement that "these moves are within safe limits" comes from the system that may be mistaken, so it is a claim to test, never a layer of protection.

Ask four questions of each safeguard:

1. **Does it work when the AI is wrong?** Code the AI wrote or can edit fails this.
2. **Was it tested, not just installed?** An emergency stop that was never tested is a hope.
3. **Does a person or a physical part stand behind it?**
4. **What does it miss that another layer catches?** Layers should cover each other's gaps.

For the course's two-joint prototype, five safeguards must all be in place: the code checks, a plan read by a person, a hardware stop that was tested, a supply label that was checked, and a person at the stop.

**Example.** A team's setup has thorough code checks, but the checks live in the same file the assistant edits, and the stop switch has not been tested this session. Two of the five fail question 1 or 2, so the setup is not adequate, however good the code looks. The [Safeguard Adequacy Judge](sims/safeguard-adequacy-judge/index.md) gives you eight setups to judge. See [Chapter 16](chapters/16-robot-arms-safe-ai/index.md).

### What should I do if a teammate wants to skip a safety check?

Use **ethical dilemma analysis**, a structured way to choose between options that each serve something you value. It replaces a feeling with reasons others can read and challenge.

1. **State the choice and who is affected.**
2. **Name the values in conflict**, such as schedule and appearance against safety and honest reporting.
3. **Test each option.** Who bears the harm? Can it be undone? What evidence supports each side?
4. **Decide and record** the decision and the reason.

**Example from [Chapter 16](chapters/16-robot-arms-safe-ai/index.md).** Before a demonstration for visitors, a teammate proposes raising the shoulder limit to 85° and dropping the 40° step rule, because an assistant said the servo can handle it and the demo would look smoother. Another says the stop test can wait. Harm from a changed limit could fall on a visitor who agreed to nothing, and a pinched finger or stripped gear cannot be undone, while a plainer demo can. The case for the change is one assistant's sentence. The case for the checks is your own measurements.

The decision: keep both. If the limit really is too tight, measure where the arm touches its stop, change it with the instructor's agreement, and rerun every check. If a check is ever skipped, the report must say so.

### How would I design a validator for AI-generated arm commands?

Write a checker that tests every step of a plan against fixed rules, in a fixed order, and refuses the whole plan if any step fails. The checker must live in code the AI cannot change, and it must import no hardware, so running it can never move anything.

For the course's two-joint prototype, each step is three numbers: shoulder angle, elbow angle, and duration in seconds. The rules from [Chapter 16](chapters/16-robot-arms-safe-ai/index.md) are:

1. The step is **three real numbers**. Reject text such as `"2.0"`, `None`, or infinity.
2. Both **angles are inside the joint limits**.
3. The **shoulder torque** at that pose is at most **0.075 N·m**.
4. **No joint moves more than 40°** in one step.
5. The **peak speed**, \( 1.5\,D/T \) for a smooth profile moving \( D \) degrees in \( T \) seconds, is at most **45°/s**.
6. The plan **ends at the home pose**, so the arm is parked before power is cut.

**Example.** A step that moves the shoulder 30° in 0.8 s has a peak speed of \( 1.5 \times 30/0.8 = 56 \)°/s, which fails rule 5. Stretching it to 1.0 s gives 45°/s, exactly at the limit, which passes.

A good validator returns a list of every problem, not just the first, so the plan's author can fix them all at once. Then the plan still goes through a dry run and a person's reading.

### Why does a held-still model underestimate the demand on a moving arm?

A static model computes only the torque needed to **hold** a pose against gravity. A moving arm also needs torque to **accelerate** its links and payload: to start them moving, to change their speed, and to stop them. That extra demand is zero when the arm is still and largest at the start and end of a fast move.

So a static model errs in one direction only, and it is the **unsafe** direction. A servo that passes the holding check with little margin may stall, overshoot, or strip its gears during a quick move.

Three practices from the book account for this:

- **State the model's validity range.** A static torque model is valid for holding and for slow moves, and you should say so in the report.
- **Limit speed and acceleration** with a smooth motion profile. The course's peak speed rule, \( 1.5\,D/T \le 45 \)°/s, keeps the dynamic demand small.
- **Keep a factor of safety.** The 0.075 N·m limit, half of the servo's capacity, leaves room for the dynamic part the model leaves out.

**Example.** A pose needing 0.070 N·m to hold passes the 0.075 N·m rule with only 7% margin. Commanded to arrive there in 0.2 s, the arm needs more than that, so a slow, smooth move is the safe choice. See [Chapter 9](chapters/09-mechanics-models-ai/index.md) and [Chapter 16](chapters/16-robot-arms-safe-ai/index.md).

### How do the levels of AI autonomy change the safeguards a system needs?

[Chapter 16](chapters/16-robot-arms-safe-ai/index.md) sorts AI systems by how directly the model's output reaches a motor:

| Level | What the AI does | Between it and the motor | In this course |
|---|---|---|---|
| 1 | Writes text you read | You | Throughout |
| 2 | Writes a plan you paste into a checker | A checker and you | The core lab |
| 3 | Calls tools that move hardware | A checker, an approving person, a stop | Instructor-run demonstrations, if any |
| 4 | Calls tools with no person in between | Only code | Not used here |

An **AI agent** is a system in which a language model decides, step by step, which tools to use and when to stop. It sits at level 3 or 4.

The pattern is that **each level down removes a person**, so it needs more layers of other protection to stay as safe. At level 1, your own reading is the main check. At level 3, a validator, an approving person who sees the dry run, and a tested hardware stop are all required. Level 4 has no person to catch an error, which is why this course does not use it with moving machines.

Enforcement must also live in code and hardware the agent cannot change. An agent that can edit its own checker has no checker. The companion [Controlling a Robot Arm](https://dmccreary.github.io/robot-arm/) book covers agents on hardware in depth.

### How should I think about the environmental cost of using AI?

The **environmental cost of AI** is the electricity, cooling water, and manufacturing resources used to train and run AI models, mostly in data centers. Published estimates vary a great deal, so treat any figure as a claim and ask:

- Does it measure **one response** or **training a model**?
- What is the **boundary**: chips only, or cooling and buildings too?
- **Who published it**, and how did they measure?

Power and energy let you put a figure in perspective. Energy is power times time. **Example:** suppose, hypothetically, that a source says one response uses 0.3 Wh. Then 300 responses use 90 Wh, the same energy as a 10 W lamp running for nine hours. That figure is invented to show the arithmetic and is not a measured value. Check any real figure the same way.

The practical lesson fits the course's habits. Frame your problem well, so one good prompt replaces five poor ones. Do one-line calculations by hand. And remember that a wrong answer has its own cost, because every reprint, rewire, or rerun uses energy and material too. See [Chapter 11](chapters/11-electricity-circuit-safety/index.md).

### How do I plan a capstone project that uses the whole loop?

The **capstone project** is a four-week team project in which you design, build, test, and present a small mechatronic device. It runs the whole predict, ask, check, measure, explain loop on one device. Choose a project that has **a number you can predict and a number you can measure**.

The book suggests six example projects:

- A kitchen scale from a load cell
- A pendulum rig for measuring gravitational acceleration
- A cooling-curve logger
- A two-joint arm placing a marker on a target
- A ball-sorting or gate mechanism
- A vibration monitor for an unbalanced fan

A suggested four weeks:

1. **Week 1:** proposal approved, team AI agreement signed, safety review finished before any power-up
2. **Week 2:** build, wire, and take the first measurement against a prediction
3. **Week 3:** change one thing at a time, run the verification tests, and document failures
4. **Week 4:** verification report, presentation, and demonstration

The **capstone proposal** fixes the tests and pass rules before building. The **capstone demonstration** shows the prediction before the measurement. Your instructor sets the real schedule and rubric. See [Chapter 17](chapters/17-communication-capstone/index.md).

### What goes into a verification report?

A **verification report** shows, requirement by requirement, whether a design meets what it promised. Its core is a table with one row per requirement:

| Requirement | Pass rule (fixed before testing) | Measured result | Verdict |
|---|---|---|---|
| Hand reaches target within 5 mm | Mean error of 10 trials ≤ 5 mm | 3.8 ± 0.6 mm | Pass |
| Holds the worst-case pose for 60 s | No stall or slip in 3 trials | Slipped in 2 of 3 trials | Fail |
| Runs 30 min without reset | No reset in one 30-min run | Not tested | Untested |

Three rules keep it honest:

- **Pass rules are fixed before testing.** A rule written after seeing the data can always be made to pass.
- **Failures are stated plainly.** A failed requirement is a finding, not an embarrassment, and hiding one is a far worse problem.
- **Untested items are marked untested**, never left out or assumed to pass.

Each measured result carries its uncertainty and points to a notebook entry. Any AI help in the testing or analysis is listed in the AI use log and named in the report's AI statement. Audit a sample report with the [Verification Report Auditor](sims/verification-report-auditor/index.md), and see [Chapter 17](chapters/17-communication-capstone/index.md).
