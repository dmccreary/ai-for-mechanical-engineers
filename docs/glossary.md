# Glossary of Terms

Definitions for the concepts in the AI for Mechanical Engineers learning graph, listed alphabetically.

#### 3D Printing

An additive manufacturing process that builds a part layer by layer from a digital model, most commonly by extruding melted plastic filament through a moving nozzle.

#### Academic Integrity

Honesty and fairness in academic work, including doing one's own work, giving credit to every source, and following the stated rules for permitted help and collaboration.

**Example:** Submitting an assistant's solution as one's own, when the assignment forbids AI help, violates academic integrity.

**See also:** Course AI Policy

#### Acceleration

The rate of change of velocity with time, a vector measured in m/s², which is nonzero whenever an object speeds up, slows down, or changes the direction in which it moves.

#### Accelerometer

A sensor that measures acceleration along one or more axes, including the steady acceleration due to gravity, which also lets it sense tilt when it is not moving.

#### Accountability for AI Output

The principle that the person who submits or acts on AI-generated work is responsible for its correctness and consequences, exactly as if that person had produced the work without help.

**Example:** If an unchecked assistant value causes a servo to overload, the error belongs to the student who used the value, not to the assistant.

#### Accuracy

The closeness of a measured value to the true or accepted value of the quantity being measured, so that a reading with small deviation from the true value is called accurate.

**Example:** A scale that reads 102 g for a certified 100 g mass is off by 2 g, regardless of how consistently it repeats that reading.

**Contrast with:** Precision

#### Actuator

A device that converts a control signal and a supply of energy into physical action, such as rotation, linear motion, or force, allowing a controller to change the physical world.

**Contrast with:** Sensor

#### ADC Reading Conversion

The calculation that turns a raw converter reading into a voltage with units, by taking the reading as a fraction of full scale and multiplying by the full-scale voltage.

**Example:** voltage = reading × 3.3 / 65535, so a reading of 32768 corresponds to about 1.65 V.

#### AI Agent

A system in which a language model decides, step by step, which tools to use and which actions to take, and when to stop, rather than only replying with text.

**Example:** An agent that turns "draw a square" into a sequence of servo commands and sends them to the arm.

**See also:** AI Command Validation, Human in the Loop

#### AI Bias

A systematic skew in an AI system's outputs that unfairly favors or disfavors certain groups, ideas, or answers, usually inherited from imbalances in its training data or design choices.

**Example:** An assistant that defaults to parts and standards common in one country, even when the user works elsewhere, shows a form of AI bias.

#### AI Chat Assistant

A software application in which a person converses in ordinary language with a large language model, often with added features such as file upload, web search, code execution, and saved memory between conversations.

#### AI Citation

A credit placed at the point where specific AI-produced content appears in a piece of work, naming the assistant that produced it and where the record of the exchange can be found.

**Example:** A footnote under a code listing stating which assistant wrote the first draft and which log entry records the request.

**Contrast with:** AI Use Disclosure

#### AI Code Generation

The use of an AI assistant to write program code from a plain-language description, which produces plausible code quickly but may contain logic errors, invented functions, or code written for a different device.

**Example:** Asking for MicroPython to blink an LED and receiving code that uses a pin number from a different board.

**See also:** Invented Library Function, Code Review Checklist

#### AI Command Validation

The checking of every command produced by an AI system against fixed rules, in code the AI cannot change, before any motion occurs, with any plan that breaks a rule refused as a whole rather than repaired.

**Example:** Rejecting a plan whose shoulder angle exceeds 80° or whose single step moves a joint more than 40°.

#### AI Diagram Errors

Mistakes in a free-body diagram or force list that an AI assistant draws or describes, such as missing or extra forces, wrong directions, misplaced points of application, or mislabeled values.

**Example:** An AI-drawn diagram of a held arm link that shows the servo torque but omits the link's own weight.

**See also:** Free-Body Diagram

#### AI Geometry Limits

The shape-related tasks that a text-based AI assistant cannot reliably perform, such as seeing a part, checking parts for interference, knowing a printer's tolerances, or confirming that a mesh is watertight.

**Example:** An assistant can write a parameter table for a bracket but cannot confirm that the bracket will clear the servo horn.

#### AI Output as a Claim

The stance that every AI reply is a statement to be tested with independent evidence rather than a result to be accepted, however confident, detailed, or well formatted it appears. It is the central idea of the course.

**Example:** Treating an assistant's "0.0736 N·m" as a hypothesis and checking it with units, an estimate, and a hand calculation before using it.

**See also:** Predict-Ask-Check Loop

#### AI Use Disclosure

A statement in submitted work that says whether and how an AI assistant helped with the work as a whole, usually pointing to the relevant entries in the AI use log.

**Example:** "I used an assistant to find an error in my setup; I wrote the solution and ran the checks myself. See AI use log entries 4 and 5."

**Contrast with:** AI Citation

#### AI Use Log

A dated record of each use of an AI assistant on course work, listing the assistant and its version, the request, what was used, how it was checked, and what was decided.

**Example:** "Entry 7, Oct 3: asked for a voltage-divider value for the echo pin; used 1 kΩ and 2 kΩ; checked with the divider formula and a multimeter."

**See also:** Verification Log, AI Use Disclosure

#### AI Wiring Advice Check

The electrical safety check applied to a wiring plan written by an AI assistant, treating every connection, resistor value, and voltage in the plan as a claim to be verified before power is applied.

**Example:** Confirming that each pin number in an assistant's plan matches the pinout for the named board, and that no GPIO pin will see more than 3.3 V.

#### AI Writing Assistance

The use of an AI assistant to help with writing tasks, such as outlining, tightening wording, or checking grammar, while the writer remains responsible for the content, its accuracy, and its claims.

**Example:** Asking an assistant to shorten a report's method section, then checking that no number or condition was changed.

**See also:** Author Voice and Ownership

#### AI-Assisted Brainstorming

The use of an AI assistant to generate many possible design ideas quickly, in order to widen the range of concepts considered rather than to choose among them.

**Example:** Asking for fifteen ways to grip a marker, then sketching the three most promising alongside the team's own ideas.

#### AI-Assisted Data Analysis

The use of an AI assistant to help process, plot, or interpret measured data, such as writing analysis code or suggesting a fit, with every result checked against the raw data and physical expectations.

**Example:** Asking an assistant for a script that fits a line to a CSV file, then checking its slope against two points read by hand.

#### AI-Assisted Debugging

The use of an AI assistant to help locate and fix bugs, typically by sharing the code, the full error message, the expected and actual behavior, and the device details, then testing any suggested fix.

**See also:** Minimal Failing Example

#### AI-Assisted Problem Setup

The use of an AI assistant to prepare a problem's setup, including axes, sign conventions, forces and their locations, equations, and assumptions, written step by step for the student to inspect, rather than only to produce a final number.

**Example:** Asking for every force on the link and where it acts, then checking each item against your own free-body diagram before doing the arithmetic.

#### AI-Generated Practice Problems

Exercises created by an AI assistant on request, useful for extra repetition on a skill but subject to the same errors as any AI output, including wrong answer keys and physically unrealistic numbers.

**Example:** Requesting five LED-resistor problems, solving them before viewing the key, then checking any disagreement with V = IR.

#### Analog-to-Digital Converter

A circuit that converts a continuously varying voltage into a whole number proportional to it. The Pico's converter has 12-bit hardware, but MicroPython's read_u16() scales its readings to 0–65535 across 0 to 3.3 V.

**Example:** ADC(26).read_u16() returns a number representing the voltage on GP26.

#### Analogy Breakdown

The point at which a comparison used to explain a concept stops matching the real thing. Identifying that point keeps the comparison from teaching a false rule.

**Example:** A wrench analogy for shoulder torque fails because an arm's moment arm shrinks as the arm lifts, while a wrench handle's usually stays fixed.

#### Analogy Request

A request asking an AI assistant to explain an unfamiliar concept by comparing it with a familiar one, to build intuition before working with the formal definition and equations.

**Example:** Asking for an analogy that explains voltage, current, and resistance using water pressure, flow, and pipe width.

**See also:** Analogy Breakdown

#### Arithmetic Errors in AI

Numerical mistakes a language model makes when it calculates in text, such as dropped digits, misplaced decimal points, or wrong powers of ten, which occur because it predicts digits as tokens instead of computing them.

**Example:** Multiplying 0.025 × 9.81 × 0.30 and reporting 0.7358 instead of 0.0736 is a typical arithmetic error.

**See also:** Hand Calculation Spot Check, Code Execution Tool

#### Arithmetic Expression

A combination of numbers, variable names, and operators such as +, -, *, /, and ** that a program evaluates, following precedence rules, to produce a single numeric result.

**Example:** In torque = mass * 9.81 * length / 2, everything to the right of the equals sign is an arithmetic expression.

#### Arm Workspace

The set of positions a robot arm's hand can reach; the usable portion is further reduced by joint limits and by the torque the joints can safely supply.

**Example:** Two 0.10 m links can reach any point from 0 to 0.20 m from the shoulder if their joints turn freely.

#### Artificial Intelligence

The field of computer science that builds systems able to perform tasks usually associated with human thinking, such as understanding language, recognizing images, planning actions, and making predictions from data.

#### Ask Before Answering

A prompting technique that instructs the assistant to raise clarifying questions about missing or unclear information before attempting a solution, rather than filling the gaps with its own guesses.

#### Assistant Comparison

A test that gives the same request to two or more AI assistants or model versions and compares their replies. Disagreement points to what should be checked, while agreement is only weak evidence, since different models can share the same mistake.

**Example:** Two assistants recommend different LED resistor values, so the student settles the question with Ohm's law rather than a vote.

**See also:** Cross-Assistant Check, Prompt Comparison

#### Assumptions in a Prompt

The simplifications that a request tells the assistant to use, such as ignoring friction or treating a link as uniform, so the reply rests on the same assumptions as the user's own work and can be compared with it.

**Example:** "Assume the link is a uniform rod and the servo horn's mass is negligible."

#### Attaching Source Documents

The practice of giving an assistant the actual reference material, such as a datasheet page or lab handout, so its reply is based on that material and each value can be traced to a specific line rather than to the model's memory.

**Example:** Attaching the servo datasheet page and asking the assistant to quote the exact line that gives the stall torque.

**See also:** Primary Source

#### Attempt-First Rule

A study practice of making one's own attempt, including a prediction, a problem setup, and solution steps, before asking an assistant for help, and including that attempt in the request.

**Example:** Pasting your own free-body diagram and equation and asking, "Where is my first mistake?" rather than "Solve this."

#### Audience and Level Setting

The part of a request that tells the assistant who will read the reply and what that reader already knows, so the explanation's vocabulary, depth, and assumed background match the actual reader.

#### Author Voice and Ownership

The quality of written work that reflects the author's own reasoning, choices, and judgment, together with the author's responsibility for every claim in it, even where an AI tool helped shape the wording.

#### Axis Labels and Units

The text along each axis of a graph that names the quantity displayed and its unit, without which the numbers on the graph cannot be interpreted or compared.

**Example:** "Time (s)" on the horizontal axis and "Temperature (°C)" on the vertical axis.

#### Bill of Materials

A list of every part and material needed to build a product, with quantities, descriptions, part numbers, and often suppliers and costs.

#### Board Differences

The facts that change from one Pico board to another, such as processor, memory, firmware file, onboard LED wiring, and wireless capability, which can make identical code behave differently on each board.

**Example:** Old code that drives the onboard LED with Pin(25) works on the original Pico but not on a wireless board, where the LED is reached as Pin("LED").

**See also:** Outdated Pico Advice, Device Context in a Prompt

#### Breadboard

A reusable plastic board with rows of internally connected spring clips into which components and jumper wires are pressed to build temporary circuits without soldering.

#### Calibration

The process of comparing an instrument's readings with reference standards across its range and determining the correction, often a fitted line, that converts raw readings into accurate values.

**Example:** Recording a sensor's readings at three known temperatures and fitting the line that maps each reading to degrees Celsius.

#### Capstone Demonstration

The final showing of a capstone project, in which the team states its prediction before running the measurement in front of the audience and then explains any gap between the two.

#### Capstone Project

The culminating four-week team project of the course, in which students design, build, and test a system built around a measurable prediction, applying the course's methods from start to finish.

**See also:** Capstone Proposal, Capstone Demonstration

#### Capstone Proposal

The document written at the start of the capstone project that states its goal, measurable requirements, planned tests, safety review, and team responsibilities before any building begins.

**Example:** A proposal that commits to predicting the arm's hand position within ±3 mm and lists the test that will check it.

#### Center of Mass

The point at which an object's entire mass can be treated as concentrated when calculating its motion and the moment of its weight; for a uniform straight rod it lies at the midpoint.

**Example:** A uniform 0.10 m link's weight acts at its center of mass, 0.05 m from the joint, which sets the moment arm in the torque calculation.

#### Code Execution Tool

A feature that lets an AI assistant write a program, run it in an isolated environment, and report the actual output, making calculations more dependable than arithmetic done in text, provided the program itself is correct.

**Example:** Asking the assistant to compute a unit conversion with code, then reading the code it ran, avoids a dropped-digit error.

**See also:** Arithmetic Errors in AI

#### Code Reading

The practice of reading through code carefully, line by line, to understand what each part does and to predict the program's behavior before running it.

#### Code Review Checklist

A short, fixed list of questions applied in the same order to every piece of code the reviewer did not write, including AI-generated code, so that no routine but important check gets skipped.

#### Cognitive Offloading

Handing a mental task to an external tool, such as a calculator or AI assistant, so that the person no longer performs it. It saves effort, but when applied to skills still being learned, those skills fail to develop.

**Example:** Letting an assistant set up every statics problem means never learning to draw free-body diagrams unaided.

**Contrast with:** Productive Struggle

#### Comment and Docstring

Two kinds of explanatory text in Python code: a comment begins with # and is ignored when the program runs, while a docstring is a string placed first in a function or module to document its purpose and usage.

#### Computer Program

A sequence of instructions, written in a programming language, that a computer carries out in order to perform a task, such as calculating values, reading sensors, or controlling devices.

#### Computer-Aided Design

Software used to create precise digital models and drawings of parts and assemblies, from which designs can be analyzed, documented, and manufactured; commonly abbreviated CAD.

#### Concept Sketching

The making of quick, rough drawings of several possible design solutions to explore and communicate ideas before committing to detailed design.

#### Conditional Statement

A program structure, written in Python with if, elif, and else, that runs different blocks of code depending on whether a stated condition evaluates as true or false.

**Example:** if angle > 80: print("Over limit") flags a shoulder angle beyond the arm's allowed range.

#### Confident Wrong Answer

An incorrect AI reply delivered in the same assured, polished tone as a correct one, with no signal of doubt. The error may come from arithmetic, reasoning, or fabrication; the confident wording carries no information about correctness.

**Example:** "The holding torque is 0.736 N·m," stated flatly when the correct value is 0.0736 N·m, is a confident wrong answer.

**See also:** AI Output as a Claim

#### Confidential Information

Information that its owner has restricted from public disclosure, such as an employer's designs, a sponsor's data, or unpublished test results, which may not be shared with outside services without permission.

#### Conservation Law Check

A verification that a result does not violate a conservation principle, such as conservation of energy, mass, or charge, for example by claiming more energy out of a device than went into it.

**Example:** A motor said to deliver 12 W of mechanical power from 10 W of electrical input fails the conservation law check.

#### Constraint

A limit that every acceptable solution must stay within, such as a budget, size, mass, supply voltage, deadline, or available tool. It restricts how a goal may be reached rather than stating the goal itself.

**Example:** "Use only the lab's 5 V servo supply and parts from the kit" is a constraint on the arm design.

**Contrast with:** Requirement

#### Constraints in a Prompt

The limits that a request tells the assistant any acceptable answer must respect, such as a supply voltage, budget, available parts, or allowed library, which rule out answers that are correct in general but unusable here.

**Example:** "The solution must run on a Pico 2 W with 3.3 V logic and use only parts in our lab kit."

**See also:** Missing Constraint

#### Context Engineering

The deliberate choice of what goes into an assistant's context window, in what form and order, so that it has the information it needs and nothing that misleads it. Writing the request is one part; attachments, saved memory, and conversation history are others.

**Example:** Attaching only the relevant datasheet page instead of the full manual, and leaving out an old, unverified chat.

**See also:** Context Window, Attaching Source Documents

#### Context Overflow

The condition in which a conversation and its attachments grow past the context window, so older material is dropped or compressed and the assistant loses track of earlier facts, limits, or corrections.

**Example:** Late in a very long debugging chat, an assistant that forgets the 3.3 V pin limit stated at the start may be suffering context overflow.

**See also:** Context Window, Fresh Conversation Reset

#### Context Window

The maximum amount of text, counted in tokens, that a language model can take into account at one time, including the system instructions, the conversation so far, any attached files, and the reply being written.

**Example:** Pasting an entire 200-page microcontroller manual into a chat consumes much of the context window and leaves less room for the conversation.

**See also:** Context Overflow, Token

#### Conversation Memory

The information an AI assistant carries between turns of one chat or across separate chats, either because earlier messages remain in the context window or because the product stores saved notes about the user.

**Example:** An assistant may reuse a servo voltage from an earlier chat in a new answer without saying where the number came from.

#### Course AI Policy

The written statement of what AI use is allowed in a particular course and on each of its assignments, which can differ between courses and between assignments within one course.

**Example:** A course may allow assistants for lab code but forbid them on the weekly unaided quiz.

#### Cross-Assistant Check

A verification step that asks a second assistant, or another version of the first, the same question and compares the replies, using any disagreement to locate lines worth checking rather than to decide which answer is right.

**Example:** Two assistants disagree on a voltage-divider output, which tells the student to recompute that step with the divider formula.

**See also:** Assistant Comparison

#### CSV File

A plain-text file of comma-separated values in which each line holds one record and commas separate the fields, readable by spreadsheets and data analysis programs alike.

**Example:** The line 1250,23.4 might record a time of 1250 ms and a temperature of 23.4 °C.

#### Data Logging

The automatic recording of measurements over time, usually with a timestamp on each record, to a file or another device so the data can be analyzed later.

#### Data Plot

A graph that displays measured or calculated data points, usually with one variable along each axis, to reveal trends, relationships, and unusual values that a list of numbers would hide.

#### Data Privacy

The protection of personal information, such as names, contact details, grades, or health data, from being collected, shared, or used without proper consent.

**Example:** Pasting a teammate's phone number and grades into a chat assistant may send that information to an outside company's servers.

#### Data Type

The category of a value in a program, such as integer, floating-point number, string of text, or Boolean, which determines how the value is stored and what operations can be performed on it.

**Example:** "3.3" in quotes is a string and cannot be multiplied as a number, while 3.3 without quotes is a float.

#### Datasheet

A document published by a component's manufacturer that gives its specifications, ratings, pin functions, operating limits, and typical performance curves, serving as the authoritative reference for that part.

#### DC Motor

A motor that converts direct-current electrical energy into continuous shaft rotation, with speed rising as applied voltage increases and direction reversing when the supply polarity is reversed.

#### Decision Matrix

A table that scores each design concept against a set of weighted criteria and adds the weighted scores to rank the concepts.

**Example:** Rating three gripper concepts from 1 to 5 on cost, grip strength, and ease of printing, with grip strength weighted most heavily.

**See also:** Weight Sensitivity Check, Trade Study

#### Degrees of Freedom

The number of independent ways a mechanism can move; for a robot arm it equals the number of independently controlled joints.

**Example:** The Pico two-joint arm has 2 degrees of freedom, enough to place its hand at a point in a vertical plane but not to choose the hand's angle as well.

#### Derived Units

Units formed by multiplying or dividing SI base units, many of which carry their own names, such as the newton (kg·m/s²), joule (N·m), watt (J/s), volt (W/A), and ohm (V/A).

**Example:** Torque in N·m and electrical power in W are both derived units used when choosing a servo for the robot arm.

**Contrast with:** SI Base Units

#### Design for Manufacturability

The practice of shaping a design so it can be made easily, reliably, and cheaply with the intended production method.

**Example:** Replacing a steep overhang with a 45° chamfer so a printed bracket needs no support material.

#### Design Iteration

One cycle of revising a design in response to test results or review findings and then testing again; a design typically passes through several such cycles before it is finished.

#### Design Review

A meeting in which a design is presented to others who examine it critically for errors, risks, and unmet requirements before work moves to the next stage.

#### Design Verification Test

A test that checks whether a built design meets one specific measurable requirement, with the pass rule written down before the test is run.

**Example:** Hanging a 20 g marker at full reach for 60 s and measuring sag against the 2 mm limit.

**See also:** Measurable Requirement, Verification Report

#### Device Context in a Prompt

The exact description of the hardware and software an answer must work with, such as the board model, firmware, part numbers, supply voltage, and pin assignments, included in a request so the advice fits the actual device.

**Example:** "Raspberry Pi Pico 2 W running MicroPython; hobby servo on a separate 5.0 V supply; signal wire on GP15."

**See also:** Board Differences

#### Digital Input

A GPIO pin configured to sense whether the voltage applied to it is high or low, which the program reads as 1 or 0, used to detect buttons, switches, and on-off sensor signals.

**Example:** button = Pin(14, Pin.IN, Pin.PULL_UP) prepares GP14 to read a push button.

#### Digital Multimeter

A handheld electronic instrument that measures voltage, current, and resistance, and usually continuity, displaying each result as a number on a screen.

#### Digital Output

A GPIO pin configured so the program drives its voltage high, 3.3 V on the Pico, or low, 0 V, used to switch LEDs, send signals to other circuits, or enable a driver board.

**Example:** led = Pin(15, Pin.OUT) followed by led.value(1) lights an LED wired to GP15.

#### Dimensional Analysis

A method of checking or building equations by tracking the dimensions, such as length, mass, and time, of every term, based on the rule that only terms with identical dimensions can be added, subtracted, or set equal.

**Example:** A proposed pendulum-period formula that works out to units of m/s instead of s must be wrong, no matter how reasonable its numbers look.

**See also:** Unit Check

#### Dimensional Tolerance

The permitted variation in a part's dimension, stated as a range around the nominal size, within which the part is still acceptable for its purpose.

**Example:** A hole specified as 3.2 ± 0.1 mm passes inspection if it measures anywhere from 3.1 to 3.3 mm.

#### Displacement and Velocity

Two vector quantities of motion: displacement is the straight-line change in position from start to end, in meters, and velocity is the rate at which displacement changes, in meters per second, including direction.

**Example:** An arm's hand moving 0.05 m to the right in 0.5 s has an average velocity of 0.1 m/s to the right.

#### Efficiency

The ratio of useful output energy or power to total input energy or power, expressed as a fraction or percentage, which for any real machine is less than 100% because of losses such as friction and heating.

**Example:** A motor delivering 1.5 W of mechanical power from 2.5 W of electrical input is 60% efficient.

#### Electric Current

The rate at which electric charge flows past a point in a conductor, measured in amperes, where one ampere equals one coulomb of charge passing each second.

**Example:** A typical indicator LED in the lab runs at about 5 to 10 mA.

#### Electrical Safety Check

A fixed, ordered list of checks run before powering a circuit for the first time in a session, beginning with checks on paper and with power off and ending with the first power-up.

#### Emergency Stop

A control that halts dangerous machine motion as quickly and reliably as possible; a hardware version cuts actuator power directly, while a software version stops sending commands and can fail along with the program.

**Example:** A switch in the servo supply's positive wire, mounted outside the arm's reach, stops the arm even if the Pico freezes.

#### Engineering

A profession that applies science, mathematics, and measured evidence to design, build, and improve devices, structures, and systems that meet human needs within limits of cost, safety, time, and available resources.

**Example:** Designing a bracket to hold a servo without bending, then loading it to confirm that it really does not bend, is engineering in miniature.

#### Engineering Assumption

A deliberate, stated simplification that makes a problem solvable, such as treating a link as uniform or ignoring friction, accepted because its effect on the result is judged small enough for the purpose.

**Example:** Treating the servo horn's mass as negligible simplifies a torque calculation; writing the assumption down lets someone check it later.

**See also:** Hidden Assumption, Model Assumptions

#### Engineering Code of Ethics

A written set of principles adopted by a professional engineering society, such as NSPE or ASME, that defines engineers' duties to the public, clients, employers, and the profession, with public safety placed first.

**See also:** Public Safety, Professional Responsibility

#### Engineering Design Process

An iterative sequence for creating a solution to a need: define the problem and its requirements, generate concepts, select one, build a prototype, test it, and improve the design based on the results.

**See also:** Need Statement, Design Iteration

#### Engineering Handbook

A reference book that compiles standard formulas, material properties, data tables, and accepted practices for a field of engineering, used to look up checked values and established methods.

#### Engineering Judgment

The ability to make sound technical decisions when information is incomplete, drawing on physical principles, experience, and awareness of consequences, including recognizing when a result is good enough and when it needs more checking.

#### Engineering Notebook

A dated, chronological record of an engineer's work, including ideas, sketches, calculations, measurements, decisions, and results, kept so the work can be traced, checked, and repeated.

**See also:** AI Use Log

#### Engineering Problem

A situation that calls for a decision or a prediction made with incomplete information and subject to limits such as cost, safety, and time. Unlike a textbook exercise, it rarely arrives with exactly the numbers needed to solve it.

**Example:** "Make the arm hold a marker" is an engineering problem; turning that sentence into a torque calculation with known masses and lengths is the first step toward solving it.

**See also:** Givens and Unknowns, Structured Problem Solving

#### Engineering Sketch

A quick, labeled drawing of a part, system, or situation that shows geometry, dimensions, forces, or connections clearly enough to reason about a problem, without the precision of a formal drawing.

#### Environmental Cost of AI

The energy, water, hardware, and other resources consumed in training and running AI models, together with the resulting carbon emissions and other effects on the environment.

#### Error Bars

Line segments drawn through a plotted data point, extending above and below it or to either side, whose length shows the uncertainty or spread of that value.

**Example:** Error bars of ±0.03 s on each pendulum-period point show whether a model curve passes within the measurement uncertainty.

#### Error Message Reading

The skill of interpreting a program's error output, including the error type, its message, and the file and line number shown in the traceback, to locate and understand a fault.

**Example:** "NameError: name 'lenght' isn't defined" on line 12 points straight to a misspelled variable name.

#### Error Source Analysis

The separation of a difference between model and measurement into its causes by testing one suspected source at a time, such as random error, systematic error, a model assumption, or a mistake in the work.

**Example:** Recalibrating the joint first and re-measuring shows whether the 2.3 mm gap came from the servo zero or from link sag.

#### Ethical Dilemma Analysis

A structured method for examining a situation in which obligations or values conflict, by identifying the stakeholders, options, consequences, and relevant principles, in order to reach a justified decision.

**Example:** Weighing a deadline against an untested safety concept before deciding whether to demonstrate the arm to visitors.

#### Experiment Plan

A written plan, prepared before testing, that states the question, the prediction, the variables, the equipment, the procedure, the number of trials, and how the data will be analyzed.

#### Experimental Variable Control

The practice of changing only one variable at a time while holding all others fixed, so that any change in the result can be attributed to the variable being tested.

**Example:** Varying a pendulum's length while keeping its release angle and bob mass the same for every trial.

#### Explain-Back Technique

A learning technique in which the student explains a concept or solution in their own words and then asks an assistant to point out gaps, errors, or vague parts in that explanation.

**Example:** Explaining why a pull-up setting keeps a button input from floating, then asking the assistant what the explanation got wrong or left out.

#### Factor of Safety

The ratio of a part's capacity, such as its failure load or rated torque, to the load it is actually expected to carry, chosen greater than one to cover uncertainty in loads, materials, and models.

**Example:** A servo with 0.15 N·m stall torque limited to a 0.075 N·m working load has a factor of safety of 2.

#### Failure Mode Analysis

A systematic review of the ways a design or part could fail, with the causes, effects, likelihood, and severity of each, used to decide which design changes and tests matter most.

**Example:** Listing servo overheating, a snapped link, and a loose signal wire as failure modes of the arm, and ranking them by severity.

#### Falsifiable Prediction

A prediction stated precisely enough, with a value, a tolerance, and test conditions, that a measurement could show it to be wrong.

**Example:** "The 0.50 m pendulum's period will be 1.42 ± 0.03 s" can be refuted by a stopwatch; "it will swing about a second" cannot be pinned down.

#### Feedback Control Idea

The principle of measuring what a system actually did, comparing it with the target, and using the difference, called the error, to choose the next command, repeated continuously. Closed-loop systems use it; open-loop systems send a command and do not check the result.

**Example:** Reading a potentiometer on a motor-driven joint and nudging the motor until the measured angle matches the target angle.

#### Fermi Estimate

A quick approximate calculation that breaks a hard-to-know quantity into simpler factors that can be guessed reasonably, then combines them to reach an answer that is usually within a factor of ten.

**Example:** Estimating the arm's holding torque as roughly 0.05 kg × 10 m/s² × 0.1 m ≈ 0.05 N·m gives a number to compare with an assistant's reply.

#### Figure and Caption

A plot, diagram, or photograph in a document together with the numbered text beneath it that states what the image shows and the key point it supports.

**Example:** "Figure 3. Measured and predicted hand height versus shoulder angle; error bars show ±2 mm."

#### File Writing on the Pico

Saving program data to a file in the Pico's flash memory with Python's open() in write or append mode, so the data survives a reset or a loss of power.

**Example:** with open("log.csv", "a") as f: f.write("1250,23.4\n") adds one line to a data log.

#### First Wrong Step

The earliest step in a multi-step reply whose result does not follow from its own inputs. Every later step inherits the error, so a tidy final answer can rest on a single early mistake carried through correct arithmetic.

**Example:** A reply whose second step uses a link length of 0.15 m instead of the given 0.10 m has its first wrong step there, even if every later multiplication is right.

#### Fit Residuals

The differences between each measured value and the value a fitted model predicts at the same input; a visible pattern in these differences shows that the model's shape is wrong.

**Example:** Differences that run positive, then negative, then positive across the data reveal that a straight line is the wrong model for a curved trend.

**See also:** Linear Fit

#### Follow-Up Question

A question asked later in the same conversation that builds on an earlier reply, used to clarify, challenge, or extend it without restating all of the original context.

#### For Loop

A loop that repeats a block of code once for each item in a sequence, such as a list or a range of numbers, so the number of repetitions is fixed by the sequence's length.

**Example:** for angle in range(0, 91, 10): steps through angles from 0° to 90° in 10° increments.

**Contrast with:** While Loop

#### Force

A push or pull exerted on an object by another object or a field, a vector quantity measured in newtons, which can change the object's motion or deform it.

**Example:** Gravity pulling down on a servo bracket and the screw holding the bracket up are two forces acting on the same part.

#### Forward Kinematics

The calculation of where a robot arm's hand will be, given the angle of every joint and the length of every link, by adding up each link's contribution along the chain from the base.

**Example:** For two 0.10 m links at shoulder 45° and elbow 45°, x = 0.10 cos 45° + 0.10 cos 90° ≈ 70.7 mm and z = 0.10 sin 45° + 0.10 sin 90° ≈ 170.7 mm.

**Contrast with:** Inverse Kinematics

#### Free-Body Diagram

A sketch that isolates a single object and shows every external force and moment acting on it, each with its direction, point of application, and label, used to write equations of equilibrium or motion.

**Example:** A diagram of one arm link shows its weight at its center, the reaction force at the shoulder pin, and the servo's holding torque.

**See also:** AI Diagram Errors

#### Fresh Conversation Reset

The practice of abandoning a long or stuck chat and starting a new one that holds only a short summary of verified facts, leaving behind unverified claims, repeated errors, and the earlier argument.

**Example:** After an assistant twice repeats a pin number the student already corrected, the student opens a new chat containing only the verified pin plan.

**See also:** Context Overflow, Conversation Memory

#### Friction

A force that resists sliding, or the tendency to slide, between two surfaces in contact, acting parallel to the surfaces; its maximum value is commonly modeled as a coefficient multiplied by the normal force.

**Example:** Friction between a gripper's rubber pads and a marker keeps the marker from slipping as the arm moves.

#### Function

A named, reusable block of code that accepts inputs called parameters, performs a task, and can return a result to the code that called it.

**Example:** def torque(m, d): return m * 9.81 * d computes a gravity torque wherever it is called.

#### Givens and Unknowns

The two lists that frame a calculation: the givens are the known quantities with their values and units, and the unknowns are the quantities to be found. Writing both shows what information is available and what is missing.

**Example:** For a shoulder torque problem the givens might be a link length of 0.10 m and a mass of 0.025 kg; the unknown is the holding torque in N·m.

#### Givens in a Prompt

The known quantities, each with a value and unit, that a request supplies so the assistant works from the user's actual data instead of inventing or assuming numbers of its own.

**Example:** Listing "link length 0.10 m, link mass 25 g, g = 9.81 m/s²" before asking for a torque.

#### GPIO Pin

A general-purpose input/output pin on a microcontroller that software can configure either to read whether an applied voltage is high or low, or to drive its own voltage high or low; on Pico boards these pins work with 3.3 V logic levels.

#### Hallucination

A fluent, plausible output from a language model that is not supported by its input or by fact, such as an invented value, part number, quotation, or citation. It arises because the model generates likely text rather than retrieving verified information.

**Example:** An assistant quoting a "typical stall torque" for a servo model that does not exist is hallucinating.

**See also:** Invented Reference, Confident Wrong Answer

#### Hand Calculation Spot Check

A verification that redoes one or a few key steps of an AI or computer calculation by hand or with a calculator, to confirm the arithmetic in those steps without repeating the entire solution.

**Example:** Recomputing 0.025 × 9.81 × 0.05 on a calculator to confirm an assistant's intermediate torque value of 0.0123 N·m.

**See also:** Arithmetic Errors in AI

#### Hardware Fault Isolation

A method of narrowing a malfunction to the hardware, the software, or a wrong assumption by running tests whose results were predicted, typically splitting the chain from command to motion in half and keeping the half that still fails.

**Example:** Running a known-good servo test script separates a wiring problem from a bug in the new arm program.

**See also:** Minimal Failing Example

#### Hidden Assumption

A simplification that an answer depends on but never states, such as a massless link or an ideal power supply, which can make the answer wrong for the real situation without leaving any visible error in the work.

**Example:** An assistant's arm torque that silently ignores the mass of the elbow servo rests on a hidden assumption.

**See also:** Engineering Assumption

#### Hint Ladder

An ordered set of hints that progresses from the faintest nudge to a nearly complete solution, used one rung at a time with a new attempt after each, so the learner takes only as much help as needed.

**Example:** Rung 1 asks "What forces act on the link?"; rung 3 says "Write the moment of the link's weight about the shoulder."

#### Human in the Loop

A system design in which a person reviews and approves, or can halt, the decisions of an automated or AI system before those decisions take effect in the physical world.

**Example:** Requiring a student to confirm each AI-proposed arm motion before any servo moves.

#### I2C Bus

A two-wire serial communication bus, using a data line (SDA) and a clock line (SCL), that lets a microcontroller exchange data with several connected devices, each identified by its own address.

**Example:** An accelerometer module wired to the Pico's SDA and SCL pins appears in the list returned by i2c.scan().

#### Idea Fixation

The tendency to stay attached to the first or most familiar idea for a design, which narrows the range of alternatives considered and can hide better options.

**Example:** A team that sketches only clamp-style grippers because the first concept was a clamp is showing idea fixation.

#### Image Understanding Limits

The characteristic mistakes AI models make when interpreting images, including misreading small text, miscounting components, confusing wire colors or pin positions, and inventing details that are hidden, blurry, or out of frame.

**Example:** An assistant may place a resistor in the wrong breadboard row because it cannot reliably trace the rows in a photo.

#### Independent Method Check

A verification that reaches the same quantity by a genuinely different route, such as another equation, a physical measurement, or a simulation, so that agreement cannot simply be the same mistake made twice.

**Example:** Checking a calculated 1.42 s pendulum period by timing ten swings with a stopwatch.

#### Intellectual Property

Creations of the mind that the law protects, such as inventions (patents), written and creative works (copyright), brand names and logos (trademarks), and valuable business know-how (trade secrets).

#### Invented Library Function

A function, method, or module name that an AI assistant writes confidently in code but that does not exist in the library it names; it is the code form of an invented reference.

**Example:** An assistant calls servo.move_smooth() from a MicroPython module that has no such function, and the program fails with an AttributeError.

**See also:** Invented Reference

#### Invented Reference

A citation, standard, datasheet page, book, or web link that an AI assistant supplies in correct-looking form but that does not exist or does not contain what is claimed. It is a form of hallucination aimed at sources.

**Example:** A reply citing "Machinery's Handbook, Table 4.7" for a friction value that appears in no such table gives an invented reference.

**See also:** Reference Verification, Invented Library Function

#### Inverse Kinematics

The calculation of the joint angles needed to place a robot arm's hand at a desired position, which for a two-joint arm may have two solutions, one, or none.

**Example:** Finding the shoulder and elbow angles that put the hand at x = 86.6 mm, z = 150 mm, and choosing between the two valid answers.

**Contrast with:** Forward Kinematics

#### Iterative Refinement

The process of improving a request or a result through repeated rounds of asking, inspecting the reply, and revising the request to correct what was wrong or supply what was missing.

#### Joint Angle and Limits

The rotation of a joint measured from its zero position, together with the smallest and largest rotations allowed, which are set by mechanical stops, cables, or software.

**Example:** The two-joint prototype restricts the shoulder to 10° to 80° and the elbow to 0° to 90°.

**See also:** AI Command Validation

#### Joint Calibration

The process of finding the mapping between a servo command and the true joint angle, including its zero, direction, and scale, by comparing commands with a reference measurement and fitting a line.

**Example:** Commanding 0°, 45°, and 90°, measuring each actual angle with a protractor, and fitting the line that corrects future commands.

**See also:** Calibration

#### Joint Torque

The turning effect, in N·m, that an arm's actuator must supply at a given rotation axis to hold or move the arm, set by each supported weight and its horizontal distance from that axis.

**Example:** The lab limits the prototype's shoulder to 0.075 N·m, half of its servo's 0.15 N·m stall torque.

**See also:** Moment of a Force, Factor of Safety

#### Lab Report

A structured document describing an experiment's purpose, method, data, analysis, results, and conclusions, written so that a reader can judge the work and repeat it.

**Contrast with:** Verification Report

#### Large Language Model

A very large neural network trained on enormous amounts of text to predict the next token in a sequence, which lets it generate fluent prose, answer questions, and write code. It produces likely-sounding text, not verified facts.

**Example:** Each reply from an AI chat assistant is produced by a large language model running behind the chat window.

**See also:** Next-Token Prediction, AI Chat Assistant

#### Leading Question Bias

The tendency of an AI assistant to go along with the conclusion built into a question's wording, so a question that states the hoped-for answer tends to receive a justification of it, whether or not it is true.

**Example:** "This 100 Ω resistor is fine for my LED, right?" invites agreement; "What resistor does this LED need on a 3.3 V pin?" does not.

#### Learning with AI

The use of AI assistants to build one's own understanding and skill, through questioning, hints, explanation, and practice, as opposed to using them to produce finished answers that one does not understand.

**See also:** Cognitive Offloading, Productive Struggle

#### LED Current Limiting Resistor

A resistor placed in series with a light-emitting diode to hold its current below the rated value, sized with R = (supply voltage − LED forward voltage) / desired current.

**Example:** For a red LED with about 2.0 V forward voltage on a 3.3 V pin at 6 mA, (3.3 − 2.0) / 0.006 ≈ 220 Ω.

#### Limiting Case Check

A verification that pushes an input toward an extreme value, such as zero, a very large number, or 90°, and confirms that the formula behaves there the way physical reasoning says it must.

**Example:** As the arm is raised toward vertical, the gravity torque about the shoulder should shrink toward zero; a formula that grows instead is wrong.

**Contrast with:** Special Value Check

#### Line-by-Line Explanation

A request that an AI assistant describe what each line of a piece of code does, which helps the reader understand generated code and spot lines whose behavior does not match the intended purpose.

#### Linear Fit

A straight line, y = mx + b, chosen to match a set of data points as closely as possible, usually by minimizing the sum of squared vertical distances, whose slope and intercept summarize a linear relationship.

**Example:** Fitting sensor output against reference temperature gives the slope and offset of the sensor's transducer equation.

#### Links and Joints

The two kinds of parts that make up a robot arm: links are the rigid structural members, and joints are the connections between them that allow relative motion, usually rotation about an axis.

**Example:** The two-joint arm prototype has two printed links, with a shoulder joint at the base and an elbow joint between the links.

#### List

An ordered, changeable collection of values in Python, written in square brackets, whose items are accessed by their position, or index, counting from zero.

**Example:** readings = [2.31, 2.29, 2.33] stores three voltage readings, and readings[0] is 2.31.

#### Load Cell

A force sensor, typically a metal beam with strain gauges bonded to it, whose very small electrical output changes in proportion to the applied load and is read through an amplifier.

#### Logic Error

A mistake that lets a program run to completion without any error message but makes it produce wrong results, because the code does something other than what its author intended.

**Example:** Passing degrees to math.cos(), which expects radians, gives wrong torques with no warning at all.

#### Machine Learning

An approach to building AI in which a program improves at a task by adjusting internal numerical parameters to fit patterns in example data, instead of following rules written by hand.

**See also:** Training Data, Neural Network

#### Machine Module

The MicroPython module that gives programs direct access to a board's hardware, providing classes such as Pin, ADC, PWM, I2C, and Timer.

#### Magnitude Check

A verification that compares the size of a result with an estimate or a known typical value, catching errors of a factor of ten or more such as misplaced decimal points or wrong unit prefixes.

**Example:** A claimed hobby-servo current of 50 A fails the magnitude check, since such servos draw at most a few amperes.

#### Main Program File

The file named main.py stored in a MicroPython board's flash memory, which the board runs automatically after power-up or reset, letting a program operate without a computer attached.

#### Manufacturing Process

A method of shaping raw material into a finished part, such as machining, casting, molding, sheet-metal forming, or additive printing, each with its own costs, tolerances, and geometric limits.

#### Mass and Weight

Two distinct quantities often confused: mass is the amount of matter in an object, measured in kilograms and the same everywhere, while weight is the gravitational force on that mass, W = mg, measured in newtons.

**Example:** A 25 g arm link has a weight of 0.025 kg × 9.81 m/s² ≈ 0.245 N on Earth, but its mass would be unchanged on the Moon.

#### Material Property

A measurable characteristic of a material, such as density, stiffness, strength, or thermal conductivity, that determines how the material behaves under load, heat, or other conditions.

**Example:** PLA plastic has a density of about 1.24 g/cm³, roughly half that of aluminum.

#### Materials Selection

The process of choosing a material for a part by comparing the properties, costs, and manufacturability of candidate materials against the part's requirements.

**Example:** Choosing PETG over PLA for a bracket that sits near a warm motor, after confirming its heat tolerance on a data sheet.

#### Mathematical Model

A set of equations representing how a physical system behaves, built on stated assumptions and used to predict outcomes before, or instead of, measuring them.

**Example:** T = 2π√(L/g) is a mathematical model that predicts a pendulum's period from its length.

**See also:** Model Assumptions, Model Validity Range

#### Mean

The arithmetic average of a set of values, found by adding all of the values together and dividing the total by how many values there are, used as the best single estimate of a repeated measurement.

**Example:** The mean of 2.31, 2.29, and 2.33 V is 6.93 / 3 = 2.31 V.

#### Measurable Requirement

A requirement written with a quantity, unit, target value, and test condition, so that a test can show clearly whether a design passes or fails it.

**Example:** "The arm shall hold a 20 g marker at 0.20 m reach for 60 s with less than 2 mm of sag."

**See also:** Requirement, Design Verification Test

#### Measurement

The process of determining the value of a physical quantity by comparing it with a standard using an instrument, with the result reported as a number, a unit, and an uncertainty.

#### Measurement Resolution

The smallest change in a quantity that an instrument can detect or display, set by its scale markings, digits, or number of converter steps; finer resolution does not by itself guarantee correct readings.

**Example:** A millimeter ruler has 1 mm resolution, and the Pico's 12-bit converter resolves about 0.8 mV across its 3.3 V range.

#### Measurement Uncertainty

A stated range around a measured value within which the true value is expected to lie, written as value ± uncertainty with units, combining the effects of resolution, random scatter, and known systematic limits.

**Example:** Reporting a pendulum period as 1.42 ± 0.03 s rather than simply 1.42 s.

#### Mechanical Engineering

The branch of engineering concerned with forces, motion, energy, heat, materials, and machines, covering the design, analysis, manufacture, and testing of mechanical systems ranging from small mechanisms to engines, vehicles, and robots.

#### Microcontroller

A small, low-cost computer on a single chip that combines a processor, memory, and input/output pins, designed to control a device by reading sensors and driving actuators.

**See also:** Raspberry Pi Pico

#### MicroPython

A compact implementation of the Python 3 language designed to run directly on microcontrollers, with a smaller standard library than desktop Python plus hardware-control modules for pins, timers, and communication buses.

#### MicroPython Firmware

The program file, in UF2 format for Pico boards, that installs the MicroPython interpreter into a board's flash memory; each board model needs the firmware file built for it.

**Example:** Holding the BOOTSEL button while plugging in the Pico, then copying the matching UF2 file onto the drive that appears.

#### Millisecond Timing

The measurement of elapsed time with a background counter, read in MicroPython with time.ticks_ms() and compared using time.ticks_diff(), so a program can track time without pausing its other work.

**Example:** Checking whether 1000 ms have passed since the last sample lets the Pico log once a second while still watching a button.

**Contrast with:** Time Delay

#### Minimal Failing Example

The smallest piece of code that still reproduces a bug, produced by removing everything unrelated to the failure, which makes the cause easier to find and easier to share with a helper or assistant.

**Example:** Cutting a 200-line arm program down to six lines that still make the servo jitter.

#### Misconception Diagnosis

The process of identifying the specific mistaken belief behind a wrong answer, often by asking an assistant to analyze one's written reasoning, so that the belief itself is corrected rather than only the answer.

**Example:** Asking why a circuit answer is wrong may reveal the underlying belief that an LED "uses up" current, so less flows out than in.

#### Misleading Plot

A graph whose design creates a false impression of the data, for example through a truncated axis, missing units, inconsistent scales, or hidden uncertainty.

**Example:** A vertical axis that starts at 99 instead of 0 makes a 1% change look like a tenfold jump.

#### Missing Constraint

A limit that applies to the real problem but is absent from a request or a reply, so the answer can be correct on paper yet unusable, unsafe, or impossible to build.

**Example:** A wiring plan that feeds a 5 V sensor signal straight into a Pico GPIO pin ignores the 3.3 V limit, a missing constraint.

**See also:** Constraints in a Prompt

#### Model Assumptions

The simplifications on which a set of predictive equations is built, such as small angles, no friction, or rigid links, which determine the conditions under which its predictions can be trusted.

**Example:** The simple pendulum formula assumes small swings and a point mass on a string with no mass.

**See also:** Engineering Assumption

#### Model Validity Range

The set of conditions over which a model's error stays within a chosen tolerance, found by comparing the model with a better reference across its inputs and always stated together with that tolerance.

**Example:** The small-angle pendulum formula stays within 1% of the true period for swings up to about 20°.

#### Model Version

The specific release of the AI model running behind an assistant, identified by a name or date. Different releases can answer the same prompt differently, so the release is recorded alongside any result that depends on it.

#### Model vs Measurement Gap

The measured value minus the model's prediction at the same input, reported with units and compared with the measurement uncertainty to judge whether the model is adequate for the purpose.

**Example:** A predicted hand height of 170.7 mm and a measured 173 mm give a gap of +2.3 mm.

**See also:** Error Source Analysis

#### Module Import

A statement that loads code from a separate file or library, such as import math or from machine import Pin, so its functions and classes become available in the current program.

#### Moment of a Force

The turning effect of a force about a point or axis, equal to the force's magnitude times the perpendicular distance from the axis to the force's line of action, measured in N·m and also called torque.

**Example:** A 0.245 N weight acting 0.05 m horizontally from the shoulder axis produces a moment of about 0.012 N·m.

**See also:** Joint Torque

#### Motor Driver

A circuit that switches the larger current a motor needs under the control of a low-power microcontroller signal, usually allowing speed control by PWM and reversal of the direction of rotation.

**Example:** The Pico sends PWM and direction signals to a driver board, which powers the DC motor from its own separate supply.

#### Moving Average Filter

A smoothing method that replaces each reading with the mean of the most recent N readings, reducing random fluctuation at the cost of a slower response to genuine changes.

**Example:** Averaging the last ten ultrasonic readings steadies a jumpy distance display.

#### Multimodal Input

Input to an AI model that combines more than one kind of data, such as text with photos, diagrams, screenshots, audio, or documents, which the model converts into a common internal representation before replying.

**Example:** Uploading a photo of a breadboard with the question "Is this wired correctly?" uses multimodal input.

#### Need Statement

A short statement of the problem a design must address, naming who has the problem and what they need, without prescribing any particular solution.

**Example:** "Lab students need a way to hold a marker steady while the arm draws, without blocking the camera's view."

#### Neural Network

A computational model made of many simple connected units arranged in layers, in which every connection has an adjustable weight; training tunes those weights until the network maps its inputs to useful outputs.

#### Newtons Law of Cooling

A model stating that an object's rate of temperature change is proportional to the difference between its temperature and that of its surroundings, producing an exponential approach to the surrounding temperature.

**Example:** A logged cup of hot water cools quickly at first and then more and more slowly as it nears room temperature.

#### Newtons Second Law

The physical law stating that the net force on an object equals its mass times its acceleration, F = ma, where the net force and the acceleration are vectors pointing in the same direction.

**Example:** A 0.50 kg cart pushed with a net force of 1.0 N accelerates at 2.0 m/s².

#### Next-Token Prediction

The core operation of a large language model: given the text so far, assign a probability to every possible next token, select one, append it, and repeat until the reply is complete. It explains why fluent text can still be false.

**See also:** Probabilistic Output

#### Ohms Law

The relationship V = IR, stating that the voltage across a resistor equals the current through it multiplied by its resistance, which allows any one of the three quantities to be found from the other two.

**Example:** 1.3 V across a 220 Ω resistor drives a current of about 5.9 mA.

**See also:** Voltage, Electric Current, Resistance

#### Onboard LED

The small light-emitting diode built onto a board and controllable from software without any external wiring, commonly used as the first test that code, firmware, and board are working together.

#### Onboard Temperature Sensor

A temperature-sensing element built into the Pico's processor chip and read through an internal analog channel; it reports the chip's own temperature, which can run higher than the surrounding air.

**Example:** ADC(4) reads this sensor on the original Pico, and the transducer equation converts the reading to degrees Celsius.

#### Order of Magnitude

The power of ten closest to a quantity's size, used to compare values roughly and to judge whether a result is plausible before its details are checked.

**Example:** A hobby servo's torque is on the order of 0.1 N·m, so an AI answer of 100 N·m is about three orders of magnitude too large.

**See also:** Magnitude Check, Fermi Estimate

#### Outdated Pico Advice

Guidance about a Pico that was correct for an older board, older firmware, or a different device but is wrong or risky for the board actually in use, a frequent failure of assistants trained mostly on older code.

**Example:** An assistant recommending Pin(25) for the onboard LED of a Pico 2 W gives outdated Pico advice.

**See also:** Board Differences, Training Cutoff Date

#### Outlier

A data point that lies far from the pattern of the other points, which may come from a measurement mistake or from a real effect and must be investigated rather than silently deleted.

**Example:** One ultrasonic reading of 2.1 m among readings near 0.25 m, caused by the echo missing the target.

#### Output Format Request

The part of a request that specifies how the reply should be organized, such as numbered steps, a table, code only, or a final value with units on its own line, chosen to make the reply easier to check.

#### Parametric Model

A CAD model whose geometry is controlled by named dimensions and relationships, so that changing one parameter, such as a link length, automatically updates every feature that depends on it.

**Example:** Changing the link_length parameter from 100 mm to 110 mm moves the hole at the far end and lengthens the link in one step.

#### Pendulum Period

The time a pendulum takes to complete one full back-and-forth swing; for a simple pendulum with small swings it is approximately T = 2π√(L/g), independent of the bob's mass.

**Example:** A 1.0 m pendulum has a period of about 2.0 s, and a 0.25 m pendulum about 1.0 s.

#### Physical Quantity

A measurable property of an object, material, or process that is expressed as a number multiplied by a unit, such as a length, mass, time interval, force, voltage, or temperature.

**Example:** "0.10 m" is a physical quantity describing a link's length; the bare number "0.10" is not, because without a unit it could mean meters, feet, or anything else.

#### Pico Voltage Limits

The voltage ranges that a Pico's pins and power inputs accept without damage or wrong readings; most importantly, GPIO and ADC pins must stay between 0 V and 3.3 V.

**Example:** Connecting a 5 V sensor output directly to a GPIO pin exceeds the limit and can damage the board.

#### Pinout Diagram

A labeled map of a board's pins showing each pin's physical position, number, name, and available functions, such as GPIO, ground, power, analog input, PWM, or I2C.

**Example:** The Pico pinout shows that physical pin 1 is GP0 and physical pin 3 is a ground connection.

#### Potentiometer

A three-terminal variable resistor whose sliding contact divides an applied voltage in proportion to the position of its knob or shaft, used as a position sensor or adjustable input.

**Example:** A knob wired between 3.3 V and ground and read on GP26 gives readings from near 0 to near 65535 as it turns.

#### Power

The rate at which work is done or energy is transferred, P = W/t, measured in watts (joules per second); in an electric circuit it also equals voltage multiplied by current, P = VI.

**Example:** A servo drawing 0.5 A from a 5 V supply consumes 2.5 W of electrical power.

#### Precision

The closeness of repeated measurements of the same quantity to one another, describing how tightly readings cluster regardless of whether the cluster sits near the true value.

**Example:** Readings of 102.1, 102.0, and 102.1 g agree closely and are therefore precise, even though the true mass is 100 g.

**Contrast with:** Accuracy

#### Predict-Ask-Check Loop

The first three steps of the course's predict, ask, check, measure, explain cycle: write down an expected answer, consult the assistant, then compare the reply with the expectation and test the parts that need testing.

**Example:** Predicting about 0.07 N·m, receiving 0.74 N·m, and tracing the tenfold difference to a misplaced decimal point.

**See also:** Prediction Before Asking, Predict-Measure-Explain Loop

#### Predict-Measure-Explain Loop

The final steps of the course's predict, ask, check, measure, explain cycle: state a value in advance, measure the real system, and account for the difference, ending with a fresh prediction for a new case.

**Example:** Predicting the hand position at 45° and 45°, measuring it from a photo, explaining the gap, and then predicting a new pose.

**See also:** Predict-Ask-Check Loop

#### Prediction Before Asking

A written estimate of an answer, with a value and a tolerance, made before consulting an AI assistant, so that the reply has an independent expectation to be compared against.

**Example:** Writing "between 0.05 and 0.10 N·m" in the notebook before asking an assistant for the shoulder holding torque.

#### Primary Source

An original document produced by the people or organization responsible for the information, such as a manufacturer's datasheet, an official standard, or the original research paper, as distinct from summaries, retellings, or AI replies.

**Example:** The servo maker's datasheet is the primary source for its stall torque; a forum post quoting that number is not.

**See also:** Datasheet, Source Reliability

#### Print Debugging

A debugging technique that inserts temporary print() calls into a program to display variable values and show which lines actually run, so the point where behavior goes wrong can be found.

#### Print Statement

A call to Python's print() function, which displays text and values in the output console, used both to report results and to inspect what a program is doing while it runs.

#### Probabilistic Output

The property of a language model whose replies are sampled from probabilities rather than computed by fixed rules, so the same prompt can yield different wording, different reasoning, and even different numbers on different runs.

**Example:** Asking the same torque question three times and receiving 0.074, 0.074, and 0.081 N·m demonstrates probabilistic output.

**See also:** Next-Token Prediction, Prompt Comparison

#### Problem Decomposition

The process of breaking a large or vague problem into smaller subproblems, each of which can be solved and checked on its own, then combining their results into an answer for the whole.

#### Productive Struggle

The effortful period of working on a problem that is challenging but within reach, during which mistakes, false starts, and partial progress build understanding that lasts longer than an answer handed over.

#### Professional Responsibility

The obligation of an engineer to stand behind the work they submit or approve, including its accuracy and its effects on other people, regardless of which tools, colleagues, or AI systems helped produce it. In this course it means the student, not the assistant, answers for every submitted number.

**See also:** Accountability for AI Output, Engineering Code of Ethics

#### Prompt

The input, in text and optionally attached files or images, that a person gives an AI assistant to request a response. Its content, wording, and completeness strongly shape the quality of the reply.

#### Prompt Comparison

A test that changes a single element of a request and runs each version several times in fresh conversations, to learn whether that element changes the accuracy or consistency of the replies.

**Example:** Running a torque question five times with stated units and five times without, then counting the correct answers in each group.

#### Prompt Goal Statement

The part of a request to an assistant that states plainly what result is wanted and what it will be used for, so the reply can be aimed at that purpose instead of a guessed one.

**Example:** "I need the minimum servo torque to hold this arm horizontal so I can choose between two servos."

#### Prompt Template

A reusable request with a fixed structure and labeled blanks for items such as goal, givens, units, assumptions, constraints, device, and output format, so only the values change and an empty field stands out before sending.

**Example:** A lab template whose "Board:" line is still blank reminds the student to name the Pico model before asking.

#### Prototype

An early working version of a design, built quickly and cheaply to test ideas, check that the design functions, and uncover problems before money and time are committed to final production.

#### Public Safety

The protection of people from harm caused by engineered products, structures, and systems, which engineering codes of ethics rank above an engineer's duties to employers, clients, schedules, and personal convenience.

#### Pull-Up Resistor Setting

A pin configuration that connects an input internally to the supply voltage through a resistor, so the pin reads high when nothing drives it and low when a closed button connects it to ground.

**Example:** With Pin.PULL_UP, GP14 reads 1 until its button is pressed, then 0.

#### Pulse Width Modulation

A technique that switches a digital output on and off rapidly at a fixed frequency and varies the fraction of each cycle spent on, called the duty cycle, to control average power or to encode a position command.

**Example:** A hobby servo reads a 50 Hz signal whose pulse width, roughly 1 to 2 ms, sets its angle.

#### Python Language

A widely used, general-purpose programming language known for readable syntax, used in this course on laptops for calculation and data analysis and, in its MicroPython form, on the Pico microcontroller.

#### Random Error

Measurement error that varies unpredictably from one reading to the next, scattering values above and below their average; it can be reduced by taking and averaging many readings.

**Example:** Ten ultrasonic distance readings of a fixed wall that scatter between 248 and 253 mm show random error.

**Contrast with:** Systematic Error

#### Raspberry Pi Pico

A low-cost microcontroller board built around the RP2040 chip, with 3.3 V GPIO pins, analog inputs, and a USB connection, programmable in MicroPython; it is the original board in the course's teaching lab.

**See also:** Raspberry Pi Pico 2 W, Board Differences

#### Raspberry Pi Pico 2 W

A newer Raspberry Pi microcontroller board built around the RP2350 chip, with more memory than the original Pico plus built-in Wi-Fi and Bluetooth; it requires its own MicroPython firmware file.

**Example:** The optional wireless lab extensions run only on the Pico 2 W.

**See also:** Board Differences

#### Reasoning Model

A language model built or configured to produce intermediate reasoning steps before giving its final answer, which often improves results on multi-step math and logic problems but does not guarantee that they are correct.

#### Reference Standard

An object or instrument whose value is known more accurately than that of the device being checked, used as the trusted comparison during calibration.

**Example:** A certified 100 g mass serves as a reference standard for checking a kitchen scale.

**See also:** Calibration

#### Reference Verification

The process of confirming that a cited source exists, is the document claimed, and actually contains the stated information, by locating the source and reading the relevant passage.

**See also:** Invented Reference

#### REPL

Short for Read-Eval-Print Loop, an interactive prompt that reads one line of code, runs it immediately, and prints the result, reached on the Pico through Thonny's shell for quick experiments.

**Example:** Typing led.toggle() at the >>> prompt and watching the LED change state at once.

#### Requirement

A statement of a function or level of performance that a design must achieve in order to succeed, written so that whether the finished design achieves it can be determined.

**Example:** "The arm shall hold a 20 g marker at full reach" is a requirement for the capstone arm.

**Contrast with:** Constraint

#### Resistance

The opposition a component offers to the flow of electric current, measured in ohms and equal to the voltage across the component divided by the current through it.

#### Retrieval Practice

A learning strategy of recalling information or solving problems from memory, without looking at notes or sources, which strengthens long-term memory more effectively than rereading the same material.

#### Robot Arm

A programmable mechanical manipulator made of rigid links connected by motorized joints, which positions a tool or gripper, called the end effector, in space.

**See also:** Links and Joints

#### Robot Repeatability

How closely a robot arm returns to the same position when commanded to the same pose again and again; it is precision applied to the landing point, as distinct from accuracy relative to the target.

**Example:** Ten moves to the same pose that land within ±1 mm of each other show good repeatability, even if all are 3 mm from the target.

**See also:** Precision, Accuracy

#### Role Prompting

A prompting technique that asks the assistant to answer from the viewpoint of a particular kind of expert or helper, such as a lab instructor or design reviewer, to shape its focus and tone. It changes style, not the reliability of facts.

**Example:** "Act as a design reviewer and list the risks in this wiring plan."

#### Runtime Error

An error that occurs while a grammatically valid program is running, when an operation cannot be carried out, such as dividing by zero or using an undefined name, and that stops the program with an error message.

**Example:** Using a variable that was never assigned produces a NameError partway through the run.

#### Safety-Critical Decision

A decision in which an error could cause injury, serious equipment damage, or loss of life, and which therefore calls for the most thorough verification and for approval by a responsible person.

**Example:** Choosing which power adapter to connect to a lab robot arm is safety-critical, since the wrong voltage can destroy its servos.

**See also:** Stakes-Based Verification, Human in the Loop

#### Sampling Rate

The number of measurements a data acquisition system takes per second, expressed in hertz, which must be high enough to capture how quickly the measured quantity changes.

**Example:** Logging room temperature at 1 Hz is plenty, but capturing an arm's vibration after a fast move needs hundreds of samples per second.

#### Scalar and Vector

The two kinds of physical quantity distinguished by whether direction matters: a scalar has magnitude only, such as mass, temperature, or speed, while a vector has both magnitude and direction, such as force, velocity, or displacement.

**Example:** A link's 25 g mass is a scalar; its 0.245 N weight pointing straight down is a vector.

#### Scientific Notation

A way of writing a number as a coefficient between 1 and 10 multiplied by a power of ten, which makes very large or very small values compact and their sizes easy to compare.

#### Self-Consistency Check

A verification that reads a reply against itself, confirming that each quantity keeps the same value throughout, that the steps agree with the summary, and that the conclusion follows from the numbers cited. It needs no outside knowledge.

**Example:** A reply stating "0.11 N·m, safely below the 0.09 N·m limit" contradicts itself, because 0.11 is larger than 0.09.

#### Sensor

A device that responds to a physical quantity, such as temperature, distance, force, or acceleration, and produces a signal, usually electrical, that a circuit or microcontroller can measure.

**Contrast with:** Actuator

#### Servo Motor

A motor combined with a gearbox, a position sensor, and a control circuit that turns its output shaft to a commanded angle and holds it there; on hobby servos the angle is set by the width of a PWM pulse.

#### Servo Power Supply

A separate power source that feeds the servos, rated for their voltage range and for the current they draw under load, sharing ground with the Pico but never drawing from a Pico pin or the USB port.

**Example:** The book's leader arm needs its 5 V supply, while the Hiwonder arm needs its 12 V adapter; the two must never be swapped.

#### Short Circuit

An unintended low-resistance path between two points at different voltages, often a supply and ground, which lets a large current flow and can overheat wires, damage parts, or make a battery dangerously hot.

#### SI Base Units

The seven units of the International System of Units from which every other SI unit is built: the meter (length), kilogram (mass), second (time), ampere (electric current), kelvin (temperature), mole (amount of substance), and candela (luminous intensity).

**Example:** The kilogram, meter, and second together define the newton, the unit of every force calculated in this course.

**Contrast with:** Derived Units

#### Sign and Direction Check

A verification that a result has the correct sign or points the correct way under the chosen coordinate convention, such as a support force acting upward or a torque turning in the expected sense.

**Example:** A computed shoulder torque that would push the arm downward, when the servo must hold it up against gravity, fails the check.

#### Signal Noise

Unwanted random variation added to a measured signal by electrical interference, sensor limitations, or the environment, which makes readings fluctuate even when the measured quantity is steady.

**Example:** A potentiometer reading that flickers between 32,700 and 32,900 while the knob sits still shows signal noise.

#### Significant Figures

The digits in a reported number that carry meaningful information about its precision, counted from the first nonzero digit. A calculated result should carry no more significant figures than its least precise input justifies.

**Example:** With a link length measured as 98 mm (two significant figures), a calculated torque of 0.0721536 N·m should be reported as 0.072 N·m.

#### Simulation

A computer program that runs a mathematical model forward in time or across inputs to predict how a system will behave under chosen conditions, without building or testing the physical system.

#### Smooth Motion Profile

A rule for how a joint's angle changes over time during a move, chosen so that its speed starts and ends at zero, avoiding the jerk and shaking of a sudden jump.

**Example:** Easing the shoulder from 30° to 60° over 1 s, slowly at first and last, instead of commanding 60° at once.

#### Socratic Tutoring Prompt

A request instructing an AI assistant to guide learning by asking questions and withholding direct answers, so the learner does the reasoning and reaches the solution through their own steps.

**Example:** "Don't give me the answer. Ask me one question at a time until I can find the shoulder torque myself."

#### Source Reliability

The degree to which a source can be trusted for a particular fact, judged by who produced it, their expertise, whether it was reviewed and is current, and whether it can be traced to original data.

#### Special Value Check

A verification that substitutes a convenient input whose exact answer is already known, such as 0°, 60°, or two equal quantities, and confirms that the formula returns it. Unlike an extreme-value test, the input may lie in the middle of the range.

**Example:** At 60°, cos θ = 0.5, so the horizontal reach of a 0.10 m link should come out to exactly 0.05 m.

**Contrast with:** Limiting Case Check

#### Stakes-Based Verification

The practice of matching the amount of checking to the cost of being wrong, rating a decision by the severity, reversibility, and exposure of a possible error and checking more thoroughly as those increase.

**Example:** A practice-problem conversion needs a quick unit check, while a plan for powering the lab arm's servos needs every check on the list.

#### Standard Deviation

A measure of how widely a set of values is spread around their mean, roughly the typical distance of a value from that average, expressed in the same units as the data.

**Example:** Ten distance readings with a standard deviation of 2 mm typically fall within a few millimeters of their average.

**See also:** Mean, Random Error

#### Static Equilibrium

The condition of an object at rest, or moving at constant velocity, in which the vector sum of all forces acting on it and the sum of all moments about any point are both zero.

#### Step-by-Step Request

An instruction asking the assistant to show each stage of its reasoning or calculation with intermediate values, which exposes its work so the reader can locate exactly where it went wrong.

**Example:** "Show each intermediate value with its units before giving the final answer."

#### Stress and Strain

Two related measures of how a material is loaded: stress is internal force per unit area, measured in pascals, and strain is the resulting fractional change in length, a ratio with no unit.

**Example:** Pulling a printed link with 100 N across a 20 mm² cross-section creates a stress of 5 MPa.

#### Structured Problem Solving

A repeatable sequence for working engineering problems: state the problem, list givens and unknowns, sketch, state assumptions, choose governing equations, solve, and check the answer's units and size against expectations.

**Example:** Working every torque problem in the same order makes it easy to see which step an AI reply skipped.

#### Study Plan with AI

A schedule for learning course material that specifies when and how AI assistants will be used for each topic and reserves time for work done without them, such as first attempts and unaided practice.

#### Switch Debouncing

The technique of ignoring the rapid, unwanted on-off transitions that occur for a few milliseconds when a mechanical switch opens or closes, so that one press is counted once.

**Example:** Ignoring further changes for 20 ms after a button press is first detected stops one press from counting as three.

#### Syntax Error

An error in which code breaks the grammar rules of the programming language, such as a missing colon or an unmatched parenthesis, so the interpreter refuses to start running the program at all.

**Example:** Writing if x > 5 without the trailing colon produces a SyntaxError before any line runs.

**See also:** Runtime Error, Logic Error

#### Systematic Error

Measurement error that shifts every reading by the same amount or in the same direction, such as a scale that was never zeroed; averaging does not reduce it, but calibration against a reference can.

**Example:** A temperature sensor that always reads 2 °C high because of the chip's self-heating has a systematic error.

**Contrast with:** Random Error

#### Team AI Agreement

A short written agreement, made at the start of a team project, that sets how the team will use AI assistants, covering permitted uses, checking, logging, and disclosure.

#### Team Collaboration

Working with others toward a shared engineering goal by dividing tasks, giving each task an owner and a separate checker, and communicating progress and problems openly.

#### Technical Presentation

A spoken talk, usually supported by slides, that communicates technical work, its evidence, and its conclusions to an audience within a fixed time.

#### Technical Writing

Clear, precise, and concise writing that communicates technical information, such as procedures, results, and specifications, to a defined audience for a defined purpose.

#### Temperature and Heat

Two distinct concepts: temperature measures how hot or cold an object is, in kelvin or degrees Celsius, while heat is energy transferred from one object to another because of a temperature difference, measured in joules.

#### Test Case

A specific input paired with the output it should produce, chosen before the code is run, used to check whether a program or function behaves correctly.

**Example:** torque(0.025, 0.05) should return about 0.0123 N·m; any other value reveals a bug.

#### Thonny Editor

A beginner-friendly Python code editor that can also connect to a Raspberry Pi Pico, run MicroPython code on it, open its interactive prompt, and copy files to and from the board's flash memory.

**Example:** With the Pico connected and selected as the interpreter, clicking Run in Thonny runs the current script on the board.

#### Time Delay

A pause in a program's execution for a set duration, such as time.sleep(0.5) or time.sleep_ms(500) in MicroPython, during which the program does nothing else.

#### Token

The unit of text a language model reads and writes, usually a whole word, part of a word, a fragment of a number, or a punctuation mark. Model limits and usage costs are counted in these units.

**Example:** A number such as 0.0736 may be split into several pieces, which is one reason assistants sometimes garble digits.

#### Trade Study

A structured comparison of alternative design options against the same set of criteria, showing what each option gains and gives up, to support and document a design decision.

**See also:** Decision Matrix

#### Training Cutoff Date

The date after which no new information entered a model's training data, so the model has no built-in knowledge of later products, firmware releases, standards, prices, or events.

**Example:** A model whose cutoff predates a new MicroPython release cannot describe that release's changes unless it is given a source.

**See also:** Outdated Pico Advice

#### Training Data

The collection of examples, such as text, code, or images, used to set a machine learning model's parameters. The model's knowledge, gaps, and biases reflect what this collection did and did not contain.

**Example:** Because most Pico code online was written for the original board, an assistant trained on it may give advice that is wrong for the Pico 2 W.

**See also:** Training Cutoff Date, AI Bias

#### Transducer Equation

The formula that converts a sensor's electrical output into the physical quantity it measures, most often a straight line of the form quantity = slope × signal + offset.

**Example:** For the Pico's onboard temperature sensor, T = 27 − (V − 0.706) / 0.001721, in degrees Celsius.

#### Two-Joint Arm Prototype

The course's bench-top robot arm, made of two printed 0.10 m links driven by two hobby servos and controlled by a Pico, used to compare calculated and measured hand positions.

**See also:** Forward Kinematics, Joint Angle and Limits

#### Ultrasonic Distance Sensor

A sensor that measures distance by sending a short pulse of high-frequency sound and timing its echo; the distance equals the speed of sound multiplied by the round-trip time, divided by two.

**Example:** An echo time of 1.0 ms means a distance of about 343 m/s × 0.001 s / 2 ≈ 0.17 m.

#### Unaided Competence Check

A short, timed test of a skill normally practiced with an assistant, taken with no assistant, no notes, and no search, to measure whether the skill truly belongs to the learner.

**Example:** Spending fifteen minutes each week on three torque problems with no help and scoring each as correct, wrong but well estimated, or blank.

**See also:** Retrieval Practice

#### Uncertainty Propagation

The process of determining how the uncertainties of input measurements combine to produce the uncertainty of a quantity calculated from them, using rules that depend on whether inputs are added, multiplied, or otherwise combined.

**Example:** For torque = weight × distance, the relative uncertainties of the weight and the distance combine to give the relative uncertainty of the torque.

#### Unit Check

A verification that every quantity in a calculation carries the correct unit, that units combine properly through each step, and that the final answer's unit matches what the requested quantity requires.

**Example:** A torque reported in newtons rather than newton-meters fails the unit check, revealing that a distance was left out.

**See also:** Dimensional Analysis

#### Unit Conversion

The process of re-expressing a quantity in a different unit by multiplying it by a conversion factor equal to one, such as 25.4 mm per 1 in, so the number changes while the physical amount stays the same.

**Example:** Converting 2.0 in to millimeters gives 2.0 in × 25.4 mm/in = 50.8 mm.

#### Unit of Measure

A defined standard amount of a physical quantity, fixed by agreement, against which other amounts of the same kind are compared and counted, such as the meter for length or the second for time.

#### Units in a Prompt

The explicit statement of a unit for every quantity in a request and for the requested answer, which keeps the assistant from guessing a unit system or silently mixing grams with kilograms or inches with millimeters.

**Example:** Writing "25 g" rather than "25," and ending the request with "give the result in N·m."

#### US Customary Units

The system of units in everyday use in the United States, including the inch, foot, pound, and degree Fahrenheit, now defined by exact relationships to SI units, such as 1 in = 25.4 mm.

**Example:** A hardware-store bolt labeled 1/4 in in diameter measures 6.35 mm in SI units.

#### Variable

A name in a program that refers to a stored value, which the program can read, use in calculations, and replace with a new value as it runs.

#### Vector Components

The parts of a vector measured along chosen perpendicular axes, usually found with sine and cosine, which add together to reproduce the original vector and let it be handled one axis at a time.

**Example:** A 2.0 N force at 30° above horizontal has components of 2.0 cos 30° ≈ 1.73 N horizontally and 2.0 sin 30° = 1.0 N vertically.

#### Verification Checklist

A fixed, ordered list of checks applied to an AI reply or calculation, usually running from the cheapest, such as units and magnitude, to the most costly, such as an independent method or a physical measurement.

**See also:** Verification Log, Stakes-Based Verification

#### Verification Log

A dated record of what was checked in an AI reply or calculation, which checks passed or failed, and what was decided as a result, kept so the reasoning behind a used value can be reviewed later.

**Example:** "Unit check passed; magnitude check failed, 10× too large; traced to grams entered as kilograms; used corrected 0.074 N·m."

**See also:** AI Use Log

#### Verification Report

A project-level document that lists each requirement with its test, a pass rule fixed before testing, the evidence collected, and an honest verdict of Pass, Fail, or Not tested.

**Example:** A capstone report showing that the arm passed its reach and sag tests but was not tested for continuous operation.

#### Version Saving

The practice of keeping a separate, named copy of a program at each stage that works, so that an earlier working version can be restored when a later change breaks something.

**Example:** Saving arm_torque_v1.py before editing and arm_torque_v2.py after the edit works.

#### Voltage

The difference in electric potential energy per unit of charge between two points, measured in volts, which acts as the push that drives current through a circuit.

**Example:** A Pico GPIO output switches between 0 V and 3.3 V relative to the board's ground.

#### Voltage Divider

Two resistors connected in series across a voltage, with the output taken from the junction between them, giving Vout = Vin × R2 / (R1 + R2); it is used to reduce a voltage to a safe level.

**Example:** A 1 kΩ and 2 kΩ divider lowers a 5 V ultrasonic echo signal to about 3.3 V for a Pico pin.

#### Web Search Tool

A feature that lets an AI assistant query the internet and use the retrieved pages in its reply, giving access to information newer than its training cutoff while also importing the errors of whatever pages it finds.

#### Weight Sensitivity Check

A test of a weighted scoring comparison that changes the criterion weights one at a time within a defensible range and records whether the top-ranked concept changes.

**Example:** Raising the cost weight from 20% to 30% leaves the same gripper on top, so the choice does not hinge on one opinion.

#### When Not to Use AI

The situations in which AI assistance is inappropriate or forbidden, including assignments with no-AI rules, first attempts at a new skill, answers that cannot be verified, hardware safety decisions, and restricted or confidential material.

**See also:** Course AI Policy, Safety-Critical Decision

#### While Loop

A loop that repeats a block of code for as long as a stated condition remains true, used when the number of repetitions is not known in advance or the code should run indefinitely.

**Example:** while True: followed by a sensor reading forms the endless main loop of a typical Pico program.

**Contrast with:** For Loop

#### Wi-Fi on Pico 2 W

The wireless networking capability of the Pico 2 W, used in MicroPython through the network module, which lets the board join a wireless network and send or receive data; the original Pico has no radio.

#### Work and Energy

Two linked quantities measured in joules: work is the energy transferred when a force moves an object through a distance along the force's direction, and energy is the capacity to do work, stored in forms such as kinetic, potential, and thermal.

**Example:** Lifting a 0.10 kg mass by 0.20 m does about 0.196 J of work, stored as gravitational potential energy.

#### Worked Example in a Prompt

A solved sample problem included in a request to show the assistant the method, steps, and layout wanted, so that its answer to a new problem follows the same pattern.

