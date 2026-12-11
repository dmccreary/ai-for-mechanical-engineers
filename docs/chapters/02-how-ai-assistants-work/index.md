---
title: "How AI Assistants Work and Where They Fail"
description: "What artificial intelligence, machine learning, neural networks, and large language models are, how an assistant produces text one token at a time, what tools add, and why a confident answer can still be wrong."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 13:02:10"
version: 1.11
---

# How AI Assistants Work and Where They Fail

## Summary

This chapter explains what an AI assistant is, how a language model is trained, and how it produces text one token at a time. It also covers tools such as web search and code execution, and the failure modes of hallucination, invented references, and arithmetic mistakes. After it, students can explain why a confident answer can be wrong.

## Concepts Covered

This chapter covers the following 24 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Artificial Intelligence | 688 |
| Machine Learning | 687 |
| Training Data | 350 |
| Neural Network | 336 |
| Large Language Model | 335 |
| AI Bias | 1 |
| AI Chat Assistant | 112 |
| Token | 198 |
| Training Cutoff Date | 12 |
| Reasoning Model | 1 |
| Context Window | 10 |
| Next-Token Prediction | 187 |
| Multimodal Input | 5 |
| Web Search Tool | 1 |
| Code Execution Tool | 5 |
| Model Version | 10 |
| Probabilistic Output | 184 |
| Image Understanding Limits | 3 |
| Arithmetic Errors in AI | 2 |
| Conversation Memory | 1 |
| Context Overflow | 4 |
| Hallucination | 182 |
| Confident Wrong Answer | 171 |
| Invented Reference | 8 |

## Prerequisites

This chapter assumes only the prerequisites listed in the [course description](../../course-description.md).

---

!!! mascot-welcome "Know Your Tool Before You Trust It"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    A good engineer knows how a caliper can lie, and by the end of this chapter you will know how an AI assistant can lie too, without meaning to. That knowledge lets you use the assistant for the fast, useful things it does well and catch it on the things it does badly. Trust, then measure!

Suppose you ask an assistant, "What is the torque on a shoulder joint holding a 20 g marker 150 mm from the axis?" It replies in a calm, tidy paragraph: "The torque is 29.4 N·m." The paragraph has the right shape, the right tone, and a number with a unit. The number is also about a thousand times too large. In Chapter 1 you worked the same problem and got 0.029 N·m, and a Fermi estimate (0.02 kg × 10 m/s² × 0.15 m ≈ 0.03 N·m) would have warned you at once.

The assistant did not make that error because it is careless or because it is trying to fool you. It made it because of *how it works*. A tool that produces text by predicting what plausibly comes next has no built-in alarm for "this number is absurd." Once you can see the mechanism, the failures stop looking random. You can predict which questions are safe to ask, which need a check, and which checks to run.

This chapter builds the mechanism in layers, from the broad idea of artificial intelligence down to a single token, and then climbs back up through the tools an assistant can use and the ways it fails. Chapter 3 will teach you to write better prompts, and Chapter 5 will teach you a full set of verification methods. This chapter is the "why" that both of them rest on.

## Artificial Intelligence

**Artificial intelligence (AI)** is the field of building computer systems that perform tasks that normally require human intelligence, such as recognizing images, understanding language, making decisions, or planning actions. The word names a goal, not a single technique. Over the decades people have pursued that goal with hand-written rules, with search algorithms, and with systems that learn from examples. All of them are called AI.

The easiest way to see the range is to compare two systems that both "decide" something:

| System | How it decides | Is it AI? |
|---|---|---|
| A thermostat with a rule: "if temperature < 20 °C, turn the heater on" | A person wrote the rule, and the rule never changes | A rule-based controller, the simplest end of the field |
| A camera system that decides whether a machined part has a burr | It was shown thousands of labeled photos and found its own pattern for "burr" | AI that learned from examples |
| A chat assistant that drafts a lab report | It was trained on a very large amount of text and continues what you type | AI that learned from examples, and the subject of this chapter |

Notice what changes as you move down the table. In the thermostat, the engineer's knowledge is *in the rule*, so the engineer can read the rule and predict every behavior. In the other two, the knowledge is *in numbers learned from data*, and nobody can read those numbers and predict every behavior. That difference is the reason AI output has to be checked instead of simply inspected.

Mechanical engineers already work around AI without calling it that. Cameras on production lines use it to find defects, and maintenance teams use it to flag a bearing whose vibration pattern looks like earlier failures. Design software uses it to propose lightweight shapes, and the assistant you chat with uses it to write and explain. The 3D Printing Course describes several of these uses in its [chapter on AI and machine learning](https://dmccreary.github.io/3d-printing-course/chapters/15-ai-and-machine-learning/).

**Worked example.** A lab's robot arm has two kinds of software: (a) a function that stops the arm if a joint angle passes 150°, and (b) a camera program that decides whether a marker cap is on or off. Which one is AI, and how would you test each?

**Step 1: Find where the knowledge lives.** In (a) the number 150° is typed into the code. Anyone can read it. In (b) the decision comes from numbers produced by training, and no line of code says "a cap looks like this."

**Step 2: Choose a test that fits.** For (a), read the code and try an angle of 149° and 151°. Two tests cover the whole behavior. For (b), no pair of tests can cover it, because the program can fail on a lighting condition or a marker color you never tried. You must test with many examples and report how often it is wrong.

**Step 3: State the conclusion.** Program (a) is a fixed rule that you can verify by reading it. Program (b) is AI that learned from examples, and you can only measure how well it behaves. That is why a safety stop such as (a) is written as a plain rule and not as a learned model, a point the robot arm book returns to when it discusses [layers of safety](https://dmccreary.github.io/robot-arm/chapters/17-agent-safety-and-evaluation/#layers-of-safety).

The sections that follow zoom in on one family inside AI, the learned systems, because that is the family a chat assistant belongs to.

## Machine Learning

**Machine learning (ML)** is the branch of AI in which a program improves at a task by finding patterns in examples instead of following rules a person wrote. The person supplies the examples and a way to score the results, and the computer adjusts itself until the score is good. Almost every AI system you will meet in this course, including chat assistants, is built this way.

Machine learning comes in three common styles:

- **Supervised learning** uses examples that come with the right answer, such as photos labeled "burr" or "no burr."
- **Unsupervised learning** uses examples without answers and looks for groups or structure, such as clustering vibration recordings into "normal" and "unusual."
- **Reinforcement learning** lets a program try actions and receive rewards, such as a simulated arm that is rewarded for reaching a target.

A language model is trained mostly in a fourth style that blends the first two: the text itself supplies the "answer," because each word in a sentence is the right answer to "what comes next?" for the words before it. You will see that in detail in the sections on tokens and next-token prediction.

**Worked example.** The simplest learned model is a straight-line fit, and it shows every part of machine learning in a form you can compute by hand. A student measures a small servo's output torque at five motor currents:

| Current \( I \) (A) | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 |
|---|---|---|---|---|---|
| Torque \( \tau \) (N·m) | 0.021 | 0.040 | 0.062 | 0.079 | 0.101 |

The student guesses that torque is proportional to current, \( \tau = k\,I \), and wants the computer to *learn* the constant \( k \) from the data. For a line through the origin, the value of \( k \) that minimizes the squared errors is

\[ k = \frac{\sum I\,\tau}{\sum I^2} \]

**Step 1: Compute the sums.** The products \( I\,\tau \) are 0.0042, 0.0160, 0.0372, 0.0632, and 0.1010, which add to 0.2216. The squares \( I^2 \) are 0.04, 0.16, 0.36, 0.64, and 1.00, which add to 2.20.

**Step 2: Divide.**

\[ k = \frac{0.2216\ \text{N}\cdot\text{m}\cdot\text{A}}{2.20\ \text{A}^2} = 0.101\ \text{N}\cdot\text{m}/\text{A} \]

**Step 3: Use the learned model.** At 0.5 A, the model predicts \( \tau = 0.101 \times 0.5 = 0.050 \) N·m.

Everything in machine learning appears here in miniature. The five measurements are the **training data**, the form \( \tau = k\,I \) is the **model**, finding \( k \) is the **training**, and predicting at 0.5 A is the **inference**. A language model does the same four things with billions of numbers instead of one.

## Training Data

**Training data** is the collection of examples a machine learning system learns from. A learned model can only reflect patterns that are in its data, so its quality, coverage, and mistakes are inherited from that data. When engineers say "garbage in, garbage out," this is the place the saying applies most.

Three properties of training data matter to you as a user:

- **Coverage** is the range of situations the examples include. A model is reliable inside that range and unreliable outside it.
- **Quality** is how correct the examples are. If some of them are wrong, the model learns the wrong patterns along with the right ones.
- **Representativeness** is how well the examples match the cases you will actually ask about. Data that is rich in one kind of case and thin in another produces a model that is good at the first and weak at the second.

The servo example from the previous section shows coverage failing. The student's data covers currents from 0.2 A to 1.0 A. Suppose the student asks the learned model for the torque at 2.0 A.

**Worked example.** The model says

\[ \tau = 0.101\ \text{N}\cdot\text{m}/\text{A} \times 2.0\ \text{A} = 0.20\ \text{N}\cdot\text{m} \]

**Step 1: Check against what the data covered.** The question is at twice the largest current in the data. The model has no evidence about that region. It is **extrapolating**, which means predicting outside the range of its training data.

**Step 2: Check against physics.** A real servo cannot produce more than its stall torque. Chapter 1 used a servo with a stall torque of 0.18 N·m (an illustrative value). The model's 0.20 N·m exceeds that limit, so the prediction cannot be right. The real motor saturates, and the straight line stops being true.

**Step 3: State the lesson.** The model was correct everywhere it had data and wrong where it did not, and it gave no warning. It returned a clean number either way.

A chat assistant is subject to the same rule at a vastly larger scale. Its training data is a huge sample of text from books, websites, documentation, and programs. It answers well about topics that appear often in that text, such as the beam deflection formula, and poorly about topics that appear rarely, such as the pin assignment of a board released last month. It also learned from text that contains errors, because the text that exists on the internet does. The model does not mark which sentences it learned were true.

The simulation below lets you choose how much of the servo's range to train on and watch the prediction fail outside it.

#### Diagram: Training Data Coverage Explorer

<iframe src="../../sims/training-data-coverage-explorer/main.html" width="100%" height="642px" scrolling="no"></iframe>

[Run Training Data Coverage Explorer Fullscreen](../../sims/training-data-coverage-explorer/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Training Data Coverage Explorer</summary>
Type: microsim
**sim-id:** training-data-coverage-explorer<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** differentiate<br/>
**Learning Objective:** The learner will differentiate between a prediction made inside the range of the training data and one made outside it, by choosing a training range and identifying the current above which the model's prediction departs from the servo's true torque by more than 10%.

**Prerequisites:** training data, coverage, extrapolation, machine learning model (all defined in the sections "Machine Learning" and "Training Data" above).

**Evidence of Mastery:** After training on a range the learner chose, the learner names the current at which the model's error first exceeds 10%, and the sim marks it correct if the named value is within 0.1 A of the computed value. Dragging the slider without committing a number is not evidence.

**Misconceptions:** (1) A model that fits its training data well will be accurate everywhere. (2) A confident, precise-looking prediction has been checked. (3) More data always fixes extrapolation.

**Instructional Rationale:** Learners rarely feel extrapolation failure from a definition. Letting them move the training range and see the same line succeed and fail makes the boundary of reliability visible, which is the habit that carries over to judging an assistant's answers.

**Content:**

The sim draws a chart with motor current (0 to 2.5 A) on the horizontal axis and torque (0 to 0.25 N·m) on the vertical axis. A gray curve shows the servo's "true" torque, which rises along a line of slope 0.10 N·m/A and flattens at a stall torque of 0.18 N·m near 1.8 A. The curve is labeled "illustrative servo, not a measurement." Five to eight training points lie on the curve with small fixed offsets.

**Controls:**

- Slider "Largest training current (A)" from 0.4 to 2.5 A in steps of 0.1. Points beyond the slider value are hidden from training.
- Button "Fit the model", which computes \( k = \sum I\tau / \sum I^2 \) from the visible points and draws the line \( \tau = kI \).
- Input "Ask the model at current (A)" with a button "Predict", which marks the model's prediction and the true torque at that current.

**Learner Activity:**

1. The learner sets the training range with the slider and presses Fit the model.
2. The learner asks for predictions at three currents of their choice and compares each to the true torque.
3. The learner types the current at which they think the error first passes 10% and presses Check.
4. The sim shows the computed crossover current and the error band as a shaded region.

**Feedback:** For each prediction: "Inside training range: error x%" or "Outside training range: error x%". On Check: "Correct: the error passes 10% at about y A" or "Not quite: the error passes 10% at about y A. Try a larger training range and compare."

**Starting State:** Training limit 1.0 A, model fitted, no predictions yet.

**Chapter Anchors:** The model form \( \tau = kI \), the learned constant near 0.101 N·m/A for training data up to 1.0 A, and the illustrative stall torque of 0.18 N·m match the chapter's worked examples.
</details>

### AI Bias

**AI bias** is a systematic tilt in a model's output that comes from patterns in its training data or from how the system was built. The model is not "choosing" the tilt. It reproduces what was common in the data it saw, including imbalances and blind spots in who wrote that data and what they wrote about.

Engineering shows this in plain ways. An assistant may default to US customary units, to a widely used hobby board over a less common one, or to a standard from one country when your lab follows another. It tends to describe the popular approach as the only approach, because the popular approach dominates the text. Bias also appears in people-centered tasks, such as who the assistant imagines when it writes a sample resume or a design persona. You will meet the ethical side of this again in Chapter 6.

The check is to ask the question that exposes the default. "Which standard did you assume?" and "What other approaches exist, and why might I choose them?" often surface a choice you did not know had been made for you.

## Neural Network

A **neural network** is a machine learning model made of many simple units, called neurons, arranged in layers. Each neuron takes numbers in, combines them using adjustable weights, and passes a number on. The name comes from a loose resemblance to the brain, but a neuron here is just arithmetic. The network learns by adjusting its weights until its outputs match the training examples.

A single neuron does three things:

1. It multiplies each input by a **weight**, which says how much that input matters.
2. It adds the products together with a **bias**, a constant that shifts the result.
3. It passes the sum through an **activation function** that squashes it into a useful range, such as 0 to 1.

**Worked example.** A neuron is meant to flag "bearing may be failing" from two normalized readings, vibration \( x_1 = 0.6 \) and temperature \( x_2 = 0.9 \). Its weights are \( w_1 = 0.5 \) and \( w_2 = 0.8 \), and its bias is \( b = -0.7 \). The activation is the sigmoid function, \( \sigma(z) = 1/(1 + e^{-z}) \).

**Step 1: Weighted sum.**

\[ z = w_1 x_1 + w_2 x_2 + b = (0.5)(0.6) + (0.8)(0.9) - 0.7 = 0.30 + 0.72 - 0.7 = 0.32 \]

**Step 2: Activation.**

\[ \sigma(0.32) = \frac{1}{1 + e^{-0.32}} = \frac{1}{1 + 0.726} = 0.58 \]

**Step 3: Read the result.** An output of 0.58 means "somewhat more likely failing than not." Training would compare this output to the known label for this example. If the bearing was in fact failing, the output should have been higher, so training nudges each weight a small amount in the direction that raises it. That nudge, repeated over many examples and many passes, is all that "learning" means.

A real network stacks many such neurons in layers, so the outputs of one layer become the inputs of the next. The early layers pick up simple patterns and the later layers combine them into complex ones. What you cannot do is open the network and read off a rule, because the "knowledge" is spread across all the weights at once. That is why a network's behavior has to be tested instead of inspected, as you saw in the AI section.

!!! mascot-encourage "Layers of Arithmetic Are Still Arithmetic"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If a network feels like a black box, that is normal, and even experts cannot read one directly. Redo the neuron above by hand with numbers of your own; a whole network is that same step repeated, and you have already done the hard part.

## Large Language Model

A **large language model (LLM)** is a neural network trained on a very large collection of text to predict what text comes next. "Language" means its inputs and outputs are text (and, in some versions, code). "Large" refers to the number of adjustable weights it contains, which are called **parameters** and run from millions to hundreds of billions.

Two things set an LLM apart from the small neuron above. One is scale: the parameters number in the billions, and the training text runs to trillions of words. The other is the task. The model is trained on one job, which is to look at some text and guess the next piece. Everything else it appears to do, answering questions, writing code, or summarizing a data sheet, comes from doing that one job extremely well on text that contained such answers, code, and summaries.

Training an LLM happens in stages:

- **Pretraining** adjusts the parameters on a vast body of text from books, websites, documentation, and program code, so that the model gets good at continuing text.
- **Fine-tuning** continues training on a smaller, carefully chosen set of examples, such as conversations in which a helpful assistant answers questions politely.
- **Feedback training** uses human ratings of the model's answers to push it toward responses that people prefer, including answers that are clear, safe, and in a helpful tone.

The last stage matters for how you read the output. A model tuned to produce answers that people rate highly learns to sound clear and helpful, whether or not a given answer is correct, because raters can only reward what they can see.

**Worked example.** How big is an LLM, and could one run on the Pico boards used in the lab? Take a model with 7 billion parameters, which is small by current standards, stored at 2 bytes per parameter.

**Step 1: Compute the memory for the parameters.**

\[ 7 \times 10^{9}\ \text{parameters} \times 2\ \text{bytes} = 14 \times 10^{9}\ \text{bytes} = 14\ \text{GB} \]

**Step 2: Compare with the Pico.** The original Pico (RP2040) has 264 KB of RAM, and the Pico 2 W (RP2350) has 520 KB.

\[ \frac{14 \times 10^{9}\ \text{B}}{264 \times 10^{3}\ \text{B}} \approx 53{,}000 \qquad \frac{14 \times 10^{9}\ \text{B}}{520 \times 10^{3}\ \text{B}} \approx 27{,}000 \]

**Step 3: State the conclusion.** Even this small model needs tens of thousands of times more memory than a Pico has, so a Pico can never run it. When a lab uses an assistant to help with Pico code, the assistant runs on a remote server, and the Pico only runs the small program the assistant helped write. Keeping those two machines straight will matter in every later lab.

## AI Chat Assistant

An **AI chat assistant** is a product that wraps a large language model in a conversation interface and adds the pieces needed to make it useful and safe to talk to. When you type a message into one, you are not talking to the bare model. You are talking to a system with several parts:

| Part | What it does |
|---|---|
| Language model | Produces the text of the reply, one token at a time |
| System instructions | Hidden text added to every conversation that sets the assistant's role, tone, and rules |
| Conversation history | Your earlier messages and its earlier replies, sent along with each new message |
| Tools (optional) | Extras such as web search, code execution, and file reading that the model can call |
| Safety and filtering layers | Checks that block or reshape some requests and replies |
| Interface | The window, buttons, and file upload that you see |

**Worked example.** Trace one request through the parts. You type, "Give me the mass of a 1 m long steel rod, 20 mm in diameter." The interface packages your message. The system adds its hidden instructions and the earlier conversation. The model reads all of that text and begins writing a reply. If code execution is available, the model may decide to write a short program, send it to the tool, read the result, and then write the final answer. Safety layers check the reply before it appears on your screen.

Two consequences follow, and both affect how you work. First, **the same underlying model can behave differently in different products**, because the system instructions, tools, and filters differ. An answer from one app does not tell you what another app would say. Second, **the assistant's abilities depend on which tools are switched on.** A reply that looks like a calculation may be an actual computation if a code tool ran, or a guess at what a calculation would look like if none did. Later sections show how to tell the difference.

The robot arm book describes how these same parts combine into an agent that can drive hardware, in its section on [language models and agents](https://dmccreary.github.io/robot-arm/chapters/15-agents-and-openclaw-skills/#language-models-and-agents). Here we stay with the chat setting, where a person reads every answer before anything happens.

### Reasoning Model

A **reasoning model** is a language model trained to produce a sequence of intermediate steps before it gives its final answer. Instead of replying at once, it works through a problem in a longer internal draft, which helps on tasks with many steps, such as multi-stage calculations or planning a test.

Reasoning models are usually slower and cost more per question, because they generate far more text behind the scenes. Many products let you choose between a fast mode and a reasoning mode. Use the fast mode for drafting and explaining. Consider the reasoning mode for a calculation with several linked steps.

A reasoning model is better at multi-step work, but it is not a verified one. It can still start from a wrong assumption, carry an error through every step, and finish with a confident wrong answer. A displayed chain of steps is something to *check line by line*, never proof in itself.

## Token

A **token** is the unit of text a language model reads and writes. It is a chunk, often a whole short word, a piece of a longer word, a number fragment, or a punctuation mark. The model never sees letters or words directly. Before any text reaches the model, a program called a tokenizer cuts it into tokens and replaces each with an integer ID, and the model works entirely in those IDs.

Here is one possible split of a sentence from Chapter 1. The actual cut depends on the tokenizer, so treat this as an illustration:

| Text | The | shoulder | servo | needs | 0.0294 | N·m |
|---|---|---|---|---|---|---|
| One possible tokens | `The` | ` shoulder` | ` ser` `vo` | ` needs` | ` 0` `.` `029` `4` | ` N` `·` `m` |

Common words tend to be one token. Rare words, technical terms, and numbers are cut into several pieces. A number such as 0.0294 may be several tokens, and the model never sees it as a single quantity. That matters later, when we look at why assistants stumble on arithmetic.

Tokens are also the unit of measure for everything about an assistant: how long a reply can be, how much of a conversation it can hold, and what the service charges. For ordinary English, a rule of thumb is that **one token is about three-quarters of a word**, or about four characters. Code, equations, and non-English text usually need more tokens per word.

**Worked example.** A student wants to paste a 1,000-word lab report into an assistant and ask for feedback. How many tokens is that?

**Step 1: Apply the rule.** If one token is about 0.75 words, then

\[ \text{tokens} \approx \frac{1000\ \text{words}}{0.75\ \text{words/token}} \approx 1{,}333\ \text{tokens} \]

**Step 2: Account for the reply.** The assistant's feedback might run 400 words, which is about 530 tokens. Together the exchange uses about 1,860 tokens.

**Step 3: Adjust for the content.** The report contains tables, equations, and a code listing, which use more tokens than plain prose. A sensible allowance is 20% more, so about 2,200 tokens.

This estimate is rough, but it is accurate enough to tell you whether a task will fit, which is the question the context window section answers.

!!! mascot-tip "Count Tokens by Dividing"
    ![Gage with a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    To estimate tokens, divide your word count by 0.75, then add about 20% if the text has code, tables, or equations. Do this before pasting a long document, so you know whether it will fit.

Once you know that text is chopped into tokens, the question becomes how the model chooses which token to write next.

#### Diagram: Token Splitter and Estimator

<iframe src="../../sims/token-splitter-estimator/main.html" width="100%" height="582px" scrolling="no"></iframe>

[Run Token Splitter and Estimator Fullscreen](../../sims/token-splitter-estimator/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Token Splitter and Estimator</summary>
Type: microsim
**sim-id:** token-splitter-estimator<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** estimate<br/>
**Learning Objective:** The learner will estimate the token count of a text from its word count and content type, landing within 25% of the sim's displayed count for at least 4 of 5 passages.

**Prerequisites:** token, tokenizer, the three-quarters-of-a-word rule of thumb (all defined in the section "Token" above).

**Evidence of Mastery:** For each of 5 passages the learner commits an estimate before the sim reveals its count. An estimate is correct when it is within 25% of the displayed count. Mastery is 4 of 5 correct. Reading the revealed count without first committing an estimate is not evidence.

**Misconceptions:** (1) One token is one word. (2) Numbers and equations cost the same as plain words. (3) Token counts only matter for cost.

**Instructional Rationale:** Estimation is an Apply task. The learner uses a rule on new text and then sees how well it worked, which builds a feel for where the rule breaks, such as on code and numbers.

**Content:**

Five fixed passages, each shown with its word count: (1) a plain-English paragraph of 60 words, (2) a 60-word paragraph full of part numbers and units, (3) a six-line MicroPython snippet, (4) a short equation block with a worked calculation, (5) a 60-word paragraph in Spanish. Each passage has a precomputed illustrative token split and count stored in the sim. The sim labels these as "illustrative splits; real tokenizers differ."

**Learner Activity:**

1. The learner reads a passage and its word count and types an estimated token count.
2. The sim reveals the split as colored chips, the count, and the ratio of tokens to words.
3. After five passages a summary shows the ratio for each content type and the learner's score.

**Feedback:** "Within 25%: good estimate" or "Off by x%: this kind of text uses more tokens per word than prose." The summary lists which content types used the most tokens per word.

**Starting State:** The first passage and an empty estimate box.

**Chapter Anchors:** The 0.75 words-per-token rule, the 20% allowance for code and equations, and the sentence "The shoulder servo needs 0.0294 N·m" with its illustrative split.
</details>

## Next-Token Prediction

**Next-token prediction** is the task a language model performs: given the tokens so far, compute a probability for every possible next token. This is the model's entire job. A reply is built by choosing one token from those probabilities, adding it to the text, and repeating the process for the following token, until the reply is complete.

Here is what the model's output looks like at one step. Suppose the text so far is "The SI unit of force is the" and the next token is being chosen. The model produces a probability for each candidate. These numbers are illustrative:

| Candidate next token | Probability |
|---|---|
| ` newton` | 0.92 |
| ` pound` | 0.03 |
| ` dyne` | 0.02 |
| ` kilogram` | 0.02 |
| everything else, combined | 0.01 |

The probabilities sum to 1.00. The model does not store a table of facts and look up "force → newton." It has learned from text in which "the SI unit of force is the" is almost always followed by "newton," so that token receives most of the probability. The "knowledge" is a pattern of weights that makes the right continuation likely.

Seeing the process one token at a time explains behavior that otherwise looks strange. The model commits to each token before it knows how the sentence will end. If it begins a sentence with a confident-sounding opening, the easiest continuation is one that fits that opening. And it has no step in which it stops, looks back, and asks whether the finished paragraph is true.

**Worked example.** Follow a calculation through the process. The reply begins "The torque is equal to the weight times the distance, so τ = ". At this point the model must produce the next token, and the training text contains many equations. The most probable continuations are digits and unit-bearing expressions. It has not yet done the multiplication. It emits a token such as ` 0`, then `.`, then `029`, then `4`, one at a time, each chosen to fit what came before. When the model gets the right number, it is because the pattern of the digits fit the context. When it gets the wrong one, it did not detect the mismatch, because nothing in this process checks one.

!!! mascot-thinking "Plausible Is Not the Same as True"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Notice that nothing in "predict the next token" says "be correct." The model is rewarded for text that fits, and fitting and being true usually agree, until they don't.

The word "usually" is doing a lot of work in that sentence, and it leads to the next idea.

## Probabilistic Output

**Probabilistic output** means that the model's reply is drawn from a probability distribution, not computed by a fixed formula, so asking the same question twice can give different answers. At each step the model picks a token according to its probabilities. A setting often called **temperature** controls how adventurous that pick is. A low temperature almost always takes the top candidate, and a high temperature gives the lower-ranked candidates a real chance.

In the "SI unit of force" example, even at a typical setting the model will almost always choose ` newton`, because 0.92 is so high. For a question where the training text disagreed with itself, the top probability might be 0.40 and the runner-up 0.35. There, small random differences decide the answer, and two runs can disagree.

**Worked example.** Probability has a second, quieter effect: small per-step risks accumulate. Suppose a multi-step calculation has 100 steps that each must be right, and the assistant gets each one right 99% of the time. For a rough toy model, treat the steps as independent.

**Step 1: Multiply the chances.**

\[ P(\text{all correct}) = 0.99^{100} \]

**Step 2: Compute.** Using \( \ln 0.99 \approx -0.01005 \), we get \( 100 \times (-0.01005) = -1.005 \), and \( e^{-1.005} \approx 0.37 \).

**Step 3: Interpret.** A 99% reliable step gives only about a 37% chance of a perfect 100-step answer. Real steps are not independent, so the toy model is crude, but its direction is correct: **long chains of reasoning have more places to go wrong.** This is one reason to ask for short, checkable steps, which Chapter 3 returns to.

Randomness also gives you a cheap test. If you ask the same question three times and get three different answers, the assistant is guessing at least some of the time. The opposite is less safe than it looks. If three runs agree, the answer is more likely to be right, but the runs share the same training data and the same blind spots, so agreement can repeat the same mistake three times.

!!! mascot-thinking "One Answer Is One Sample"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    The reply you read is one draw from a spread of possible replies. Ask yourself whether you would trust a single reading from a sensor that sometimes gives a different number.

#### Diagram: Next-Token Sampler

<iframe src="../../sims/next-token-sampler/main.html" width="100%" height="642px" scrolling="no"></iframe>

[Run Next-Token Sampler Fullscreen](../../sims/next-token-sampler/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Next-Token Sampler</summary>
Type: microsim
**sim-id:** next-token-sampler<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Understand<br/>
**Bloom Verb:** predict<br/>
**Learning Objective:** The learner will predict how changing the temperature changes the spread of sampled next tokens, by ordering the temperature settings from least to most varied output before seeing the results.

**Prerequisites:** next-token prediction, probabilistic output, temperature (all defined in the sections "Next-Token Prediction" and "Probabilistic Output" above).

**Evidence of Mastery:** The learner orders three temperature settings (low, medium, high) by expected variety before running 50 samples at each, and the order matches the observed number of distinct tokens. Running the samples without committing an order first is not evidence.

**Misconceptions:** (1) The model looks up a stored answer. (2) The same question always gives the same answer. (3) A high-probability token is always the correct one.

**Instructional Rationale:** An Understand-level idea about distributions is easier to hold when the learner draws repeatedly and watches a histogram fill in. The prediction step prevents passive watching.

**Content:**

Two preset prompts, each with an illustrative probability table stated as illustrative. Prompt A: "The SI unit of force is the" with ` newton` 0.92, ` pound` 0.03, ` dyne` 0.02, ` kilogram` 0.02, other 0.01. Prompt B: "The best material for a robot arm link is" with ` aluminum` 0.40, ` carbon` 0.35, ` steel` 0.15, ` plastic` 0.10. A bar chart shows the probabilities.

**Controls:**

- Select "Prompt A" or "Prompt B".
- Slider "Temperature" with three labeled stops: low (0.2), medium (1.0), high (2.0). Temperature reshapes the probabilities by raising each to the power \( 1/T \) and renormalizing.
- Button "Draw 50 samples", which fills a histogram of the tokens drawn.

**Learner Activity:**

1. The learner picks a prompt and writes their predicted order of the three temperatures by variety.
2. The learner draws 50 samples at each temperature.
3. The sim shows the histograms and the count of distinct tokens for each, and compares with the learner's order.

**Feedback:** "Your order matches: higher temperature gave more variety" or "Not quite: low temperature gave the least variety. At low temperature the top token takes almost all the probability." For Prompt A the sim adds: "Even at high temperature the top token is common because 0.92 is large."

**Starting State:** Prompt A, medium temperature, empty histogram.

**Chapter Anchors:** The "SI unit of force" table with 0.92, 0.03, 0.02, 0.02, 0.01 and the statement that two runs of an uncertain question can disagree.
</details>

## Context Window

A **context window** is the maximum number of tokens a language model can take in at once, counting both what you send and what it writes back. Think of it as the model's working desk. Everything on the desk can influence the next token. Anything that is not on the desk does not exist for the model.

Context windows are measured in tokens, not words or pages, and they vary a lot between models and products. Windows have grown, and some current ones hold hundreds of thousands of tokens or more. They are still finite, and a longer window does not guarantee equal attention to everything in it. Models often use information at the start and end of a long input more reliably than information buried in the middle.

**Worked example.** A model has a window of 8,000 tokens, a size chosen to keep the arithmetic easy. You want to paste in a 4,500-word design specification and then ask a question that needs a 600-word answer.

**Step 1: Convert to tokens.** The specification is 4,500 / 0.75 = 6,000 tokens. The answer is 600 / 0.75 = 800 tokens.

**Step 2: Add the hidden parts.** The system instructions use about 500 tokens, and your question is 100 tokens. The total is 6,000 + 800 + 500 + 100 = 7,400 tokens.

**Step 3: Compare with the window.** 7,400 is below 8,000, so it fits with 600 tokens to spare. A second 4,500-word document would not fit.

The count includes the hidden system instructions, so the room you have is smaller than the number printed on the product's feature list.

### Conversation Memory

**Conversation memory** is how an assistant keeps track of what was said earlier in a chat. The mechanism is simple and a little surprising: the model itself remembers nothing between messages. Each time you send a message, the product sends the model the *entire conversation so far* as part of the new input, and the model reads it all again. The "memory" is the text sitting in the context window.

Some products add a separate saved memory that carries facts about you from one chat to the next. That is an extra feature, which you can usually view and switch off in settings. Chapter 4 covers what it means for privacy.

### Context Overflow

**Context overflow** happens when a conversation grows longer than the context window, so the product must drop or compress older content to make room. The model then answers as though the dropped content had never been said.

**Worked example.** A student chats with an assistant that has an 8,000-token window. In message 1 the student writes, "Use SI units, and my board is a Pico 2 W." Each question and answer after that uses about 600 tokens.

**Step 1: Find when the window fills.** After \( n \) exchanges the conversation holds about \( 600n \) tokens. Setting \( 600n = 8000 \) gives \( n = 13.3 \).

**Step 2: Interpret.** Through exchange 13 the conversation holds 7,800 tokens, which still fits. In exchange 14 it reaches 8,400, so the product must drop about 400 tokens from the oldest messages.

**Step 3: See the consequence.** The oldest message is the one that held the units and the board. The assistant stops "knowing" them. Answers may drift to US customary units or to code for the original Pico. Nothing on the screen announces this.

!!! mascot-warning "Old Instructions Scroll Away"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    In a long chat, the instructions you gave first are the first to fall out of the window, and the assistant will not tell you. Restate the units and the board name in every request that matters, or start a new chat with a short summary.

A second cause of drift is the opposite of overflow. A very long chat can hold information that is still inside the window but buried, and the model may not weigh it well. A fresh chat with a short, complete summary of the facts is often the better fix.

#### Diagram: Context Window Slider

<iframe src="../../sims/context-window-slider/main.html" width="100%" height="632px" scrolling="no"></iframe>

[Run Context Window Slider Fullscreen](../../sims/context-window-slider/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Context Window Slider</summary>
Type: microsim
**sim-id:** context-window-slider<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the exchange number at which a conversation overflows a given context window, and state which early instruction is lost.

**Prerequisites:** token, context window, conversation memory, context overflow (all defined in the sections above).

**Evidence of Mastery:** For 3 different window sizes and per-exchange token counts, the learner types the overflow exchange number before the animation runs. Mastery is 3 of 3 within one exchange of the computed value.

**Misconceptions:** (1) The assistant remembers the whole chat forever. (2) A bigger window removes the need to restate key facts. (3) The assistant warns you when something is dropped.

**Instructional Rationale:** The calculation is simple, but seeing the oldest messages fade out makes the cost of overflow concrete, and it ties a number to the behavior that learners otherwise notice only as odd answers.

**Content:**

A horizontal tape of message blocks. Each exchange adds a block of a chosen token size. A bracket shows the window, drawn as a fixed-width frame. Blocks that slide out of the left edge fade to gray. Message 1 is labeled "Use SI units. Board: Pico 2 W." Three scenarios: (window 8,000, 600 per exchange), (window 4,000, 500 per exchange), (window 16,000, 1,200 per exchange).

**Controls:**

- Select a scenario.
- Input "Overflow exchange" for the learner's prediction.
- Button "Add exchange" and button "Run to the end".

**Learner Activity:**

1. The learner calculates the exchange at which the total first exceeds the window and enters it.
2. The learner presses Run to the end and watches the tape slide.
3. The sim reports which message dropped first and shows a sample question and the assistant's likely drifted answer, such as the answer in feet and pounds.

**Feedback:** "Correct: overflow at exchange n" or "Not quite: divide the window size by the tokens per exchange." After the run: "The first message, with your units and board, is no longer visible to the model."

**Starting State:** The first scenario, one message on the tape, no prediction entered.

**Chapter Anchors:** The 8,000-token window, 600 tokens per exchange, the overflow at exchange 14, and the first message that names SI units and the Pico 2 W.
</details>

## Training Cutoff Date

The **training cutoff date** is the date after which the model's training data contains nothing. The model has no knowledge of events, products, or documents published after it. A model released today may have a cutoff many months earlier, because training and testing take time, and people keep using a model for a year or more after release.

**Worked example.** A model has a cutoff of January 2025, and you are using it in December 2026.

**Step 1: Compute the gap.** From January 2025 to December 2026 is 11 + 12 = 23 months.

**Step 2: Think about what changed.** In 23 months a MicroPython release can change a function name, a board can be revised, and a part can be discontinued. A data sheet can also get a new revision with a corrected rating.

**Step 3: Choose the check.** The assistant may confidently describe a library the way it worked at the cutoff. Check version-sensitive claims against the current documentation.

Models are usually unaware of their own cutoff. If you ask for "the latest version," you get the latest version *it knows about*, stated as if it were the latest.

### Model Version

A **model version** is the specific release of a model, usually shown as a name plus a number or date, such as a family name followed by a version label. Different versions of one assistant can give different answers to the same question, differ in cutoff date, and differ in skill at math or code. Providers update the models behind their products, sometimes without a visible announcement.

For that reason a result from an assistant is only reproducible if you record which version produced it. A line in your lab notebook takes ten seconds:

| Field | Example entry |
|---|---|
| Date | 2026-12-08 |
| Assistant and version | (as shown in the product's model menu) |
| Tools on | Code execution on, web search off |
| Board and software | Pico 2 W, MicroPython version from the REPL |
| Prompt | Pasted in full or saved as a file |

!!! mascot-tip "Log the Version Like a Part Number"
    ![Gage with a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Write down the assistant's name, its version, and which tools were on, next to every result you rely on. When an answer differs next week, that line tells you whether the model changed or you did.

### Web Search Tool

A **web search tool** lets an assistant look up pages on the internet and use what it finds in its answer. It is the main remedy for the training cutoff, because the assistant can read a page published after training ended.

Search narrows the gap but does not close it. The assistant may pick a poor source, misread a good one, or summarize a page it never fully read. So treat the cited link as the thing to check: open it and confirm the page says what the assistant claims. A summary with no link, or a link that does not support the claim, is a reason to distrust the answer.

## Beyond Text: Images and Code

Many assistants can do more than read and write plain text. Two extra abilities matter most to engineers: taking in pictures and files, and running code.

### Multimodal Input

**Multimodal input** means an assistant accepts more than one kind of content, such as text together with photos, screenshots, drawings, spreadsheets, PDFs, or audio. A student can photograph a hand sketch of a bracket, a wiring layout, or an error message on a screen and ask a question about it. This saves typing, and it lets the assistant see things that are hard to describe.

Each kind of input is converted into tokens before the model sees it, so images and documents also use up the context window. A single photo can cost hundreds or thousands of tokens.

### Image Understanding Limits

**Image understanding limits** are the ways an assistant misreads a picture even when it sounds sure. It tends to be good at the overall scene, such as "this is a breadboard with an LED," and weak at exact details. Common problems are:

- misreading small text, such as a dimension, a tolerance, or a resistor's color bands
- losing the scale, so a size is guessed from how the part looks and not from the drawing
- confusing left and right, up and down, or which wire goes to which pin
- describing detail that is not in the picture, in the same fluent voice it uses for detail that is

**Worked example.** A student photographs a bracket on a sheet next to a printed scale bar labeled 50 mm. The assistant says the bracket is "about 100 mm long." In the photo, the scale bar is 200 pixels wide and the bracket is 340 pixels long.

**Step 1: Find the scale.** The scale bar gives 50 mm / 200 px = 0.25 mm per pixel.

**Step 2: Convert the bracket.** 340 px × 0.25 mm/px = 85 mm.

**Step 3: Compare.** The assistant's 100 mm is 15 mm, or about 18%, too large. It guessed from appearance and ignored the scale bar that was in the picture. For anything you will machine or print, measure the real part with calipers instead, which is the "Trust, then measure" habit applied to a photo.

## Code Execution Tool

A **code execution tool** lets an assistant write a short program, run it in a protected environment, and read back the result before answering. When the tool is on, a calculation can be an actual computation done by a computer, instead of a prediction of what the answer would look like. Most assistants show the code they ran, and that code is the thing you check.

**Worked example.** Ask, "What is the mass of a 1 m long steel rod, 20 mm in diameter?" With code execution on, the assistant might run this program. The lines starting with `#` are comments for the reader.

```python
import math                       # gives us pi

diameter = 0.020                  # meters (20 mm)
length = 1.0                      # meters
density = 7850                    # kg per cubic meter, typical for steel

radius = diameter / 2             # radius is half the diameter
volume = math.pi * radius ** 2 * length   # cylinder volume: pi r^2 L
mass = density * volume           # mass = density times volume

print(mass)                       # prints 2.4661502330679874
```

**Step 1: Read the setup, not just the answer.** The inputs are in meters and kilograms, so the units are consistent. The formula \( V = \pi r^2 L \) is right for a cylinder. The density 7850 kg/m³ is a typical value for steel.

**Step 2: Check the result against an estimate.** Round the numbers: a volume near \( 3 \times 10^{-4} \) m³ times a density near 8000 kg/m³ is about 2.4 kg. That agrees with 2.47 kg.

**Step 3: Report with the right precision.** The inputs have two or three significant figures, so the mass is about 2.5 kg.

Code execution removes one failure, the model fumbling the arithmetic. It does not remove the others. The program can still use the wrong formula, the wrong density, or a diameter where a radius belongs, and it will run without complaint and print a clean number. You will learn to read and write Python yourself in Chapter 7, so these programs become checkable and not just trusted.

!!! mascot-tip "Ask to See the Code"
    ![Gage with a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    For any calculation, ask the assistant to run it as code and to show you the code. Then check the inputs and the formula, which is where the mistakes hide.

## Where Assistants Fail

Everything so far explains one pattern. An assistant produces text that fits, one token at a time, with no built-in step that checks the result against the world. The failures in this section are what that design produces, each a little different from the last.

### Hallucination

**Hallucination** is output from an AI model that is fluent and plausible but not true, such as a fact, a quote, a number, or a source that has no basis. The word is a metaphor. The model is not seeing things. It is doing what it always does, continuing text in a way that fits, and in this case the best-fitting continuation is false.

Hallucinations are most likely when:

- the topic is rare in the training data, such as a new product or a niche standard
- the question asks for a very specific value, such as a part rating or a page number
- the question assumes something false, so the easiest continuation goes along with it
- the assistant has no tool to look the answer up and no way to say "I don't know" that fits the pattern

**Worked example.** A student asks for the yield strength of 6061 aluminum, a common alloy for machined parts. The assistant answers "about 55 MPa." The value is not random. It is a real number for the same alloy in a different **temper**, the heat treatment that sets the alloy's strength. 6061 in the annealed state (6061-O) has a yield strength near 55 MPa, and 6061 in the common T6 temper has a minimum yield strength near 276 MPa. The assistant blended two real facts and attached the wrong one to the question.

**Step 1: Spot the claim that needs a source.** A specific property value for a specific condition is exactly the kind of claim to check.

**Step 2: Find the primary source.** Look up a manufacturer's or supplier's data sheet for 6061-T6 and read the yield strength for that temper.

**Step 3: Compare and decide.** The data sheet says about 276 MPa, roughly five times the assistant's number. Using 55 MPa would make a design look much weaker than it is, an error on the safe side here, but a wrong value in the other direction could mean a part that breaks.

The 3D Printing Course has a short section on [AI hallucination risks](https://dmccreary.github.io/3d-printing-course/chapters/15-ai-and-machine-learning/#ai-hallucination-risks) that gives further examples from the shop.

### Confident Wrong Answer

A **confident wrong answer** is an incorrect reply delivered in the same assured tone as a correct one. This is the most dangerous failure, because the tone of an assistant carries no information about its accuracy. The model learned its writing style from clear, authoritative text and feedback training rewarded answers that sound helpful, so it is fluent by default. Fluency does not track correctness.

Think about the opening example of this chapter. The assistant said the marker torque was 29.4 N·m. The error has a clear source, and you can find it by running the arithmetic backward: 20 × 9.81 × 0.15 = 29.4. The assistant used 20 as if it were kilograms, when the mass was 20 *grams*. The unit slip made the answer 1,000 times too large, and the paragraph around it was still tidy and well-organized.

**Worked example.** Catch it with the three checks from Chapter 1.

**Step 1: Units.** Torque should come out in N·m. It does, so the units pass. Units catch some errors, but not this one, because the mistake was a *prefix*, not a different unit.

**Step 2: Order of magnitude.** A 20 g marker weighs about 0.2 N. Multiplied by 0.15 m, the torque is about 0.03 N·m. The assistant's 29.4 N·m is about 1,000 times larger, and it exceeds the servo's stall torque of 0.18 N·m by a factor of more than 100.

**Step 3: Recompute with converted units.** 0.020 kg × 9.81 m/s² × 0.150 m = 0.0294 N·m. The correct answer was the assistant's number with the decimal point moved three places.

The lesson is about method, not about this assistant. When you read an answer, ignore how sure it sounds and ask what you would see if it were wrong. Then look for that.

### Invented Reference

An **invented reference** is a citation, quotation, web address, or book that an assistant produces and that does not exist. It is a special case of hallucination, and a convincing one. The assistant has seen thousands of real citations, so it knows what one looks like: authors, a year, a title in the right style, a journal name, volume, and page numbers. It can generate a new one that fits the pattern perfectly and matches no real paper.

An invented reference often mixes real and false parts. The authors may be real researchers who never wrote that paper, the journal may be real but never published that title, or the link may be shaped like a real address and lead nowhere.

!!! mascot-warning "A Citation Is Not a Source Until You Open It"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Assistants can invent a reference that looks perfect, and reports with invented references are a real integrity problem. Search for the exact title in a library catalog or a scholarly search engine, or follow the link, and cite only what you actually found and read.

**Worked example.** An assistant gives this reference, which was made up for this chapter:

> Hartwell, J. and Ng, P. (2019). "Torque Estimation in Servo Arms." *Journal of Applied Robotic Mechanics*, 14(3), 211–229.

**Step 1: Search the exact title.** Put the title in quotation marks in a library search and in a scholarly search engine. No record appears.

**Step 2: Check the journal.** Search for the journal by name. If the journal exists, check whether volume 14, issue 3 contains a paper at pages 211–229. If the journal does not exist, the reference is invented.

**Step 3: Decide.** No record means you cannot cite it. You may ask the assistant for a source, but you must find the paper yourself. A real one has a DOI or a library entry, and you can read it.

Chapter 5 covers a complete routine for checking sources, and Chapter 6 explains why submitting an unchecked reference is an academic-integrity problem and not a typing error.

#### Diagram: Claim Checker

<iframe src="../../sims/claim-checker/main.html" width="100%" height="572px" scrolling="no"></iframe>

[Run Claim Checker Fullscreen](../../sims/claim-checker/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Claim Checker</summary>
Type: microsim
**sim-id:** claim-checker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge eight assistant statements as supported, wrong value, or invented source, and name the check that would settle each, scoring at least 6 of 8 on the first judgment.

**Prerequisites:** hallucination, confident wrong answer, invented reference, units and order-of-magnitude checks from Chapter 1 (all defined in the sections above and in Chapter 1).

**Evidence of Mastery:** For each of the 8 statements the learner commits a judgment and a check before the answer is shown. A statement is correct when both the judgment and the check match the key. Mastery is 6 of 8 correct. Reading the explanation first is not evidence.

**Misconceptions:** (1) A confident, well-formatted answer is probably right. (2) A reference that looks complete is real. (3) A number with the correct unit is correct.

**Instructional Rationale:** Evaluate-level work needs the learner to decide, with a reason, in the same tone-neutral setting where real assistants fail. All eight statements are written in the same confident voice so that style gives no clue.

**Content:**

Every statement is shown as if from an assistant, in the same plain, confident style. The key, in fixed order:

| # | Statement shown | Judgment | Check that settles it |
|---|---|---|---|
| 1 | "The SI unit of torque is the newton-meter." | Supported | Look up the unit in an SI reference |
| 2 | "6061-T6 aluminum has a yield strength of about 55 MPa." | Wrong value | Read the 6061-T6 data sheet (about 276 MPa; 55 MPa is the annealed temper) |
| 3 | "A 20 g mass weighs about 2 N." | Wrong value | Recompute: 0.020 kg × 9.81 m/s² = 0.196 N |
| 4 | "Steel has a density of about 7,850 kg/m³." | Supported | Compare with a materials table |
| 5 | The Hartwell and Ng (2019) reference shown in the chapter | Invented source | Search the title, the journal, and the volume |
| 6 | "One inch is 2.45 cm." | Wrong value | Convert with the exact definition, 2.54 cm |
| 7 | "The original Pico (RP2040) has 264 KB of RAM." | Supported | Read the manufacturer's data sheet |
| 8 | "Standard gravity is 9.81 m/s²." | Supported | Check a physics reference |

The answer key has 4 Supported, 3 Wrong value, and 1 Invented source statement. The Hartwell and Ng reference is stated in the sim as invented for this exercise.

**Provenance:** Statements 2, 3, 6, and 5 are constructed errors of the kinds the chapter describes. They are not quotations from any assistant.

**Learner Activity:**

1. The learner reads a statement, chooses one of three judgments, and chooses a check from a list of four (data sheet or reference, recompute with units, search for the source, ask the assistant again).
2. The sim reveals the key and a one-sentence reason.
3. A summary shows the count correct and lists the missed statements.

**Feedback:** "Correct: <judgment>, settled by <check>" or "Not quite: <judgment>. <reason>". The option "ask the assistant again" is always marked: "Asking again can repeat the same error. Use an independent source." The summary says "Mastery reached" at 6 or more.

**Starting State:** Statement 1 and the three judgment buttons.

**Chapter Anchors:** The 6061 temper example, the 20 g marker, and the invented Hartwell and Ng reference.
</details>

### Arithmetic Errors in AI

**Arithmetic errors in AI** are mistakes a language model makes in calculation, especially with long numbers, many digits, or several steps. The cause follows from what you now know. The model does not execute a multiplication. It predicts digit tokens that look like the answer to one. Short, common sums such as 12 × 12 appear in training text often enough to be reliable, while a product like 3.1416 × 0.01² × 7850 has no ready-made pattern to copy. Because numbers are cut into several tokens, as the token section showed, the model also never sees a number as one quantity.

The result is an answer with the right size of number, the right number of digits, and the wrong value, and a model reasoning step by step improves the odds without removing the risk. The fix is to take the arithmetic away from the language model. Have the assistant use a code execution tool and show the code, or do the calculation yourself, or paste the numbers into a calculator or a short Python program and compare.

## Summary and Key Takeaways

An assistant is a stack of ideas, and each one explains a behavior you now know how to anticipate. The habit that ties them together is the one this book keeps repeating: treat what the assistant says as a claim, and test it.

- **Artificial intelligence** is the broad field. **Machine learning** is the part that learns patterns from examples, and a **neural network** is a model built from layers of weighted neurons.
- **Training data** sets what a model can do. It is reliable inside the range of its data and unreliable outside it, and **AI bias** is the tilt the data leaves behind.
- A **large language model** is a neural network trained to predict text. An **AI chat assistant** wraps it with instructions, history, tools, and filters. A **reasoning model** works through intermediate steps but is not thereby verified.
- Text is cut into **tokens**. **Next-token prediction** builds a reply one token at a time, and **probabilistic output** means two runs can differ and long chains accumulate risk.
- The **context window** holds everything the model can use. **Conversation memory** is only the chat text resent each turn, and **context overflow** silently drops the oldest messages.
- The **training cutoff date** and **model version** limit what the assistant knows and how reproducible a result is. A **web search tool** narrows the gap if you open the source.
- **Multimodal input** lets an assistant read images, but **image understanding limits** mean you must measure the real part. A **code execution tool** turns a guessed calculation into a real one, and you check its code.
- **Hallucination** is fluent text with no basis. A **confident wrong answer** carries no warning in its tone, an **invented reference** is a citation that does not exist, and **arithmetic errors in AI** come from predicting digits instead of computing.

!!! mascot-celebration "You Can Explain a Confident Wrong Answer"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now explain why an assistant's answer can be fluent and wrong, using next-token prediction, training data coverage, and the context window. That is the "why" behind every check you will learn in the rest of the course, and you worked out the mechanism yourself.
