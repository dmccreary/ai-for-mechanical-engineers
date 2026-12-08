# References

## Companion Textbooks

This course uses four of the author's intelligent textbooks. This book does not
repeat what they already explain. You will find a short recap and a link there,
followed by what is specific to using and checking AI.

| Textbook | We use it for | Written for |
|---|---|---|
| McCreary, Dan. [*Learning Python*](https://dmccreary.github.io/learning-python/) | Python fundamentals | Elementary and middle school students |
| McCreary, Dan. [*Learning MicroPython*](https://dmccreary.github.io/learning-micropython/) | Programming the Pico, electronics, sensors, motors | Grades 5-12 and adult beginners |
| McCreary, Dan. [*Controlling a Robot Arm*](https://dmccreary.github.io/robot-arm/) | Robot arms, kinematics, safety, AI agents on hardware | Ages 12 and up who know Python |
| McCreary, Dan. [*3D Printing Course*](https://dmccreary.github.io/3d-printing-course/) | 3D printing, CAD, materials, design, measurement | High school students earning college credit |

Several of these start at a younger level than this course. Use them for the
mechanics of a topic, and expect this course to ask more of your calculations
and verification.

!!! warning "Before you run companion code on our lab boards"

    Our lab has both the original Pico and the Pico 2 W. Some examples were
    written for the original Pico only.

    - **Ultrasonic sensor:** a classic HC-SR04 powered from 5 V sends a 5 V echo
      signal. Always put a voltage divider between echo and the Pico pin, even
      where a lab shows a direct wire.
    - **Onboard LED:** use `Pin("LED", Pin.OUT)`. Code that uses `Pin(25)` does
      not light the LED on a Pico 2 W.
    - **Buttons:** wire the button to ground and use `Pin.PULL_UP`. Some Pico 2
      family chips can misread inputs that use `Pin.PULL_DOWN`.
    - **Motors and servos:** power them from a separate supply that shares ground
      with the Pico.

## Python

| Topic | Read | Try |
|---|---|---|
| Installing and running Python | [Running Python](https://dmccreary.github.io/learning-python/running-python/), [development tools](https://dmccreary.github.io/learning-python/chapters/28-python-dev-tools/) | &mdash; |
| Variables and numbers | [Variables and numbers](https://dmccreary.github.io/learning-python/chapters/03-variables-and-numbers/) | [Variable Memory Model](https://dmccreary.github.io/learning-python/sims/variable-memory-model/) |
| Decisions and loops | [if and else](https://dmccreary.github.io/learning-python/chapters/09-decisions-if-else/), [for loops](https://dmccreary.github.io/learning-python/chapters/07-for-loops-and-shapes/), [while loops](https://dmccreary.github.io/learning-python/chapters/10-while-loops-and-animation/) | [Code Stepper](https://dmccreary.github.io/learning-python/sims/code-stepper/) |
| Functions and modules | [Functions](https://dmccreary.github.io/learning-python/chapters/04-functions-and-objects/), [modules](https://dmccreary.github.io/learning-python/chapters/17-modules-and-random/) | [Function Call Flow](https://dmccreary.github.io/learning-python/sims/function-call-flow/) |
| Lists | [List basics](https://dmccreary.github.io/learning-python/chapters/15-lists-basics/) | [List Index Explorer](https://dmccreary.github.io/learning-python/sims/list-index-explorer/) |
| Errors and debugging | [Reading a traceback](https://dmccreary.github.io/learning-python/chapters/23-error-handling-debugging/#reading-a-traceback) | &mdash; |
| Saving data to CSV files | [CSV files](https://dmccreary.github.io/learning-python/chapters/26-file-input-output/#csv-files) | &mdash; |
| Plotting measurements | [Plotting with matplotlib](https://dmccreary.github.io/learning-python/chapters/32-data-visualization-matplotlib/) | &mdash; |
| Thonny as a Python editor | [Thonny, best for beginners](https://dmccreary.github.io/learning-python/chapters/28-python-dev-tools/#thonny-best-for-beginners) | &mdash; |
| Printing and comments | [Your first Python line](https://dmccreary.github.io/learning-python/chapters/01-welcome-to-python/#your-first-python-line-print), [writing comments](https://dmccreary.github.io/learning-python/chapters/01-welcome-to-python/#writing-comments-with) | &mdash; |
| Naming variables, integers, and floats | [Naming your variables](https://dmccreary.github.io/learning-python/chapters/03-variables-and-numbers/#naming-your-variables), [integers](https://dmccreary.github.io/learning-python/chapters/03-variables-and-numbers/#integers-whole-numbers), [floats](https://dmccreary.github.io/learning-python/chapters/03-variables-and-numbers/#floats-decimal-numbers), [what type tells you](https://dmccreary.github.io/learning-python/chapters/03-variables-and-numbers/#what-type-tells-you) | [Variable Memory Model](https://dmccreary.github.io/learning-python/sims/variable-memory-model/) |
| Comparisons and if blocks | [The if/else block](https://dmccreary.github.io/learning-python/chapters/09-decisions-if-else/#the-ifelse-block), [comparison operators](https://dmccreary.github.io/learning-python/chapters/09-decisions-if-else/#comparison-operators) | [Code Stepper](https://dmccreary.github.io/learning-python/sims/code-stepper/) |
| Loops: for, range, and while | [The for loop](https://dmccreary.github.io/learning-python/chapters/07-for-loops-and-shapes/#the-for-loop), [range](https://dmccreary.github.io/learning-python/chapters/07-for-loops-and-shapes/#understanding-range), [the while loop](https://dmccreary.github.io/learning-python/chapters/10-while-loops-and-animation/#the-while-loop), [infinite loops](https://dmccreary.github.io/learning-python/chapters/10-while-loops-and-animation/#infinite-loops-to-avoid) | [Code Stepper](https://dmccreary.github.io/learning-python/sims/code-stepper/) |
| Defining functions, return values, and docstrings | [Defining a function](https://dmccreary.github.io/learning-python/chapters/04-functions-and-objects/#defining-a-function-with-def), [return](https://dmccreary.github.io/learning-python/chapters/04-functions-and-objects/#the-return-statement), [docstrings](https://dmccreary.github.io/learning-python/chapters/04-functions-and-objects/#docstrings) | [Function Call Flow](https://dmccreary.github.io/learning-python/sims/function-call-flow/) |
| List indexing | [List indexing](https://dmccreary.github.io/learning-python/chapters/15-lists-basics/#list-indexing) | [List Index Explorer](https://dmccreary.github.io/learning-python/sims/list-index-explorer/) |
| The import statement | [The import statement](https://dmccreary.github.io/learning-python/chapters/17-modules-and-random/#the-import-statement), [from-import](https://dmccreary.github.io/learning-python/chapters/17-modules-and-random/#fromimport-grab-specific-names) | &mdash; |

## MicroPython and Electronics

| Topic | Read | Try |
|---|---|---|
| Setting up Thonny and firmware | [Thonny](https://dmccreary.github.io/learning-micropython/chapters/03-micropython-environment/#setting-up-thonny-ide), [firmware](https://dmccreary.github.io/learning-micropython/chapters/03-micropython-environment/#flashing-the-micropython-firmware) | [REPL Workflow](https://dmccreary.github.io/learning-micropython/sims/repl-workflow/) |
| Pico boards and pins | [The Pico family](https://dmccreary.github.io/learning-micropython/chapters/04-microcontrollers-hardware/#the-raspberry-pi-pico-family) | [Pinout Explorer](https://dmccreary.github.io/learning-micropython/sims/pico-pinout-explorer/) |
| Voltage limits | [3.3 V and 5 V logic](https://dmccreary.github.io/learning-micropython/chapters/04-microcontrollers-hardware/#33-v-vs-5-v-logic-levels) | &mdash; |
| Circuits, breadboards, multimeters | [Electronics fundamentals](https://dmccreary.github.io/learning-micropython/chapters/05-electronics-fundamentals/) | [Breadboard](https://dmccreary.github.io/learning-micropython/sims/breadboard/), [Ohm's Law Calculator](https://dmccreary.github.io/learning-micropython/sims/ohms-law-calculator/) |
| LEDs and buttons | [Digital input and output](https://dmccreary.github.io/learning-micropython/chapters/06-digital-io-interrupts/) | [Digital I/O Explorer](https://dmccreary.github.io/learning-micropython/sims/digital-io-explorer/) |
| Analog readings and PWM | [ADC and PWM](https://dmccreary.github.io/learning-micropython/chapters/07-analog-adc-pwm/) | [ADC Explorer](https://dmccreary.github.io/learning-micropython/sims/adc-potentiometer-explorer/) |
| Temperature and distance sensors | [Temperature and distance](https://dmccreary.github.io/learning-micropython/chapters/09-temp-distance-sensors/) | [Ultrasonic Ranging](https://dmccreary.github.io/learning-micropython/sims/ultrasonic-ranging/) |
| Speed of sound and echo timing (HC-SR04) | [HC-SR04 ultrasonic distance sensor](https://dmccreary.github.io/learning-micropython/chapters/09-temp-distance-sensors/#hc-sr04-ultrasonic-distance-sensor) | [Ultrasonic Ranging](https://dmccreary.github.io/learning-micropython/sims/ultrasonic-ranging/) |
| Accelerometers | [Motion sensing](https://dmccreary.github.io/learning-micropython/chapters/10-motion-light-sensors/#accelerometers-sensing-motion-and-tilt) | [Accelerometer Axes](https://dmccreary.github.io/learning-micropython/sims/accelerometer-axes/) |
| DC and servo motors | [Motors and servos](https://dmccreary.github.io/learning-micropython/chapters/12-motors-servos-steppers/) | [Servo PWM Explorer](https://dmccreary.github.io/learning-micropython/sims/servo-pwm-explorer/) |
| Timing without blocking | [Timers](https://dmccreary.github.io/learning-micropython/chapters/20-timers-multicore/) | [Blocking vs Non-Blocking](https://dmccreary.github.io/learning-micropython/sims/blocking-vs-nonblocking/) |
| Wi-Fi (Pico 2 W) | [Wireless and IoT](https://dmccreary.github.io/learning-micropython/chapters/19-wireless-iot/) | &mdash; |
| Hardware debugging | [Finding bugs systematically](https://dmccreary.github.io/learning-micropython/chapters/21-file-systems-debugging/#debugging-strategy-finding-bugs-systematically) | &mdash; |
| Pasting an error message and code into an assistant | [Debugging with AI](https://dmccreary.github.io/learning-micropython/chapters/22-advanced-hardware-ai/#debugging-with-ai) | &mdash; |
| AI-assisted coding on hardware | [AI as a coding partner](https://dmccreary.github.io/learning-micropython/chapters/22-advanced-hardware-ai/#ai-assisted-coding-a-new-kind-of-partner) | [Prompt Engineering Workshop](https://dmccreary.github.io/learning-micropython/sims/prompt-engineering-workshop/) |
| Prompt basics for hardware code | [Prompt engineering basics](https://dmccreary.github.io/learning-micropython/chapters/22-advanced-hardware-ai/#prompt-engineering-basics) | [Prompt Engineering Workshop](https://dmccreary.github.io/learning-micropython/sims/prompt-engineering-workshop/) |

## Robot Arms

| Topic | Read | Try |
|---|---|---|
| Parts of a robot arm | [Anatomy of a robot arm](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/) | [Part Identifier](https://dmccreary.github.io/robot-arm/sims/robot-arm-part-identifier/) |
| Degrees of freedom and reach | [Degrees of freedom](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/#degrees-of-freedom) | [DOF Counter](https://dmccreary.github.io/robot-arm/sims/degrees-of-freedom-counter/), [Two-Link Workspace](https://dmccreary.github.io/robot-arm/sims/two-link-workspace-explorer/) |
| Accuracy and repeatability | [Arm specifications](https://dmccreary.github.io/robot-arm/chapters/02-anatomy-of-a-robot-arm/#specifications-payload-repeatability-and-accuracy) | [Accuracy Targets](https://dmccreary.github.io/robot-arm/sims/accuracy-repeatability-targets/) |
| Motor power and fusing | [Electricity, power, and safety](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/) | [Power Budget Sizer](https://dmccreary.github.io/robot-arm/sims/power-budget-sizer/) |
| Robot safety and emergency stops | [Robot safety](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#robot-safety), [emergency stop](https://dmccreary.github.io/robot-arm/chapters/03-electricity-power-and-safety/#emergency-stop) | [Hazard Spotter](https://dmccreary.github.io/robot-arm/sims/workcell-hazard-spotter/) |
| Torque, gears, and servos | [Gears and torque](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#gears-and-torque), [servo motors](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#servo-motors) | [Gear Ratio Explorer](https://dmccreary.github.io/robot-arm/sims/gear-ratio-explorer/), [Joint Limit Chooser](https://dmccreary.github.io/robot-arm/sims/joint-limit-chooser/) |
| Smooth motion | [Moving the arm](https://dmccreary.github.io/robot-arm/chapters/11-moving-the-arm/) | [Motion Profile Calculator](https://dmccreary.github.io/robot-arm/sims/trapezoid-profile-calculator/) |
| Forward and inverse kinematics | [Forward kinematics](https://dmccreary.github.io/robot-arm/chapters/12-kinematics/#forward-kinematics), [inverse kinematics](https://dmccreary.github.io/robot-arm/chapters/12-kinematics/#inverse-kinematics) | [Target Classifier](https://dmccreary.github.io/robot-arm/sims/ik-target-classifier/) |
| AI agents that move hardware | [Agents and tools](https://dmccreary.github.io/robot-arm/chapters/15-agents-and-openclaw-skills/#language-models-and-agents), [layers of safety](https://dmccreary.github.io/robot-arm/chapters/17-agent-safety-and-evaluation/#layers-of-safety) | [Plan Checker](https://dmccreary.github.io/robot-arm/sims/plan-checker/) |
| Our two lab arms: Feetech and Hiwonder kits | [The Hiwonder SO-ARM101 kit](https://dmccreary.github.io/robot-arm/appendices/hiwonder/#the-two-kits-side-by-side) | [Side-by-side MicroSim](https://dmccreary.github.io/robot-arm/appendices/hiwonder/#the-two-kits-side-by-side) |
| Mixing power supplies between arms | [Power: the difference that can destroy a servo](https://dmccreary.github.io/robot-arm/appendices/hiwonder/#power-the-difference-that-can-destroy-a-servo) | &mdash; |
| Practice labs before a full arm | [Hands-on labs (in development)](https://dmccreary.github.io/robot-arm/labs/) | &mdash; |

## 3D Printing, CAD, and Design

| Topic | Read | Try |
|---|---|---|
| Engineering design process | [The design process](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#why-engineers-need-a-process), [the iteration cycle](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#the-iteration-cycle) | [Iteration Cycle Simulator](https://dmccreary.github.io/3d-printing-course/sims/iteration-cycle-simulator/) |
| Defining a problem | [Step 1: Define the problem](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-1-define-the-problem) | &mdash; |
| Requirements, desires, and specifications | [Design specifications](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-4-design-specifications) | &mdash; |
| Ideation and sketching | [Ideation and sketching](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-3-ideation-and-sketching) | [Ideation Sketch Canvas](https://dmccreary.github.io/3d-printing-course/sims/ideation-sketch-canvas/) |
| Choosing between concepts | [Concept selection](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-5-concept-selection) | [Decision Matrix](https://dmccreary.github.io/3d-printing-course/sims/concept-selection-matrix/) |
| Prototyping and testing | [Prototyping](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#step-6-prototyping), [testing and validation](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#testing-and-validation) | &mdash; |
| Engineering notebook | [The engineering notebook](https://dmccreary.github.io/3d-printing-course/chapters/03-engineering-design-process/#the-engineering-notebook) | [Notebook Page Anatomy](https://dmccreary.github.io/3d-printing-course/sims/notebook-page-anatomy/) |
| Computer-aided design | [CAD and modeling](https://dmccreary.github.io/3d-printing-course/chapters/04-cad-and-modeling/), [parametric modeling](https://dmccreary.github.io/3d-printing-course/chapters/04-cad-and-modeling/#parametric-modeling) | [Sketch Constraint States](https://dmccreary.github.io/3d-printing-course/sims/sketch-constraint-explorer/) |
| AI inside CAD tools | [AI-assisted CAD](https://dmccreary.github.io/3d-printing-course/chapters/04-cad-and-modeling/#ai-assisted-cad) | &mdash; |
| Material properties and data sheets | [Mechanical properties](https://dmccreary.github.io/3d-printing-course/chapters/06-materials-science/#mechanical-properties-that-matter), [reading a data sheet](https://dmccreary.github.io/3d-printing-course/chapters/06-materials-science/#reading-a-material-data-sheet) | [Material Data Sheet Explorer](https://dmccreary.github.io/3d-printing-course/sims/material-data-sheet-explorer/) |
| File formats and meshes | [File formats and mesh](https://dmccreary.github.io/3d-printing-course/chapters/05-file-formats-and-mesh/) | &mdash; |
| Slicing and printer settings | [Slicing and toolpaths](https://dmccreary.github.io/3d-printing-course/chapters/07-slicing-and-toolpaths/) | [Slicer Pipeline Overview](https://dmccreary.github.io/3d-printing-course/sims/slicer-pipeline-overview/) |
| Printer hardware | [FDM printer hardware](https://dmccreary.github.io/3d-printing-course/chapters/08-fdm-printer-hardware/) | [Printer Anatomy Explorer](https://dmccreary.github.io/3d-printing-course/sims/fdm-printer-anatomy-explorer/) |
| 3D printing safety | [Workshop safety](https://dmccreary.github.io/3d-printing-course/chapters/09-safety-ethics-sustainability/#workshop-safety-the-foundation-of-every-session) | [Print Session Safety Checklist](https://dmccreary.github.io/3d-printing-course/sims/print-session-safety-checklist/) |
| Intellectual property and licenses | [Intellectual property](https://dmccreary.github.io/3d-printing-course/chapters/09-safety-ethics-sustainability/#intellectual-property-in-3d-printing), [open licensing](https://dmccreary.github.io/3d-printing-course/chapters/09-safety-ethics-sustainability/#open-source-and-creative-commons-licensing) | &mdash; |
| Design for manufacturing | [Design for additive manufacturing](https://dmccreary.github.io/3d-printing-course/chapters/11-dfam-and-metrology/#what-is-dfam-and-why-does-it-matter) | [DfAM Rules Explorer](https://dmccreary.github.io/3d-printing-course/sims/dfam-rules-explorer/) |
| Tolerances, calipers, and calibration parts | [Hole tolerances](https://dmccreary.github.io/3d-printing-course/chapters/11-dfam-and-metrology/#wall-thickness-rules-and-hole-tolerances), [metrology and calipers](https://dmccreary.github.io/3d-printing-course/chapters/11-dfam-and-metrology/#measuring-what-you-made-introduction-to-metrology) | [Calibration and Measurement](https://dmccreary.github.io/3d-printing-course/sims/calibration-measurement-sim/) |
| Failed prints | [Troubleshooting and post-processing](https://dmccreary.github.io/3d-printing-course/chapters/12-troubleshooting-and-postprocessing/) | [Failure Diagnosis Tree](https://dmccreary.github.io/3d-printing-course/sims/fdm-failure-diagnosis/) |
| AI in additive manufacturing | [AI and machine learning](https://dmccreary.github.io/3d-printing-course/chapters/15-ai-and-machine-learning/), [hallucination risks](https://dmccreary.github.io/3d-printing-course/chapters/15-ai-and-machine-learning/#ai-hallucination-risks) | [AI in AM Pipeline](https://dmccreary.github.io/3d-printing-course/sims/ai-in-am-pipeline/) |
