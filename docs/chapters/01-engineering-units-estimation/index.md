---
title: "Engineering, Units, and Estimation"
description: "What engineering is, how physical quantities and units work, and how to check any answer, including an AI answer, with unit conversion, dimensional analysis, and order-of-magnitude estimates."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 12:23:27"
version: 1.11
---

# Engineering, Units, and Estimation

## Summary

This chapter starts the course with the basics every engineer shares: what engineering and mechanical engineering are, how physical quantities and units work, and how to estimate before calculating. It also introduces the code of ethics and public safety, the reason verification matters. After it, students can convert units, check dimensions, and make an order-of-magnitude estimate.

## Concepts Covered

This chapter covers the following 17 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Engineering | 467 |
| Physical Quantity | 696 |
| Mechanical Engineering | 19 |
| Engineering Problem | 424 |
| Unit of Measure | 312 |
| Scientific Notation | 42 |
| Professional Responsibility | 23 |
| SI Base Units | 172 |
| US Customary Units | 43 |
| Significant Figures | 1 |
| Order of Magnitude | 40 |
| Public Safety | 15 |
| Engineering Code of Ethics | 2 |
| Derived Units | 126 |
| Unit Conversion | 42 |
| Dimensional Analysis | 21 |
| Fermi Estimate | 39 |

## Prerequisites

This chapter assumes only the prerequisites listed in the [course description](../../course-description.md).

---

!!! mascot-welcome "Meet Gage, Your Checking Partner"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    Hi, I'm Gage, a beaver who builds things and then measures them to see if they hold. I'm a good-humored skeptic about every answer, including my own, so I'll ask "How would we check that?" a lot. Here is everything I do in this book:

    1. **Welcome** you at the start of a chapter and tell you why it is worth your time.
    2. **Think** out loud when an idea deserves a slower read.
    3. **Tip** you off to a shortcut that saves effort.
    4. **Warn** you about a common trap and show you the way out.
    5. **Encourage** you when a topic is hard for nearly everyone.
    6. **Celebrate** with you when you finish something real.

    If I'm not doing one of those six things, I'm not in the chapter. Trust, then measure!

An AI assistant can write a paragraph, a calculation, or a program in a few seconds, and it will sound sure of itself every time. Sounding sure is not the same as being right. This book teaches you to use these assistants well, and the first step is learning to **check** what they hand you. This chapter gives you the three checking tools that every later chapter relies on:

- **Units**, which tell you whether a number can mean what someone says it means.
- **Dimensional analysis**, which tells you whether an equation can be correct at all.
- **Estimation**, which tells you whether an answer is even in the right neighborhood.

Before those tools make sense, you need a clear picture of what engineering is and why engineers are held to a higher standard of checking than most professions. We start there.

## What Engineering Is

**Engineering** is the disciplined use of mathematics, science, and judgment to design things that meet a human need while staying inside limits of cost, time, materials, and safety. The last half of that definition matters most. A scientist can ask why a cable hangs in a curve and be satisfied with the answer. An engineer must also decide which cable to buy, how many to use, and how to show that the bridge will not fall.

Because of those limits, almost every design is a compromise. Stronger usually means heavier. Lighter usually means more expensive. Faster usually means less safe. Engineering work consists largely of finding the best compromise and being able to defend it with numbers. The table below summarizes the contrast between the scientific and the engineering question.

| | Science | Engineering |
|---|---|---|
| Typical question | Why does this happen? | What should we build, and will it work? |
| Success means | A model that explains observations | A product or system that meets its requirements |
| Answers are judged by | Evidence and repeatability | Evidence, cost, safety, and schedule together |
| A wrong answer costs | A revised theory | Money, time, and sometimes lives |

A small example shows the trade-off at work. Suppose you are designing a desk lamp with a hinged arm. The lamp head has a mass of 0.40 kg and sits 0.30 m from the hinge. The turning effect the hinge must resist is the weight of the lamp times its distance from the hinge:

\[ 0.40\ \text{kg} \times 9.81\ \text{m/s}^2 \times 0.30\ \text{m} = 1.18\ \text{N}\cdot\text{m} \]

If a customer wants twice the reach, 0.60 m, the same calculation gives 2.35 N·m. Doubling the reach doubled the demand on the hinge, so the hinge must be stronger, heavier, and costlier, or the lamp head must be lighter. No equation tells you which choice is best. That choice is the engineering. (We define N·m, the newton-meter, properly later in this chapter.)

AI assistants fit into this picture as tools, like a calculator or a simulation program. They can speed up the calculating and suggest options, but the requirements, the compromise, and the decision to release the design remain yours. The rest of this chapter prepares you to check what a tool tells you before you build on it.

## Mechanical Engineering

**Mechanical engineering** is the branch of engineering that deals with forces, motion, energy, heat, materials, and the machines that use them. It is one of the oldest and broadest branches, and it overlaps with nearly every other: a medical device, a wind turbine, a phone, and a robot all need mechanical engineers.

Mechanical engineers draw on a handful of core areas:

- **Statics** studies forces on things that are not moving, such as a bridge or a bracket.
- **Dynamics** studies things that move and the forces that move them.
- **Thermodynamics and heat transfer** study energy, engines, and how heat flows.
- **Fluid mechanics** studies liquids and gases in pipes, pumps, and around vehicles.
- **Materials and manufacturing** study what things are made of and how to make them.
- **Machine design and controls** combine the above into mechanisms that sense, decide, and move.

This course follows a robot arm through most of those areas, so you can see how they fit into one machine. In the arm you will build in later chapters, statics decides how much torque a joint must supply, dynamics describes how the arm swings, materials decide whether a printed link bends, and a Raspberry Pi Pico board with a short program does the controlling. The companion book [*Controlling a Robot Arm*](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/) describes the parts of a full arm; here we use only the pieces we need to ask good questions about it.

## The Engineering Problem

An **engineering problem** is a situation where you must decide something or predict something using incomplete information, subject to limits. Textbook exercises usually come with exactly the numbers you need. Real problems arrive as a sentence such as "make the arm hold a marker," and part of your job is to turn that sentence into something you can calculate.

Four parts turn a vague request into a problem you can work:

- A **given** is a fact or value stated about the situation.
- An **unknown** is a quantity the problem asks you to find.
- An **assumption** is a statement taken as true, without proof, to simplify the problem.
- A **constraint** is a limit or requirement that the solution must meet.

The table below shows each part applied to the marker arm we are about to work.

| Part | Question it answers | Example from the marker arm |
|---|---|---|
| Given | What do we know? | The marker has a mass of 20 g |
| Unknown | What must we find? | The torque the shoulder servo must supply |
| Assumption | What are we pretending is true? | The links have no mass |
| Constraint | What must the answer satisfy? | The required torque must not exceed half the servo's stall torque |

A single number can play two roles. The 150 mm reach below is a requirement the design must meet, so we sort it as a constraint, but it is also a number that goes into the formula.

**Worked example.** A student wants a two-link servo arm to hold a 20 g marker at a point 150 mm from the shoulder axis. The shoulder servo's data sheet lists a stall torque of 0.18 N·m, and the student wants the required torque to stay at or below half of that value. Is the servo big enough?

**Step 1: Sort the statements.** The givens are the 20 g marker mass and the 0.18 N·m stall torque. The unknown is the torque the shoulder must supply. The constraints are the 150 mm reach and the limit of half the stall torque, which is 0.09 N·m. The assumptions are that the links have no mass and that the arm is held still.

**Step 2: Put every quantity in base units.** The mass is 20 g = 0.020 kg and the reach is 150 mm = 0.150 m. (Why we use kilograms and meters is the subject of the units sections below.)

**Step 3: Choose the relationship.** *Torque* is the turning effect of a force about an axis. For a weight hanging at a horizontal distance from the axis, the torque is the weight times that distance.

#### Torque from a Hanging Weight

\[ \tau = m\,g\,d \]

where:

- \( \tau \) is the torque, in newton-meters (N·m)
- \( m \) is the mass, in kilograms (kg)
- \( g \) is the gravitational acceleration, 9.81 m/s²
- \( d \) is the horizontal distance from the axis to the weight, in meters (m)

**Step 4: Calculate.**

\[ \tau = 0.020\ \text{kg} \times 9.81\ \text{m/s}^2 \times 0.150\ \text{m} = 0.0294\ \text{N}\cdot\text{m} \]

Because the inputs have two significant figures, we report 0.029 N·m. That is about 16% of the servo's stall torque and well below the 0.09 N·m limit, so the servo passes under our assumptions.

The answer is only as good as the assumptions behind it. Real links have mass, and an arm that moves needs more torque than one held still. That is why every assumption must be written down.

!!! mascot-thinking "A Model Is a Choice"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Each assumption you write down is a place where the real arm can differ from your calculation. That makes your list of assumptions a map of where to measure first.

The next MicroSim is an exercise in telling the four parts apart, which is the first skill of problem-solving. The design-process chapter of the companion [*3D Printing Course*](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#why-engineers-need-a-process) covers how problems like this fit into a full design cycle.

#### Diagram: Engineering Problem Sorter

<iframe src="../../sims/engineering-problem-sorter/main.html" width="100%" height="632px" scrolling="no"></iframe>

[Run Engineering Problem Sorter Fullscreen](../../sims/engineering-problem-sorter/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Engineering Problem Sorter</summary>
Type: microsim
**sim-id:** engineering-problem-sorter<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish givens, unknowns, assumptions, and constraints among 10 statements about a servo-arm design problem, placing at least 8 of the 10 in the correct category.

**Prerequisites:** given, unknown, assumption, constraint, torque, stall torque (all defined in the section "The Engineering Problem" above).

**Evidence of Mastery:** For each of the 10 statements the learner commits one of four categories (Given, Unknown, Assumption, Constraint) before the answer is shown. A placement is correct when it matches the Category column in Content. Mastery is 8 of 10 correct on the first placement. Reading the explanation after a placement is not evidence.

**Misconceptions:** (1) Every number in a problem is a given. (2) An assumption is a fact that has been verified. (3) A requirement the design must meet is just another given.

**Instructional Rationale:** An Analyze-level distinction needs the learner to apply the four definitions to statements they have not seen, not to reread the definitions. Committing a category first, then reading the one-sentence reason, builds the boundary between the categories that learners confuse most: assumption versus given, and constraint versus given.

**Content:**

The problem text shown above every statement: "A student wants a two-link servo arm to hold a marker away from the shoulder axis. Decide which part of the problem each statement is."

The four categories and their definitions, shown with the choices exactly as the chapter states them:

- Given: a fact or value stated about the situation.
- Unknown: a quantity the problem asks you to find.
- Assumption: a statement taken as true, without proof, to simplify the problem.
- Constraint: a limit or requirement that the solution must meet.

The 10 statements, in this fixed order:

| # | Statement shown to the learner | Category | Why (shown as feedback) |
|---|---|---|---|
| 1 | The marker has a mass of 20 g. | Given | It is a stated value about the situation. |
| 2 | What is the largest torque the shoulder servo must supply? | Unknown | It asks for a quantity that has not been found yet. |
| 3 | The two links are treated as having no mass. | Assumption | It simplifies the model, and real links do have mass. |
| 4 | The hand must reach a point 150 mm from the shoulder axis. | Constraint | It is a requirement the design must meet. |
| 5 | The shoulder servo's data sheet lists a stall torque of 0.18 N·m. | Given | It is a stated value from a source. |
| 6 | The arm is held still when the torque is calculated. | Assumption | It ignores motion to keep the calculation simple, and a moving arm needs more torque. |
| 7 | The required torque must not exceed half of the servo's stall torque. | Constraint | It is a limit the solution must satisfy. |
| 8 | What is the smallest stall torque a servo needs for the half-of-stall limit to be met? | Unknown | It asks for a quantity to be found. |
| 9 | The arm is built from two links of equal length. | Given | It is a stated fact about the design, not something to find or to simplify. |
| 10 | The servo supplies the same torque at every angle. | Assumption | It is taken as true to simplify, and it has not been shown for this servo. |

The answer key has 3 Given, 2 Unknown, 3 Assumption, and 2 Constraint statements.

**Provenance:** The statements are written for this sim from the chapter's worked example. The values (20 g, 150 mm, 0.18 N·m, half of the stall torque) are the chapter's illustrative values, not measurements of a specific servo, and the sim labels them "illustrative".

**Rules:** Each statement belongs to exactly one category, as given in the Category column. A statement is correct when the learner's category equals that column. The score counts correct first placements only. There are no ties and no partial credit.

**Learner Activity:**

1. The learner reads the problem text and statement 1, and chooses one of the four categories.
2. The sim reveals whether the choice is correct and shows the Why sentence for that statement.
3. The learner moves to the next statement. This repeats until all 10 are placed.
4. A summary shows the count correct out of 10, the count correct in each category, and each missed statement with its correct category and Why sentence.

**Feedback:** Ten statements, fixed order, one attempt each. Correct: "Correct: <category>. <Why>". Incorrect: "Not quite: this is <correct category>. <Why>". A running count "Correct: n of 10" is shown. The summary says "Mastery reached" when the count is 8 or more, and otherwise shows the four definitions again with "Review these and try again". Trying again restarts with all 10 statements.

**Starting State:** The problem text, statement 1 ("The marker has a mass of 20 g."), and the four category choices, with the question "Which part of the problem is this statement?"

**Chapter Anchors:** The marker mass is 20 g, the reach is 150 mm, the stall torque is 0.18 N·m, and the limit is half the stall torque (0.09 N·m). The four definitions match the chapter text. The chapter sorts the reach as a constraint.
</details>

## Professional Responsibility, Public Safety, and Ethics

Engineers hold a position of trust that most professions do not. People board a bridge, an elevator, or a medical device without inspecting it, because they rely on the engineers who designed it. The three ideas in this section explain what that trust requires.

### Professional Responsibility

**Professional responsibility** is the duty to do competent work, to be honest about what you do and do not know, and to accept ownership of the results. In practice it means that your name on a drawing, a report, or a test record is a statement that you checked the work. Licensed engineers literally sign and seal their designs. There is no "the software told me to" defense.

The same rule applies when an AI assistant helps you. An assistant cannot be held accountable for anything, so the accountability lands on you. Consider this case.

**Worked example.** An intern asks an AI assistant for the smallest diameter of a steel pin that can carry a 5 kN shear load. The assistant answers "2 mm" and explains its reasoning fluently. Should the intern use it?

A quick check shows why not. The area of a 2 mm diameter circle is

\[ A = \pi \left(1\ \text{mm}\right)^2 = 3.14\ \text{mm}^2 = 3.14 \times 10^{-6}\ \text{m}^2 \]

The force divided by this area, the stress, is

\[ \frac{5000\ \text{N}}{3.14 \times 10^{-6}\ \text{m}^2} = 1.6 \times 10^{9}\ \text{Pa} = 1.6\ \text{GPa} \]

This is more than the few hundred megapascals that common structural steels can carry, so a 2 mm pin would fail. The check took one minute and two lines, and it uses only units you will master in this chapter. (A pascal, Pa, is one newton per square meter.)

!!! mascot-warning "'The AI Said So' Is Not a Defense"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A fluent answer can be wrong, and you are the one who signs the work. Before you use an AI number, write down one check you ran on it, such as a unit check or a quick estimate.

### Public Safety

**Public safety** is the protection of the health, welfare, and lives of people who did not choose the risk and cannot inspect it for themselves. Engineering codes put it first. The National Society of Professional Engineers' code of ethics tells engineers to "hold paramount the safety, health, and welfare of the public."

Most engineering disasters are not caused by lack of knowledge. They are caused by an unchecked step, and unit errors are a classic example. In 1983 an Air Canada Boeing 767 ran out of fuel in flight because the fuel was loaded using the wrong mass units. The crew needed 22,300 kg of fuel, but the load was calculated in pounds, and 22,300 lb is only

\[ 22{,}300\ \text{lb} \times 0.45359\ \text{kg/lb} = 10{,}100\ \text{kg} \]

That is 45% of the fuel the flight needed. The pilots glided the aircraft to a landing at a former air base, and no one was killed, but the margin was thin. A unit check on the fuel calculation would have caught it.

Safety also governs your own lab work. Before anything in this course moves under power, you will check the emergency stop and the power supply labels, as described in the robot arm book's section on [robot safety](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#robot-safety).

### Engineering Code of Ethics

An **engineering code of ethics** is a written set of professional rules that tells engineers what honest and safe practice requires. Professional societies such as the National Society of Professional Engineers and the American Society of Mechanical Engineers each publish one. They agree on a few core duties: protect public safety first, work only within your competence, be truthful in reports and public statements, avoid conflicts of interest, and act as a faithful agent for your employer or client.

For this course the code turns into three habits. Report your results honestly, including the ones that did not match your prediction. Say when you used an AI assistant and what you checked. And do not present work you did not check as though you had.

## Physical Quantities and Units

Every calculation in this book uses numbers that describe the physical world. This section explains what such numbers are made of and how the standard system of units keeps them consistent.

### Physical Quantity

A **physical quantity** is a property of an object or event that can be measured and written as a number multiplied by a unit. The length of a Raspberry Pi Pico board, the mass of a marker, and the time between two heartbeats are all physical quantities. A bare number such as 0.029 is not one, because it does not say what was measured.

#### Anatomy of a Physical Quantity

\[ \text{physical quantity} = \text{numerical value} \times \text{unit} \]

Each quantity also has a *kind*: length, mass, time, force, temperature, and so on. The kind decides which units are allowed and which comparisons make sense. You can add or compare two quantities only if they are the same kind. Adding 51 mm to 20 g has no meaning, and an AI answer that does it contains an error.

**Worked example.** The Pico board is 51 mm long. Its numerical value is 51, its unit is the millimeter, and its kind is length. The same quantity can be written in several ways without changing it:

\[ 51\ \text{mm} = 5.1\ \text{cm} = 0.051\ \text{m} = 5.1 \times 10^{-2}\ \text{m} \]

The number changed each time because the unit changed, but the length did not. Some kinds of quantity, such as force and velocity, also have a direction. Others, such as mass and time, do not. The table below collects the quantities used in this chapter.

| Quantity | Typical symbol | Kind | Example value |
|---|---|---|---|
| Length of a Pico board | \( l \) | Length | 51 mm |
| Mass of a marker | \( m \) | Mass | 20 g |
| Time between heartbeats | \( t \) | Time | 0.8 s |
| Weight of the marker | \( F \) | Force | 0.196 N |
| Speed of a car on a highway | \( v \) | Speed | 26.8 m/s |
| Temperature of a mug of coffee | \( T \) | Temperature | 350 K |
| Torque on the shoulder joint | \( \tau \) | Torque | 0.029 N·m |

### Unit of Measure

A **unit of measure** is an agreed reference amount used to count a quantity. When you say a board is 51 mm long, you mean it is 51 times the length that everyone has agreed to call one millimeter. Without agreement, numbers cannot be shared: a part drawn in one country and machined in another only fits if both sides mean the same thing by "millimeter."

Units come in two layers. A **system of units** such as the International System (SI) fixes a small set of base units. Everything else is built from them or scaled with a *prefix*, a letter placed before a unit name to multiply it by a power of ten. The kilo in kilometer multiplies by 1,000, and the milli in millimeter multiplies by 1/1,000. Case matters in prefix symbols: a lowercase m means milli and an uppercase M means mega, so 1 mm is a thousandth of a meter and 1 Mm is a thousand kilometers.

| Prefix | Symbol | Factor |
|---|---|---|
| giga | G | \( 10^{9} \) |
| mega | M | \( 10^{6} \) |
| kilo | k | \( 10^{3} \) |
| centi | c | \( 10^{-2} \) |
| milli | m | \( 10^{-3} \) |
| micro | µ | \( 10^{-6} \) |
| nano | n | \( 10^{-9} \) |

**Worked example.** A resistor is labeled 4.7 kΩ, so its resistance is \( 4.7 \times 10^{3}\ \Omega = 4{,}700\ \Omega \). A Pico circuit draws 250 µA. To express that in milliamperes:

\[ 250\ \mu\text{A} = 250 \times 10^{-6}\ \text{A} = 2.5 \times 10^{-4}\ \text{A} = 0.25\ \text{mA} \]

Steel's stiffness is about 200 GPa, which is \( 2 \times 10^{11}\ \text{Pa} \). Prefixes on squared units need extra care: 1 cm² is \( (10^{-2}\ \text{m})^2 = 10^{-4}\ \text{m}^2 \), not \( 10^{-2}\ \text{m}^2 \).

!!! mascot-tip "Name the Unit You Want"
    ![Gage giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Write the unit next to every number you copy, and name the unit you want in every AI prompt, such as "give the torque in N·m." An answer without a unit cannot be checked.

### SI Base Units

The **SI base units** are the seven units from which every other SI unit is built. The International System of Units, abbreviated SI from its French name, is the standard system of science and engineering worldwide. Since 2019, all seven of its base units have been defined from fixed values of physical constants, which means a laboratory anywhere can reproduce them without a shared physical artifact.

| Quantity | Base unit | Symbol |
|---|---|---|
| Length | meter | m |
| Mass | kilogram | kg |
| Time | second | s |
| Electric current | ampere | A |
| Thermodynamic temperature | kelvin | K |
| Amount of substance | mole | mol |
| Luminous intensity | candela | cd |

A mechanical engineer works with the first five constantly: meters, kilograms, seconds, amperes (in every sensor circuit), and kelvins (in heat problems). Moles and candelas appear rarely in this course. The Celsius scale is also in everyday use. A temperature in kelvins is the Celsius value plus 273.15, so 77 °C is 350 K, and a *difference* of one degree Celsius equals a difference of one kelvin.

The kilogram has an odd feature: it is the only base unit with a prefix already in its name. The base unit of mass is the kilogram, not the gram. Every SI formula that includes mass assumes kilograms.

**Worked example.** What force accelerates a 250 g object at 4.0 m/s²? Convert the mass to kilograms first: 250 g = 0.250 kg. Then force is mass times acceleration:

\[ F = m\,a = 0.250\ \text{kg} \times 4.0\ \text{m/s}^2 = 1.0\ \text{kg}\cdot\text{m/s}^2 = 1.0\ \text{N} \]

!!! mascot-warning "The Kilogram Trap"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Putting 250 into the formula instead of 0.250 gives "1000 N," an answer 1000 times too large. Convert every mass to kilograms before you multiply, and check the size of the result.

### Derived Units

A **derived unit** is a unit formed by multiplying or dividing base units. Speed is meters divided by seconds (m/s) and acceleration is meters per second squared (m/s²). Many derived units are common enough to have their own names, which are shorthand for a combination of base units.

| Quantity | Unit name | Symbol | In other SI units | In base units |
|---|---|---|---|---|
| Force | newton | N | | kg·m/s² |
| Energy or work | joule | J | N·m | kg·m²/s² |
| Power | watt | W | J/s | kg·m²/s³ |
| Pressure or stress | pascal | Pa | N/m² | kg/(m·s²) |
| Frequency | hertz | Hz | 1/s | 1/s |
| Torque | newton-meter | N·m | | kg·m²/s² |

Torque and energy have the same base units, kg·m²/s², yet they are different kinds of quantity. A joule measures energy transferred, while a newton-meter measures a turning effect. Writing N·m for torque and J for energy keeps the meaning clear.

**Worked example.** A force of 50 N presses on an area of 2.0 cm². What is the pressure in pascals? First convert the area to square meters, using the squared-prefix rule from above: 2.0 cm² = 2.0 × 10⁻⁴ m². Pressure is force divided by area:

\[ p = \frac{F}{A} = \frac{50\ \text{N}}{2.0 \times 10^{-4}\ \text{m}^2} = 2.5 \times 10^{5}\ \text{Pa} = 250\ \text{kPa} \]

The unit of the result is N/m², which is the pascal by definition, so the units agree with the kind of quantity we wanted.

### US Customary Units

The **US customary units** are the traditional units still used in the United States, including the inch, foot, mile, pound, gallon, and pound per square inch. You will meet them in data sheets, hardware stores, and many AI answers, because much of the text AI assistants learn from was written in the United States.

Their relation to SI is exact and fixed by international agreement. The inch is defined as exactly 25.4 mm, and the avoirdupois pound of mass is defined as exactly 0.45359237 kg. Everything else follows from those two definitions plus the second.

| Quantity | US customary unit | SI equivalent |
|---|---|---|
| Length | 1 inch (in) | 25.4 mm (exact) |
| Length | 1 foot (ft) = 12 in | 0.3048 m (exact) |
| Length | 1 mile (mi) = 5,280 ft | 1,609.344 m (exact) |
| Mass | 1 pound-mass (lb) | 0.45359237 kg (exact) |
| Force | 1 pound-force (lbf) | 4.4482216 N |
| Volume | 1 US gallon (gal) | 3.785411784 L (exact) |
| Pressure | 1 pound per square inch (psi) | 6,894.757 Pa |
| Power | 1 horsepower (hp) | 745.7 W |

The pound is the biggest trap in this system, because the same word names two different kinds of quantity. A **pound-mass** measures mass, while a **pound-force** measures the force of gravity on one pound of mass at standard gravity. One pound-force is 0.45359237 kg × 9.80665 m/s² = 4.448 N. The two are numerically equal only at Earth's surface, which is why the confusion is so common.

**Worked example.** A person is described as "150 pounds." As a mass, that is 150 lb × 0.45359237 kg/lb = 68.0 kg. As a weight, the force of gravity on that mass is 150 lbf × 4.448 N/lbf = 667 N. An AI answer that says "150 lb = 667 kg" or "68 N" has confused a mass with a force.

## Unit Conversion

**Unit conversion** is expressing the same quantity in a different unit. It does not change the quantity, only the number that describes it. The method that never fails is to multiply by conversion factors. A **conversion factor** is a fraction whose numerator and denominator are equal amounts written in different units, such as 25.4 mm / 1 in. Because numerator and denominator are the same length, the fraction equals exactly 1, and multiplying by 1 cannot change the quantity.

The trick is to arrange each factor so that the unit you want to remove appears in the opposite position, numerator against denominator, and cancels. When all the units cancel except the target, the arithmetic is almost an afterthought.

**Worked example 1.** Convert 2.5 in to millimeters. We want inches to cancel, so inches go in the denominator of the factor:

\[ 2.5\ \text{in} \times \frac{25.4\ \text{mm}}{1\ \text{in}} = 63.5\ \text{mm} \]

**Worked example 2.** Convert 60 miles per hour to meters per second. This needs two factors, one to remove miles and one to remove hours:

\[ 60\ \frac{\text{mi}}{\text{h}} \times \frac{1609.344\ \text{m}}{1\ \text{mi}} \times \frac{1\ \text{h}}{3600\ \text{s}} = 26.8\ \frac{\text{m}}{\text{s}} \]

Miles cancel, hours cancel, and meters per second remain. If you had flipped a factor, the leftover units would be wrong, such as mi²/(m·s), and the units would tell you so before you finished the arithmetic. Temperature is the exception: converting between Celsius, Fahrenheit, and kelvins uses an offset as well as a scale, as in K = °C + 273.15, so it cannot be done with a single multiplying factor.

Unit mistakes have destroyed real machines. In 1999 NASA's Mars Climate Orbiter was lost when thruster data from one team was reported in pound-force seconds while the navigation software expected newton-seconds, a factor of 4.45 apart. A conversion that took one line was missed, and a spacecraft was lost.

When you ask an AI assistant to convert units, ask it to show the factors so you can check that the units cancel:

```text
Convert 60 miles per hour to meters per second. Show each conversion
factor so I can check that the units cancel.
```

The following exercise lets you practice building the chain.

#### Diagram: Unit Conversion Chain Builder

<iframe src="../../sims/unit-conversion-chain-builder/main.html" width="100%" height="632px" scrolling="no"></iframe>

[Run Unit Conversion Chain Builder Fullscreen](../../sims/unit-conversion-chain-builder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Unit Conversion Chain Builder</summary>
Type: microsim
**sim-id:** unit-conversion-chain-builder<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate three unit conversions by assembling a chain of conversion factors whose units cancel to the target unit, with each final value within 0.5% of the model value.

**Prerequisites:** conversion factor, unit cancellation, SI prefix, US customary units (all defined in the sections "Unit of Measure," "US Customary Units," and "Unit Conversion" above).

**Evidence of Mastery:** For each of three problems the learner (1) selects conversion factors to form a chain and presses Check chain, and (2) types the numerical result. A chain is correct when the units cancel to leave exactly the target unit. A result is correct when it is within ±0.5% of the model value. Mastery is all three results correct within two attempts each. Selecting and removing factors before pressing Check chain is exploration, not evidence.

**Misconceptions:** (1) A conversion factor changes the size of a quantity. (2) It does not matter which way up a factor is written. (3) A conversion is done by multiplying or dividing by the number alone, without tracking units.

**Instructional Rationale:** Apply-level conversion needs practice with an immediate check. The running tally of remaining units makes cancellation visible, so the learner discovers an inverted factor from the leftover units, which is the same check an engineer uses on any AI-produced conversion.

**Content:**

Every factor is shown as a fraction with its numerator over its denominator. Each factor can be used at most once, and each problem has one distractor that is not needed.

Problem 1: "Convert 2.5 in to mm." Start quantity 2.5 in. Target unit mm. Model value 63.5 mm.

| ID | Factor shown | Role |
|---|---|---|
| 1A | 25.4 mm over 1 in | Correct orientation |
| 1B | 1 in over 25.4 mm | Inverted |
| 1C | 12 in over 1 ft | Distractor |

Problem 2: "Convert 60 mi/h to m/s." Start quantity 60 mi/h. Target unit m/s. Model value 26.8224 m/s, shown to the learner as 26.8 m/s after the problem is solved.

| ID | Factor shown | Role |
|---|---|---|
| 2A | 1609.344 m over 1 mi | Correct orientation |
| 2B | 1 mi over 1609.344 m | Inverted |
| 2C | 1 h over 3600 s | Correct orientation |
| 2D | 3600 s over 1 h | Inverted |
| 2E | 1 km over 1000 m | Distractor |

Problem 3: "Convert 3.0 gal/min to L/s" (US gallons). Start quantity 3.0 gal/min. Target unit L/s. Model value 0.18927 L/s.

| ID | Factor shown | Role |
|---|---|---|
| 3A | 3.785411784 L over 1 gal | Correct orientation |
| 3B | 1 gal over 3.785411784 L | Inverted |
| 3C | 1 min over 60 s | Correct orientation |
| 3D | 60 s over 1 min | Inverted |
| 3E | 1000 mL over 1 L | Distractor |

Accepted result ranges (model value ±0.5%): Problem 1, 63.18 to 63.82 mm. Problem 2, 26.69 to 26.96 m/s. Problem 3, 0.1883 to 0.1902 L/s.

**Provenance:** The conversion factors are the exact definitions in the chapter's table of US customary units (inch, mile, gallon) and exact time definitions (1 h = 3600 s, 1 min = 60 s). The problems are written for this sim.

**Rules:** The unit tally starts as the start quantity's unit expression. Each selected factor multiplies the tally by its numerator unit over its denominator unit, and matching units in the numerator and denominator cancel. A chain is correct if and only if the final tally equals the target unit, for example m/s. Order of factors does not matter. A distractor always leaves an unmatched unit, so it makes the chain incorrect. The model value is the start quantity times every correct-orientation factor's numerator over denominator.

**Learner Activity:**

1. The learner sees a problem with its start quantity, target unit, and the factor choices, plus a running unit tally that shows the start unit.
2. The learner selects a factor. The tally updates at once, with cancelled units shown struck through. The learner can remove any selected factor.
3. The learner presses Check chain. If the chain is correct, a box opens for the numerical result.
4. The learner types the result and presses Check result. The sim then moves to the next problem.

**Feedback:** Three problems, fixed order. Two attempts at the chain and two attempts at the result for each problem. Chain correct: "Units cancel. You are left with <target unit>." Chain incorrect: "The units left over are <tally>, not <target unit>. Flip a factor so that <unit that remains on the wrong side> cancels." Result correct: "Correct: <model value to 3 significant figures> <unit>." Result incorrect: "Your chain is right, but the arithmetic is off. Recompute <start value> × <factor values>." After the second miss on either part, the sim shows the full worked solution and counts that problem as missed. A running count "Correct: n of 3" is shown.

**Starting State:** Problem 1 with the unit tally showing "in" and no factors selected, and the question "Which factor makes inches cancel?"

**Chapter Anchors:** The chapter's worked examples convert 2.5 in to 63.5 mm using 25.4 mm per inch and convert 60 mi/h to 26.8 m/s using 1609.344 m per mile and 3600 s per hour. The chapter states that the gallon is 3.785411784 L and the inch is exactly 25.4 mm.
</details>

## Dimensional Analysis

**Dimensional analysis** is checking an equation or a calculation by tracking the kinds of quantity in it instead of the numbers. The *dimension* of a quantity is its kind expressed in the base kinds of length (L), mass (M), and time (T), written in square brackets. Speed has dimension \( [L\,T^{-1}] \), acceleration \( [L\,T^{-2}] \), and force \( [M\,L\,T^{-2}] \). Temperature and current have dimensions of their own, but L, M, and T are enough for this chapter.

The central rule is simple. In a correct equation, both sides have the same dimensions, and you can only add or subtract quantities of the same dimension. The arguments of functions such as sine, logarithm, and exponential must have no dimensions at all. A numerical factor such as the 2π or the ½ also has no dimensions.

**Worked example.** Check the formula \( v = a\,t \) for the speed of an object that accelerates from rest.

- Left side: \( [v] = [L\,T^{-1}] \).
- Right side: \( [a][t] = [L\,T^{-2}][T] = [L\,T^{-1}] \).

The dimensions match, so the formula can be right. Now try an AI-supplied formula for the period of a pendulum, \( t_p = 2\pi\sqrt{g/L} \). The left side is a time, \( [T] \). On the right, \( g/L \) has dimension \( [L\,T^{-2}]/[L] = [T^{-2}] \), so its square root is \( [T^{-1}] \). The two sides do not match, so the formula is wrong. The correct form is \( t_p = 2\pi\sqrt{L/g} \).

!!! mascot-thinking "Units Are a Free Lie Detector"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    An equation has to balance like a scale, so you can test it without knowing the physics behind it. A mismatch proves a mistake.

The check has a limit. Matching dimensions show an equation is *possible*, not that it is right. A formula with a wrong ½ or a missing 2π passes the check. So a failed check is proof of an error, while a passed check is only partial evidence.

#### Diagram: Dimensional Analysis Checker

<iframe src="../../sims/dimensional-analysis-checker/main.html" width="100%" height="602px" scrolling="no"></iframe>

[Run Dimensional Analysis Checker Fullscreen](../../sims/dimensional-analysis-checker/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Dimensional Analysis Checker</summary>
Type: microsim
**sim-id:** dimensional-analysis-checker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** distinguish<br/>
**Learning Objective:** The learner will distinguish dimensionally balanced equations from unbalanced ones among 8 physics equations by finding the dimensions of each side, judging correctly at least 7 of the 8.

**Prerequisites:** dimension, base kinds length (L), mass (M), and time (T), dimensionless factor (all defined in the section "Dimensional Analysis" above).

**Evidence of Mastery:** For each of 8 equations the learner commits "Balanced" or "Not balanced" before any dimensions are revealed. A verdict is correct when it matches the Balanced column in Content. Mastery is 7 of 8 verdicts correct on the first commit. Entering the dimensions of each side is scaffolding that receives feedback but is not counted as evidence.

**Misconceptions:** (1) An equation is correct if the numbers work out for one example. (2) A numerical factor such as ½ or 2π changes the dimensions. (3) Two equations with matching dimensions must both be physically right.

**Instructional Rationale:** Analyze-level distinction needs the learner to apply the dimension rule to an unseen equation. Committing a verdict before entering the dimensions makes the learner predict, and the dimension entry then shows exactly where an unbalanced equation breaks.

**Content:**

Dimensions are written as three exponents (M, L, T). For example, force is (1, 1, −2), which means M¹ L¹ T⁻². The 8 equations, in this fixed order:

| # | Equation | What the symbols mean | Left side (M, L, T) | Right side (M, L, T) | Balanced | Reason and fix |
|---|---|---|---|---|---|---|
| 1 | F = m a | F force, m mass, a acceleration | (1, 1, −2) | (1, 1, −2) | Yes | Mass times acceleration has the dimensions of force. |
| 2 | v = a t | v speed, a acceleration, t time | (0, 1, −1) | (0, 1, −1) | Yes | Acceleration times time has the dimensions of speed. |
| 3 | d = v t² | d distance, v speed, t time | (0, 1, 0) | (0, 1, 1) | No | The right side has an extra factor of time. The correct form is d = v t. |
| 4 | E = ½ m v² | E energy, m mass, v speed | (1, 2, −2) | (1, 2, −2) | Yes | The ½ has no dimensions, and mass times speed squared has the dimensions of energy. |
| 5 | P = F v | P power, F force, v speed | (1, 2, −3) | (1, 2, −3) | Yes | Force times speed has the dimensions of power. |
| 6 | v = √(2 g h) | v speed, g gravitational acceleration, h height | (0, 1, −1) | (0, 1, −1) | Yes | The square root of acceleration times length has the dimensions of speed. |
| 7 | t_p = 2π √(g / L) | t_p period, g gravitational acceleration, L length | (0, 0, 1) | (0, 0, −1) | No | The right side has dimension of 1/time. The correct form is t_p = 2π √(L / g). |
| 8 | p = F A | p pressure, F force, A area | (1, −1, −2) | (1, 3, −2) | No | Force times area is not a pressure. The correct form is p = F / A. |

The answer key has 5 balanced equations (1, 2, 4, 5, 6) and 3 unbalanced equations (3, 7, 8).

**Provenance:** Standard equations from introductory mechanics, with three deliberately altered. The dimensions follow the chapter's definitions: speed (0, 1, −1), acceleration (0, 1, −2), force (1, 1, −2), energy (1, 2, −2), power (1, 2, −3), and pressure (1, −1, −2).

**Rules:** The dimension of a product is the sum of the exponents of its factors, and of a quotient the difference. The dimension of a square root is half the exponents. A numerical factor has dimension (0, 0, 0). An equation is balanced if and only if the left and right dimension triples are equal. Each exponent the learner enters is a whole number with minimum −3, maximum 3, step 1, and starting value 0 (exponents have no unit).

**Learner Activity:**

1. The learner sees equation 1 with the meaning of each symbol and chooses "Balanced" or "Not balanced".
2. The sim locks that choice and asks the learner to enter the exponents of M, L, and T for the left side and for the right side.
3. The learner presses Check. The sim shows the correct triples, whether the verdict was right, and the reason. For an unbalanced equation it also shows the corrected equation.
4. The learner continues until all 8 equations are done. A summary lists the verdicts and the three corrected equations.

**Feedback:** Eight equations, fixed order. One attempt at the verdict, which is locked once chosen. Two attempts at each dimension triple. Verdict correct: "Correct: <Balanced or Not balanced>." Verdict incorrect: "Not quite: this one is <correct verdict>." Both messages then show the Reason and fix text from Content. A wrong triple shows "Recompute: <step-by-step dimension of each factor>". The correct triples are revealed after the second wrong attempt. A running count "Verdicts correct: n of 8" is shown.

**Starting State:** Equation 1 (F = m a) with its symbol meanings and the question "Do both sides of this equation have the same dimensions?"

**Chapter Anchors:** The chapter says force has dimension M L T⁻², speed L T⁻¹, and acceleration L T⁻². The chapter's worked example shows v = a t is balanced and that t_p = 2π√(g/L) is not, with the correct form t_p = 2π√(L/g).
</details>

## Scientific Notation and Significant Figures

Engineers handle numbers from the size of an atom to the mass of the Earth. Scientific notation keeps those numbers readable, and significant figures keep them honest about how well they are known.

### Scientific Notation

**Scientific notation** writes a number as a value between 1 and 10 multiplied by a power of ten.

#### Scientific Notation Form

\[ x = a \times 10^{n} \]

where:

- \( x \) is the number being written
- \( a \) is the coefficient, with \( 1 \le |a| < 10 \)
- \( n \) is an integer exponent that gives the power of ten

To convert, move the decimal point until exactly one nonzero digit sits to its left, and let the exponent count how many places you moved. Moving left gives a positive exponent, and moving right gives a negative one. The speed of light is 299,792,458 m/s, which is \( 2.998 \times 10^{8} \) m/s to four significant figures. A thickness of 0.0000473 m is \( 4.73 \times 10^{-5} \) m.

Scientific notation makes multiplying and dividing easy because exponents add and subtract:

\[ (3 \times 10^{4})(2 \times 10^{-2}) = 6 \times 10^{2} \qquad \frac{8 \times 10^{6}}{4 \times 10^{2}} = 2 \times 10^{4} \]

**Engineering notation** is a close relative that restricts the exponent to multiples of three, so that it lines up with the SI prefixes. The value 0.0000473 m is \( 47.3 \times 10^{-6} \) m, which is 47.3 µm.

**Worked example.** The table shows three quantities from this chapter in several forms.

| Plain number | Scientific notation | Engineering notation | With an SI prefix |
|---|---|---|---|
| 0.0000473 m | \( 4.73 \times 10^{-5} \) m | \( 47.3 \times 10^{-6} \) m | 47.3 µm |
| 101,325 Pa | \( 1.01325 \times 10^{5} \) Pa | \( 101.325 \times 10^{3} \) Pa | 101.325 kPa |
| 5,970,000,000,000,000,000,000,000 kg (mass of the Earth) | \( 5.97 \times 10^{24} \) kg | \( 5.97 \times 10^{24} \) kg | No common prefix, so keep the exponent |

Calculators and programming languages write scientific notation with an E: the value \( 4.73 \times 10^{-5} \) appears as `4.73E-5` on a calculator and `4.73e-05` in Python. If you see `e-05` in a program's output, the number is 0.0000473, not a negative number. For how Python stores and prints numbers, see the companion book's chapter on [variables and numbers](https://dmccreary.github.io/learning-python/chapters/03-variables-and-numbers/).

### Significant Figures

**Significant figures** are the digits in a number that carry information about how well the quantity is known. A measurement of 0.029 N·m has two significant figures. Digits beyond the precision of the measurement are false precision and should not be written.

The counting rules are short. Nonzero digits always count. Zeros between nonzero digits count. Leading zeros never count, so 0.029 has two. Trailing zeros after a decimal point count, so 2.50 has three. Trailing zeros in a whole number such as 1,500 are ambiguous, and scientific notation settles it: \( 1.5 \times 10^{3} \) has two and \( 1.50 \times 10^{3} \) has three.

In a multiplication or division, report the answer with as many significant figures as the input with the fewest. Carry extra digits through the middle of a calculation and round only at the end. The marker-arm torque from earlier came out of the calculator as 0.02943 N·m. The inputs had two significant figures, so the honest answer is 0.029 N·m. AI assistants often print many digits for inputs known to two, and trimming them is part of checking. A caliper reading has its own limit; the companion book explains [measuring with calipers](https://dmccreary.github.io/3d-printing-course/chapters/11-dfam-and-metrology/#measuring-what-you-made-introduction-to-metrology).

## Order of Magnitude

The **order of magnitude** of a quantity is its size expressed as the nearest power of ten. Two quantities within a factor of about three are of the same order, and each factor of ten changes the order by one. To find it, write the number in scientific notation and round the coefficient: a coefficient below about 3.16 rounds down to the power of ten shown, and a coefficient above 3.16 rounds up to the next power (because 3.16 is the square root of 10, the midpoint on a logarithmic scale). So \( 2.1 \times 10^{-2} \) m is of order \( 10^{-2} \), and \( 8.6 \times 10^{4} \) s is of order \( 10^{5} \).

Orders of magnitude matter because most gross errors are errors of ten, a hundred, or a thousand: a misplaced decimal, a missing prefix, a wrong unit. These show up as a mismatch of orders, even when you do not know the exact answer. The table gives a ladder of lengths to build a feel for the scale.

| Order | Length in meters | Something about that size |
|---|---|---|
| \( 10^{-6} \) | 0.000001 | A bacterium |
| \( 10^{-3} \) | 0.001 | A grain of salt, about half a millimeter |
| \( 10^{0} \) | 1 | One stride |
| \( 10^{3} \) | 1,000 | A kilometer walk, about ten minutes |
| \( 10^{6} \) | 1,000,000 | Minneapolis to Chicago, roughly 570 km in a straight line |

**Worked example.** An AI assistant says a small hobby servo draws about 25 A when it stalls. Is that plausible? A standard USB 2.0 port supplies at most about 0.5 A, so a servo running from one cannot draw more than that.

\[ \frac{25\ \text{A}}{0.5\ \text{A}} = 50 \]

The claim is 50 times the USB limit, nearly two orders of magnitude too large. A real micro servo stalls at well under one ampere. A check that took ten seconds exposed an error of nearly two orders of magnitude.

!!! mascot-tip "Guess Before You Ask"
    ![Gage giving a tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Write your own rough estimate before you open the AI chat. Then the assistant's answer is something you can compare, not something you merely accept.

#### Diagram: Powers of Ten Ruler

<iframe src="../../sims/powers-of-ten-ruler/main.html" width="100%" height="542px" scrolling="no"></iframe>

[Run Powers of Ten Ruler Fullscreen](../../sims/powers-of-ten-ruler/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Powers of Ten Ruler</summary>
Type: microsim
**sim-id:** powers-of-ten-ruler<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** apply<br/>
**Learning Objective:** The learner will apply order-of-magnitude reasoning to estimate the power of ten of 10 everyday and engineering quantities, with at least 8 of the 10 estimates within one power of ten of the true order.

**Prerequisites:** scientific notation, order of magnitude, SI units and prefixes (all defined in the sections above).

**Evidence of Mastery:** For each of 10 quantities the learner commits an integer exponent before the value is shown. An estimate is correct when it is within ±1 of the true exponent in Content. Mastery is 8 of 10 correct. Exactly matching the true exponent is labeled "Exact" and is also correct. Moving the choice before committing is exploration.

**Misconceptions:** (1) The order of magnitude is the number of digits. (2) A number such as 8.6 × 10⁴ is of order 10⁴ rather than 10⁵. (3) Quantities in different units cannot be compared by order.

**Instructional Rationale:** Apply-level estimation needs the learner to make a commitment about a size they have not been told, then compare it with the true value. Seeing the exact value in scientific notation next to the learner's guess connects the everyday quantity to the notation and to the rounding rule.

**Content:**

Each quantity is described with its unit but without its value. The learner chooses an integer exponent from −6 to 9. The true exponent is the integer nearest to log10 of the value in SI units, as the chapter's rule states. The 10 quantities, in this fixed order:

| # | Quantity shown | Value revealed | True exponent | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | Thickness of one sheet of printer paper, in m | 1 × 10⁻⁴ m | −4 | A sheet is about 0.1 mm, and 0.1 mm = 10⁻⁴ m. |
| 2 | Width of a Raspberry Pi Pico board, in m | 2.1 × 10⁻² m | −2 | The board is 21 mm wide, and 0.021 is nearer 10⁻² than 10⁻¹. |
| 3 | Mass of a paperclip, in kg | 1 × 10⁻³ kg | −3 | A paperclip is about 1 g, and 1 g = 10⁻³ kg. |
| 4 | Height of a doorway, in m | 2.0 m | 0 | A door is about 2 m, and 2 is nearer 10⁰ than 10¹. |
| 5 | Time between two heartbeats at rest, in s | 0.8 s | 0 | About 75 beats a minute is 0.8 s between beats, nearer 10⁰ than 10⁻¹. |
| 6 | Length of an American football field, in m | 9.144 × 10¹ m | 2 | 100 yd is 91.44 m, and 91 is nearer 10² than 10¹. |
| 7 | Mass of a car, in kg | 1.5 × 10³ kg | 3 | A family car is about 1,500 kg. |
| 8 | Number of seconds in one day | 8.64 × 10⁴ s | 5 | 24 × 3600 = 86,400, and 8.64 is above 3.16, so it rounds up to 10⁵. |
| 9 | Diameter of the Earth, in m | 1.27 × 10⁷ m | 7 | The diameter is about 12,700 km, which is 1.27 × 10⁷ m. |
| 10 | Speed of light, in m/s | 3.0 × 10⁸ m/s | 8 | The speed is 299,792,458 m/s, which is 3.0 × 10⁸ to two figures. |

**Provenance:** Values 1, 3, 4, 5, and 7 are typical approximate values labeled "typical" in the sim. Value 2 is the Pico board's 21 mm width. Value 6 is exact from the definition 1 yd = 0.9144 m. Value 8 is exact (24 h × 3600 s). Value 9 is the Earth's mean diameter. Value 10 is the exact defined speed of light, rounded.

**Rules:** The true exponent is round(log10(value in SI units)) to the nearest integer; no value in Content sits on a rounding tie. The learner's exponent has minimum −6, maximum 9, step 1, and starting position 0, in powers of ten. A choice is "Exact" when it equals the true exponent, "Close" when it differs by exactly 1, and "Off" when it differs by 2 or more. Exact and Close both count as correct.

**Learner Activity:**

1. The learner reads the quantity (for example "Thickness of one sheet of printer paper, in m") and sets an exponent on the scale.
2. The learner presses Commit. The sim then shows the true value in scientific notation, the true exponent, whether the choice was Exact, Close, or Off, and the Why sentence.
3. The learner continues through all 10 quantities. A summary places all 10 true values on a single scale labeled in powers of ten, next to the learner's choices.

**Feedback:** Ten quantities, fixed order, one attempt each. Exact: "Exact: <value> is of order 10^<exponent>. <Why>". Close: "Close: <value> is of order 10^<exponent>; you chose <choice>. <Why>". Off: "Off by <difference> powers of ten: <value> is of order 10^<exponent>. <Why>". A running count "Within one power of ten: n of 10" is shown. The summary reports "Mastery reached" at 8 or more.

**Starting State:** The scale from 10⁻⁶ to 10⁹ with the marker at 0 and quantity 1 ("Thickness of one sheet of printer paper, in m"), asking "About what power of ten is this?"

**Chapter Anchors:** The chapter states that a coefficient below about 3.16 rounds down and above rounds up, that 2.1 × 10⁻² m is of order 10⁻², and that 8.6 × 10⁴ s is of order 10⁵.
</details>

## Fermi Estimate

A **Fermi estimate** is a quick calculation of a quantity you cannot look up, built by breaking it into smaller pieces you can reasonably guess and multiplying them together. It is named for the physicist Enrico Fermi, who was known for such back-of-the-envelope reasoning. The goal is not the exact answer. It is an answer within about a factor of ten, which is enough to decide whether a design is possible or whether another number is nonsense.

The method has four steps:

1. **Break it down.** Write the quantity as a product of factors you can estimate.
2. **Estimate each factor.** Use one significant figure and write the unit with every number.
3. **Multiply and check units.** The units of the product must match the kind of quantity you want.
4. **State the order of magnitude.** Then compare with an independent check, such as a known value or a different breakdown.

Fermi estimates work better than you would expect because errors tend to cancel. If one factor is guessed too high and another too low, the product stays close, so the result is usually much nearer the truth than the worst single guess.

**Worked example.** How many times does a human heart beat in an 80-year life? Break the question into rates and times.

\[ \text{beats} = 70\ \tfrac{\text{beats}}{\text{min}} \times 60\ \tfrac{\text{min}}{\text{h}} \times 24\ \tfrac{\text{h}}{\text{day}} \times 365\ \tfrac{\text{day}}{\text{yr}} \times 80\ \text{yr} \]

The units cancel to leave beats. The product is \( 70 \times 60 \times 24 \times 365 \times 80 = 2.9 \times 10^{9} \), so the estimate is about \( 3 \times 10^{9} \) beats, a few billion. It is of order \( 10^{9} \), which matches commonly quoted lifetime figures of a few billion.

The same approach checks an AI answer. If the assistant says a heart beats \( 10^{11} \) times in a lifetime, your estimate exposes a factor of about 35. Estimating is also a design tool: you can estimate whether a battery will last a week, how many servos a power supply can run, or whether a printed link is far too heavy, long before you have exact numbers.

!!! mascot-encourage "Guessing Feels Uncomfortable"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    It is normal to feel that a guess is "not allowed" when you were trained to find one right answer. Start with a number you can defend loosely, write it down, and let the cancelling errors do their work.

The practice exercise below applies the method to a physical quantity: the mass of the air in a room. It uses *density*, which is mass per unit volume and is measured in kilograms per cubic meter (kg/m³). Water has a density of about 1,000 kg/m³.

#### Diagram: Fermi Estimate Stepper

<iframe src="../../sims/fermi-estimate-stepper/main.html" width="100%" height="582px" scrolling="no"></iframe>

[Run Fermi Estimate Stepper Fullscreen](../../sims/fermi-estimate-stepper/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Fermi Estimate Stepper</summary>
Type: microsim
**sim-id:** fermi-estimate-stepper<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** solve<br/>
**Learning Objective:** The learner will solve a Fermi estimate of the mass of air in a classroom by estimating four factors and multiplying them, with each factor within a factor of two of its reference value and the final answer within one power of ten of the reference result.

**Prerequisites:** Fermi estimate, order of magnitude, density (kg/m³), volume, unit checking (all defined in the sections above; density is defined in the section "Fermi Estimate").

**Evidence of Mastery:** The learner types an estimate for each of four factors before the reference value is shown, then types the product. A factor is correct when it lies within the accepted range in Content, which is a factor of two either way of the reference value. The product is correct when it is within ±5% of the product of the learner's own four values. The final answer is correct when its exponent is within ±1 of the reference exponent. Mastery is all four factors correct within two attempts each and a correct final answer.

**Misconceptions:** (1) A Fermi estimate needs exact facts. (2) A wrong factor must ruin the result. (3) Air has no mass.

**Instructional Rationale:** An Apply-level skill needs the learner to carry out all the steps of the method with real numbers. Committing each factor before the reference value is revealed gives practice at making a defensible guess, and the accepted ranges show that rough guesses can still produce a useful answer.

**Content:**

The question shown: "Estimate the mass of the air in a typical classroom, in kg." The mass is the product volume × density, and volume is length × width × height, so there are four factors. The learner is told the breakdown and is asked for each factor, with its unit.

| Step | Factor | Unit | Reference value | Accepted range (factor of two) | Hint shown after one wrong attempt |
|---|---|---|---|---|---|
| 1 | Classroom length | m | 10 | 5 to 20 | A classroom is about ten strides long. |
| 2 | Classroom width | m | 8 | 4 to 16 | The width is a little less than the length. |
| 3 | Classroom height | m | 3 | 1.5 to 6 | A door is about 2 m tall, and the ceiling is higher. |
| 4 | Density of air | kg/m³ | 1.2 | 0.6 to 2.4 | Water is 1,000 kg/m³, and air is about 800 times lighter. |

The reference result is 10 m × 8 m × 3 m × 1.2 kg/m³ = 288 kg, written 2.9 × 10² kg, of order 10².

**Provenance:** The room dimensions are illustrative typical values and are labeled "illustrative" in the sim. The density of air, 1.2 kg/m³, is the standard value near room temperature at sea level. The accepted ranges follow the rule in the Rules field.

**Rules:** The accepted range for each factor is from half to double its reference value, inclusive (>= half and <= double). Every input is a positive number, with these limits and units: length and width and height, minimum 0.1, maximum 100, step 0.1, in meters; density, minimum 0.01, maximum 5000, step 0.01, in kg/m³. The input boxes start empty, and Check is disabled until a value in range has been entered. The product of the learner's four values is volume (m³) times density (kg/m³), giving kg. The reference exponent is 2, since log10(288) = 2.46 rounds to 2.

**Learner Activity:**

1. The learner reads the question and the breakdown, and types an estimate for the length with its unit shown.
2. The learner presses Check. The sim shows whether the estimate is in the accepted range, and then reveals the reference value for that factor. The learner repeats this for width, height, and density.
3. The learner types the product of their own four values, in kg, and presses Check. The sim shows the product of the learner's values.
4. The sim shows the reference result of 288 kg, the learner's order of magnitude, and the reference order of magnitude, and states whether they are within one power of ten.

**Feedback:** Four factors in fixed order, two attempts each. In range: "In range: the reference is <value> <unit>." Out of range, first attempt: the Hint text for that step and the invitation to try again. Out of range, second attempt: "The reference is <value> <unit>. Any value from <low> to <high> counts as within a factor of two." Product incorrect: "Recompute: <length> × <width> × <height> × <density> = <product>." Final answer: "Your answer is of order 10^<exponent>; the reference is of order 10^2." A running count "Factors in range: n of 4" is shown.

**Starting State:** The question, the four-factor breakdown, and an empty box for the classroom length in meters, with the prompt "About how long is the room?"

**Chapter Anchors:** The chapter states the four steps of the Fermi method and that a Fermi estimate aims to be within about a factor of ten. The chapter's own worked example is the heartbeat count, which the sim does not use.
</details>

## Summary and Key Takeaways

You now have the basic toolkit of an engineer who checks. The chapter's ideas fit together as one habit: know what you are being asked, state what you are assuming, keep the units attached, and test every number against something you already trust.

- **Engineering** designs things that meet a need within limits. **Mechanical engineering** applies forces, motion, energy, heat, and materials.
- An **engineering problem** has givens, unknowns, assumptions, and constraints. Writing the assumptions down shows where to measure.
- **Professional responsibility**, **public safety**, and the **code of ethics** mean you own every number you submit, whether or not an AI produced it.
- A **physical quantity** is a number times a unit, and only quantities of the same kind can be compared or added.
- **SI base units** and **derived units** give one consistent system. Use kilograms and meters inside formulas. **US customary units** convert exactly, but a pound can mean mass or force.
- **Unit conversion** multiplies by factors equal to one and checks that the units cancel.
- **Dimensional analysis** proves some equations wrong, but it cannot prove an equation right.
- **Scientific notation** and **significant figures** keep very large and very small numbers readable and honest.
- An **order of magnitude** check catches errors of ten, a hundred, or a thousand, and a **Fermi estimate** builds that check from pieces you can guess.

!!! mascot-celebration "You Can Check an Answer Now"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now convert units, test an equation's dimensions, and make a Fermi estimate, which are three checks you can run on any AI answer. That is the foundation for the rest of the course, and you built it yourself.
