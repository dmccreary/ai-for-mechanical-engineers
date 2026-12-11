---
title: "Raspberry Pi Pico and MicroPython"
description: "Meet the Raspberry Pi Pico and Pico 2 W, run MicroPython in Thonny, and use pins, analog readings, PWM, timing, and files, while checking AI-written Pico code for outdated or board-specific mistakes."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 17:30:07"
version: 1.11
---

# Raspberry Pi Pico and MicroPython

## Summary

This chapter introduces the Raspberry Pi Pico and Pico 2 W and how they differ, then teaches MicroPython for digital output and input, analog readings, PWM, I2C, timing, and file writing. After it, students can run a first program on either board and recognize outdated advice.

## Concepts Covered

This chapter covers the following 25 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Microcontroller | 173 |
| Raspberry Pi Pico | 84 |
| MicroPython | 88 |
| Raspberry Pi Pico 2 W | 6 |
| REPL | 20 |
| Main Program File | 19 |
| Board Differences | 5 |
| Machine Module | 66 |
| File Writing on the Pico | 17 |
| MicroPython Firmware | 1 |
| Time Delay | 6 |
| Wi-Fi on Pico 2 W | 1 |
| Millisecond Timing | 4 |
| Outdated Pico Advice | 1 |
| Pinout Diagram | 77 |
| GPIO Pin | 76 |
| Digital Output | 55 |
| Analog-to-Digital Converter | 4 |
| I2C Bus | 2 |
| Onboard LED | 1 |
| Digital Input | 3 |
| ADC Reading Conversion | 2 |
| Pulse Width Modulation | 15 |
| Pull-Up Resistor Setting | 2 |
| Switch Debouncing | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 1: Engineering, Units, and Estimation](../01-engineering-units-estimation/index.md)
- [Chapter 2: How AI Assistants Work and Where They Fail](../02-how-ai-assistants-work/index.md)
- [Chapter 4: Context, Privacy, and Prompt Iteration](../04-context-privacy-iteration/index.md)
- [Chapter 5: Verifying AI Output](../05-verifying-ai-output/index.md)
- [Chapter 7: Python Fundamentals with Thonny](../07-python-fundamentals/index.md)
- [Chapter 8: Errors, AI-Generated Code, and Debugging](../08-errors-ai-code-debugging/index.md)

!!! mascot-welcome "Make a Pin Do Something You Predicted"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    By the end of this chapter a few lines of your own code will light an LED, read a button and a knob, and dim a light on command, on either Pico board in the lab. Until now your programs only printed numbers. Now they push on the real world, so we will predict, run, and then measure. Trust, then measure!

[Chapter 7](../07-python-fundamentals/index.md) taught you to run Python on a laptop, and [Chapter 8](../08-errors-ai-code-debugging/index.md) taught you to test code you did not write. The last question on Chapter 8's review checklist was "What can it move or switch on?" This chapter is where that question gets real. The program leaves the laptop and runs on a small board whose pins can light an LED today and drive a robot arm joint in Chapter 16.

The course loop still applies: predict, ask, check, measure, explain. An assistant can write Pico code in seconds, but it often writes code for the wrong board or for an older version of MicroPython. So this chapter does two jobs. It teaches the hardware and the code that you will use in every lab from here on, and it teaches you which parts of an assistant's Pico advice to distrust.

We do not teach the Pico from scratch here. The companion book [*Learning MicroPython*](https://dmccreary.github.io/learning-micropython/) covers each topic with diagrams and interactive MicroSims, and each section below links to its matching part. That book starts at a younger level and was written first for the original Pico, so use it for the mechanics. Where it differs from the lab rules in this chapter, the chapter wins. Each section gives a short recap, then the part that is ours: which board, what to check, and what to measure.

One honest note about the listings. They use only long-established MicroPython calls, and the arithmetic in them was checked on a laptop. The text says what you should expect to see, but those are predictions from the documentation, not recordings from a board. Your board is the judge. If it disagrees with the text, write down the board name and what you saw, then use the debugging habits from Chapter 8.

## The Boards

### Microcontroller

A **microcontroller** is a complete small computer on one chip: a processor, memory, and input and output pins. It is built to run one program that senses something and controls something. A **microcontroller board** adds the parts needed to use the chip, such as a USB connector, a power regulator, and a row of pins you can wire to.

You already use dozens of microcontrollers. They sit in a microwave, a car's window switch, and a 3D printer's control board. In a robot arm, one reads the joint angles, decides what to do, and sends a pulse to each servo. The table compares a microcontroller board with the laptop you have used so far.

| | Laptop | Microcontroller board (original Pico) |
|---|---|---|
| Operating system | Yes, running many programs at once | None. Your program owns the processor |
| Memory for running programs | Billions of bytes | About 264 thousand bytes (264 KB, typical) |
| Storage | A drive of hundreds of gigabytes | About 2 MB of flash memory on the board |
| Connections to the world | USB ports, a screen | 26 pins you can wire to LEDs, buttons, and sensors |
| Cost | Hundreds of dollars | A few dollars |
| Timing | Other programs interrupt yours | Predictable, because nothing else runs |

The companion book describes the idea in [What Is a Microcontroller?](https://dmccreary.github.io/learning-micropython/chapters/04-microcontrollers-hardware/#what-is-a-microcontroller). The row that matters most for engineers is the last one. Your program is the only thing running, so a pulse can be timed to a fraction of a millisecond. That is why a board this small can hold a servo steady.

**Worked example.** A hobby servo expects a new pulse about every 20 ms. How much work can the processor do between two pulses? The Pico's processor runs at about 125 MHz in its default MicroPython setup (check this on your own board in the REPL section below). That is 125 000 000 clock cycles per second, so

\[ 0.020\ \text{s} \times 125\,000\,000\ \text{cycles/s} = 2\,500\,000\ \text{cycles} \]

Two and a half million cycles fit between pulses. A single line of MicroPython takes many cycles, but the processor still has time to read a sensor, do a calculation, and update the pulse before the next one is due. Mechanical parts are slow by comparison: a servo takes tenths of a second to swing. Estimates like this one tell you early whether a job fits on a microcontroller.

!!! mascot-thinking "No Operating System, No Safety Net"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A laptop will close a frozen program for you. A microcontroller will not: if your loop never ends, or you leave a pin HIGH, the board keeps doing exactly that until you intervene. So ask "what is every pin doing right now?" before you run anything.

### Raspberry Pi Pico

The **Raspberry Pi Pico** is a small, inexpensive microcontroller board built around the RP2040 chip, which Raspberry Pi designed. The chip is the RP2040. The board, the Pico, adds a flash memory chip, a power regulator, a USB connector, an LED, and two rows of 20 pins.

These are the typical specifications of the original Pico. Confirm them against the data sheet before you rely on any single number.

| Feature | Original Pico (RP2040) |
|---|---|
| Processor | Two Arm Cortex-M0+ cores, up to 133 MHz |
| Memory for running programs (RAM) | 264 KB |
| Program and file storage (flash) | 2 MB |
| Pins on the header | 40 in total, of which 26 are GPIO pins |
| Analog input pins | 3 (more on this in the ADC section) |
| Wireless | None |

The companion book introduces the board in [The Raspberry Pi Pico family](https://dmccreary.github.io/learning-micropython/chapters/04-microcontrollers-hardware/#the-raspberry-pi-pico-family). Three physical parts matter on the first day. The **USB connector** carries power, your program, and its printed output. The **BOOTSEL button** is used only when installing the MicroPython firmware, described below. The **onboard LED** is a small light you can control from code. It is the safest first output, because it needs no wiring.

**Worked example.** Does a project fit on a Pico? Take the two-joint arm prototype you will build in Chapter 16. List what it needs and count pins.

| Part | Pin type | Pins used |
|---|---|---|
| Two servo signal wires | PWM output | 2 |
| Two potentiometers that read the joint angles | Analog input | 2 |
| One start button | Digital input | 1 |
| One status LED | Digital output | 1 |
| One distance sensor with trigger and echo | One output and one input | 2 |
| Total | | 8 pins of 26 |

The plan uses 8 of the 26 GPIO pins, so it fits with room to spare. The analog inputs are the tight spot: the header offers only 3, and this plan uses 2. That is the kind of check to do before you wire, and the kind of constraint to give an assistant in your prompt.

### Raspberry Pi Pico 2 W

The **Raspberry Pi Pico 2 W** is the newer board in the lab. It is built around the RP2350 chip, adds a wireless chip for Wi-Fi and Bluetooth, and keeps the same 40-pin header layout as the original Pico. The "W" stands for wireless. As a typical comparison, it has about twice the RAM (520 KB) and twice the flash (4 MB) of the original Pico, and a faster maximum clock (up to 150 MHz). Confirm these against the data sheet.

Most of the course code runs unchanged on both boards. The differences that matter show up in a few places, listed in the next section.

**Worked example.** Compare the two boards with a prediction and a measurement. The total RAM figures give a ratio of \( 520 / 264 \approx 1.97 \), so the Pico 2 W has close to twice as much. But MicroPython uses part of the RAM for itself. Predict whether the free memory your program sees is exactly in that ratio. Then run this in the REPL on each board and write both numbers in your notes, labeled with the board name.

```python
import gc
print(gc.mem_free())
```

Expect each number to be smaller than the board's total RAM, and expect the Pico 2 W to report more. We have not recorded your boards' values here. The ratio you measure may not be exactly 1.97, and a reasoned guess about why is a good lab report sentence.

### Board Differences

**Board differences** are the facts that change from one Pico board to another and can make the same code behave differently. Knowing them is the single most useful defense against bad AI advice about the Pico, because an assistant's answer is often correct for one board and wrong for the other.

| Item | Original Pico (RP2040) | Pico 2 W (RP2350) | What to do |
|---|---|---|---|
| Chip | RP2040 | RP2350 | Name the chip or board in every prompt |
| RAM | 264 KB | 520 KB (typical) | Do not assume a large data list fits |
| Wireless | None | Wi-Fi and Bluetooth | Wireless code runs only on a W board |
| Firmware file | One file for this board | A different file for this board | Install the file made for your board |
| Onboard LED | Reachable as `Pin("LED")` | Reachable as `Pin("LED")` | Never use `Pin(25)` |
| Button input | `PULL_UP` works | `PULL_UP` works | Wire to ground and use `PULL_UP` only |
| Header layout | 40 pins | Same 40-pin layout | The pin tables in this chapter apply to both |

**Worked example.** Naming the board is not optional in this course, in every prompt and every lab report. Compare two requests.

```text
Write MicroPython to blink an LED.
```

```text
I am using a Raspberry Pi Pico 2 W (RP2350) running MicroPython,
programmed in Thonny. Write a program that blinks the onboard LED once
per second. Explain each line.
```

The first request leaves the assistant to guess the board. It will probably guess the original Pico, which was in far more of its training text, and may hand you a line that works there but not on a Pico 2 W. The second request names the board, so any difference can be checked against it. A lab report should do the same: write "Pico 2 W, MicroPython v..." (the version comes from the firmware section below) at the top of every result, so that a reader knows which board produced it.

## Running MicroPython

### MicroPython

**MicroPython** is a version of the Python 3 language, cut down to fit on a microcontroller and extended with tools for hardware. It reads like the Python you used in Chapter 7: the same `if`, `for`, `while`, `def`, lists, and `print`. The companion book gives the background in [What Is MicroPython?](https://dmccreary.github.io/learning-micropython/chapters/03-micropython-environment/#what-is-micropython) and shows how to select the board in Thonny in [Setting up Thonny](https://dmccreary.github.io/learning-micropython/chapters/03-micropython-environment/#setting-up-thonny-ide).

The core is shared, but the two environments are not the same. Check the table before you trust any code you did not write.

| | Python 3 on your laptop | MicroPython on a Pico |
|---|---|---|
| Where it runs | Your computer | The board |
| Hardware control | None built in | The `machine` module for pins and timers |
| Libraries | Very many, such as matplotlib | A smaller standard library; the large ones are missing |
| Memory | Plenty | Small; a big list can raise a memory error |
| Time functions | `time.sleep` | `time.sleep`, plus extras like `time.sleep_ms` and `time.ticks_ms` |
| Output of `print` | The Shell | The Thonny Shell, sent over the USB cable |
| Start | You press Run | You press Run, or the board starts `main.py` by itself |

In Thonny, the interpreter shown at the bottom right chooses which of the two columns your code runs in. If it says "Local Python 3", the code runs on the laptop. If it says MicroPython with the Pico's name, the code goes to the board. A very common first mistake is to run board code in the wrong one.

**Worked example.** Predict what happens when you run each program with Thonny set to *Local Python 3* on your laptop, and then set to the Pico.

```python
from machine import Pin
print("hello")
```

```python
import time
time.sleep_ms(10)
print("done")
```

On the laptop the first program fails before it prints anything, with `ModuleNotFoundError: No module named 'machine'`, because the `machine` module exists only on the board. The second fails with `AttributeError: module 'time' has no attribute 'sleep_ms'`, because `sleep_ms` is a MicroPython addition. On the board, both programs run and print their text. The exact wording of the error messages may differ with your Python version, as Chapter 8 warned.

This is the reverse of an **invented library function** from Chapter 8. Here the function is real, but only on the board. When an assistant's code fails on one side and works on the other, check which interpreter is selected before you blame the code.

### MicroPython Firmware

The **MicroPython firmware** is the program stored in the board's flash memory that contains the MicroPython interpreter and its built-in modules. A new Pico does not have it. You install it once by copying a `.uf2` file onto the board while it is in boot mode, which you enter by holding the BOOTSEL button while plugging in the USB cable. The board then appears as a drive, and you drop the file onto it.

The firmware file is made for one specific board. The original Pico and the Pico 2 W each have their own download page on the MicroPython site, [RPI_PICO](https://micropython.org/download/RPI_PICO/) and [RPI_PICO2_W](https://micropython.org/download/RPI_PICO2_W/). Choose the page for your exact board. The companion book walks through the steps in [Flashing the MicroPython firmware](https://dmccreary.github.io/learning-micropython/chapters/03-micropython-environment/#flashing-the-micropython-firmware), but its download link is for the original Pico, so use the right page for yours. To see which firmware a board holds, run this in the REPL (the next section). It prints the firmware version and a machine name that identifies the board.

```python
import os
print(os.uname())
```

Copy that line into your lab report. It is the most reliable answer to "which board and which firmware?".

### REPL

The **REPL** (read, evaluate, print, loop) is a prompt on the board where you type one line of MicroPython and the board runs it at once. In Thonny, connect the board, and the Shell shows the prompt `>>>`. You type a line, press Enter, and the answer appears. Then the prompt returns, ready for the next line. The companion book explains the loop in [The MicroPython REPL](https://dmccreary.github.io/learning-micropython/chapters/03-micropython-environment/#the-micropython-repl-interactive-mode) and has a MicroSim, [REPL Workflow](https://dmccreary.github.io/learning-micropython/sims/repl-workflow/).

The REPL is your best tool for testing an assistant's claim, because it answers in one second without a saved file. If a program is running and you want to stop it, press the red Stop button in Thonny, or Ctrl+C in the Shell. The board stays connected and the prompt returns.

**Worked example.** Run these lines, predicting each result first.

```text
>>> 2 + 2
>>> import machine
>>> machine.freq()
>>> "delay" in dir(machine)
```

The first line gives `4`. The second gives nothing, which means the import worked. The third prints the processor clock in hertz. The documented default for the original Pico is 125 MHz, so expect `125000000`, and for the Pico 2 W we expect `150000000`; write down what your board prints. From 125 MHz, one clock cycle lasts \( 1 / (125 \times 10^{6}\ \text{Hz}) = 8 \) ns. The fourth line asks whether the `machine` module has anything called `delay`. It should print `False`, because no such function exists, though assistants invent it often.

!!! mascot-tip "Ask the Board, Not the Chat"
    ![Gage tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    When an assistant names a function, type `dir(machine)` or `dir(time)` in the REPL and look for the name in the list. A name that is not there is invented, and you learned that in a few seconds.

### Main Program File

The **main program file** is the file named `main.py` in the board's flash memory. When the board starts, after power-up or a reset, MicroPython runs `boot.py` if it exists and then runs `main.py`. This is how a Pico runs a program with no computer attached. If you press the Run button in Thonny instead, the program stays on your laptop and the board runs it once, and nothing stays on the board.

The companion book describes the startup files in [boot.py and main.py](https://dmccreary.github.io/learning-micropython/chapters/03-micropython-environment/#bootpy-and-mainpy-startup-files). To save a program as `main.py` in Thonny, choose Save as and pick the MicroPython device as the location, then type `main.py` as the file name. The wording of the dialog varies a little between Thonny versions.

**Worked example.** Turn the blink program from the Time Delay section below into a standalone device. Save it to the board as `main.py`. Unplug the USB cable from your laptop, plug it into a USB charger or a power bank, and predict what happens. The program should start by itself and the LED should blink with no laptop, because the file is in the board's flash. To stop it, plug the board back into the laptop and press Stop in Thonny.

Be careful with this feature. A `main.py` starts whether or not you are ready. During development, run your code with the Run button, so nothing is left on the board that starts on its own. Do not save a `main.py` that moves a servo or any arm joint until you have done the safety steps of Chapter 16. If a `main.py` ever keeps a board busy and Thonny cannot take control, press Stop a few times and then delete or rename the file from Thonny's Files view.

### Machine Module

The **machine module** is the part of MicroPython that gives your program control over the board's hardware. It is built into the firmware. You import it, and it hands you tools such as a pin, an analog reader, or a pulse generator. Every hardware program in this book begins with an import from it.

Each tool in the module is a *class*, which is a recipe for making an object that stands for one piece of hardware. When you write `Pin(15, Pin.OUT)`, you make a `Pin` object that stands for GPIO 15 set as an output. The object then has methods, which are actions you can call on it, such as `.value(1)`. You will see this pattern in every section below. The companion book introduces it in [The machine.Pin class](https://dmccreary.github.io/learning-micropython/chapters/06-digital-io-interrupts/#the-machinepin-class).

| Tool in `machine` | What it does | Taught in |
|---|---|---|
| `Pin` | Sets one pin as an input or an output and reads or writes it | Digital Output and Digital Input below |
| `ADC` | Reads a voltage on an analog pin as a number | Analog-to-Digital Converter below |
| `PWM` | Produces a pulse train with an adjustable duty cycle | Pulse Width Modulation below |
| `I2C` | Talks to sensors and displays over two wires | I2C Bus below |
| `freq()` | Reports the processor clock | REPL above |

Two import styles are common, and both work. `import machine` followed by `machine.Pin(15, machine.Pin.OUT)` is longer but shows where each name comes from. `from machine import Pin` followed by `Pin(15, Pin.OUT)` is shorter. This book uses the second.

**Worked example.** Read the three lines below as the board does. First, here is what they do. The first line brings the `Pin` tool into your program. The second makes an object named `led` that stands for the board's own LED, set as an output. The third sets that output HIGH, which turns the LED on.

```python
from machine import Pin
led = Pin("LED", Pin.OUT)
led.value(1)
```

Now run them one line at a time in the REPL. Predict the result of each line first. Nothing visible should happen after the first two lines, and the LED should light after the third. Then enter `led.value(0)` to turn it off. The same lines work on both lab boards. If an assistant ever gives you `machine.Pin.digitalWrite(...)`, an Arduino-style name, check `dir(machine.Pin)` first. It will not be there.

## Pins and Digital Signals

### Pinout Diagram

A **pinout diagram** is a drawing of a board that labels each pin with its position, its name, and the special jobs it can do. You need one because the Pico's 40 pins have two different numbers, and your code uses the one that is not printed next to the pin.

The first number is the **physical pin number**, 1 to 40, counting down the left side and up the right side when the board is held with the USB connector at the top. The second is the **GP number**, such as GP15, which is the chip's name for that pin. Your code uses the GP number: `Pin(15)` means GP15, which is physical pin 20. The companion book shows the same map in its [Pinout Diagram](https://dmccreary.github.io/learning-micropython/chapters/06-digital-io-interrupts/#pinout-diagram) section and as a MicroSim, [Pico Pinout Explorer](https://dmccreary.github.io/learning-micropython/sims/pico-pinout-explorer/), so you can click each pin. Use that MicroSim to learn the layout. The table below is the same map in text, laid out as the board is, with the USB connector at the top.

| Left pin | Left label | Right label | Right pin |
|---|---|---|---|
| 1 | GP0 | VBUS (5 V from USB) | 40 |
| 2 | GP1 | VSYS (power input) | 39 |
| 3 | GND | GND | 38 |
| 4 | GP2 | 3V3_EN (regulator enable) | 37 |
| 5 | GP3 | 3V3(OUT) (3.3 V supply) | 36 |
| 6 | GP4 | ADC_VREF (ADC reference) | 35 |
| 7 | GP5 | GP28 (ADC2) | 34 |
| 8 | GND | AGND (analog ground) | 33 |
| 9 | GP6 | GP27 (ADC1) | 32 |
| 10 | GP7 | GP26 (ADC0) | 31 |
| 11 | GP8 | RUN (reset) | 30 |
| 12 | GP9 | GP22 | 29 |
| 13 | GND | GND | 28 |
| 14 | GP10 | GP21 | 27 |
| 15 | GP11 | GP20 | 26 |
| 16 | GP12 | GP19 | 25 |
| 17 | GP13 | GP18 | 24 |
| 18 | GND | GND | 23 |
| 19 | GP14 | GP17 | 22 |
| 20 | GP15 | GP16 | 21 |

We built this table from the Pico's published pin layout and cross-checked it against the companion book's pin data. For the Pico 2 W, check it against Raspberry Pi's data sheet before wiring. The header layout is the same, but treat the data sheet as the final authority.

!!! mascot-thinking "A GP Number Is a Name, Not a Place"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    Think of GP15 as a person's name and pin 20 as their seat. Your code calls people by name, and your fingers find them by seat. When code and wiring disagree, the first check is always "which name sits in that seat?".

**Worked example.** Check the table by counting. The header has 40 pins. The GP labels run from GP0 to GP22 (23 pins) and then GP26, GP27, and GP28 (3 pins), so there are 26 GPIO pins. The ground pins are 3, 8, 13, 18, 23, 28, 33 (analog ground), and 38, so there are 8. The remaining pins are RUN, ADC_VREF, 3V3(OUT), 3V3_EN, VSYS, and VBUS, so there are 6. The total is \( 26 + 8 + 6 = 40 \), which matches.

Now use the table to plan a wiring. A button on GP14 uses pin 19, and the ground pin right beside it is pin 18. An LED on GP15 uses pin 20. A potentiometer needs 3.3 V, ground, and an analog pin. Pins 36 (3V3(OUT)), 33 (AGND), and 31 (GP26) are close to each other, and GP26 is one of the three analog pins. If you had read "pin 15" and wired to physical pin 15, you would have wired GP11, which is a different pin. The code `Pin(15)` would then drive nothing you connected.

### GPIO Pin

A **GPIO pin** (general-purpose input/output pin) is a pin whose job your program chooses. You set it as an output to switch something, or as an input to read something. The companion book describes the idea in [GPIO pins](https://dmccreary.github.io/learning-micropython/chapters/04-microcontrollers-hardware/#gpio-pins-the-picos-interface-to-the-world). Some GPIO pins can also do special jobs, such as analog reading, PWM output, or I2C communication, and you choose those by the code you write.

A GPIO pin carries a *signal*, not *power*. It is a very small switch. Its logic levels are 3.3 V for HIGH and about 0 V for LOW, and it can supply only a few milliamps. That one fact leads to three rules for every wire you attach to a pin.

1. **Only 3.3 V and 0 V signals go on a GPIO pin.** Never connect a 5 V signal to one. A sensor powered from 5 V may produce a 5 V output, and that can damage the board. The companion book explains the limit in [3.3 V vs 5 V logic levels](https://dmccreary.github.io/learning-micropython/chapters/04-microcontrollers-hardware/#33-v-vs-5-v-logic-levels).
2. **Never power a motor or servo from a GPIO pin, or from the board's own USB supply.** They draw far more current than a pin can give. Give them a separate supply, and join the supply's ground to a Pico GND pin so the signal has a common reference.
3. **Connect the grounds, and change wires only when the board is unplugged.** An unplugged board cannot be damaged by a wire that slips.

The **HC-SR04** is a common ultrasonic distance sensor. You will use it in Chapter 12. Powered from 5 V, it puts a 5 V signal on its echo wire, so that wire needs a voltage divider before it reaches a GPIO pin. A voltage divider is a pair of resistors that reduces a voltage, and Chapter 11 explains how to compute one. For now, the rule is that the sensor's echo wire never connects straight to a pin.

!!! mascot-warning "Five Volts Can Kill a Pin"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    VBUS (pin 40) carries 5 V and 3V3(OUT) (pin 36) carries 3.3 V, and a wrong jumper puts the 5 V where a signal belongs. Read the pin label in the table before every wire, and when a part's output voltage is in doubt, measure it with a multimeter before you connect the signal wire.

**Worked example.** An LED draws current from a GPIO pin, so how much? With the pin HIGH at 3.3 V, a red LED dropping about 2.0 V (typical; check your LED's data sheet), and a 330 Ω resistor in series, the resistor sees the difference. Ohm's law gives

\[ I = \frac{3.3\ \text{V} - 2.0\ \text{V}}{330\ \Omega} = \frac{1.3\ \text{V}}{330\ \Omega} \approx 3.9\ \text{mA} \]

That is a few milliamps, which a pin can supply. Without the resistor, nothing limits the current, and the pin or the LED may be damaged. Chapter 11 explains the calculation and why this resistor value is a safe choice. Until then, use 330 Ω for any LED on a Pico pin.

### Digital Output

A **digital output** is a pin your program drives to one of two states: HIGH, about 3.3 V, or LOW, about 0 V. You create it by telling MicroPython the pin number and that the pin is an output. Then `.value(1)` makes it HIGH and `.value(0)` makes it LOW. The companion book covers this in [Your first LED blink program](https://dmccreary.github.io/learning-micropython/chapters/06-digital-io-interrupts/#your-first-led-blink-program) and has a MicroSim, [Digital I/O Explorer](https://dmccreary.github.io/learning-micropython/sims/digital-io-explorer/).

The methods you will use are these.

| Call | Effect | Pin voltage |
|---|---|---|
| `led.value(1)` or `led.on()` | Drives the pin HIGH | About 3.3 V |
| `led.value(0)` or `led.off()` | Drives the pin LOW | About 0 V |
| `led.toggle()` | Flips the pin to the other state | Switches between the two |
| `led.value()` | Reads the pin's current state | Returns 1 or 0 |

An output that is HIGH when the thing is "on" is called *active high*. An LED wired from the pin through a resistor to ground is active high.

**Worked example.** Light an external LED from GP15, and check it with a meter. Wire it with the board unplugged. Connect pin 20 (GP15) to one end of a 330 Ω resistor. Connect the other end of the resistor to the long leg of the LED (the anode). Connect the LED's short leg (the cathode) to a ground pin, such as pin 18. If the LED goes in backwards, it simply stays dark.

```python
from machine import Pin

led = Pin(15, Pin.OUT)
led.value(1)
```

Predict first: the LED lights, and a multimeter between pin 20 and ground reads about 3.3 V. Then run the program and measure. Then add `led.value(0)` and predict the new reading, about 0 V. Finally, measure the voltage across the resistor while the LED is lit. The calculation in the GPIO Pin section predicts about 1.3 V (that is, \( 3.3 - 2.0 \)), but your LED's own voltage drop may differ, and the gap between prediction and measurement is the most interesting result in this exercise.

### Onboard LED

The **onboard LED** is the small light built into the Pico board. You control it like any other digital output, but you reach it by the name `"LED"` instead of a pin number:

```python
from machine import Pin
led = Pin("LED", Pin.OUT)
```

This is the form to use in this course. On the original Pico the LED is wired to GP25, so `Pin(25)` happens to work there. On the Pico 2 W the LED is wired to the wireless chip, not to a GPIO pin you can reach, so `Pin(25)` does not light it. The name `"LED"` selects the correct connection on both boards.

!!! mascot-warning "Pin(25) Is Old Advice"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    Much of the Pico code on the web, and many assistant answers, light the LED with `Pin(25, Pin.OUT)`, which works only on the original Pico. If a program runs with no error but the LED stays dark on a Pico 2 W, change that line to `Pin("LED", Pin.OUT)`.

### Time Delay

A **time delay** is a pause in your program, made with `time.sleep()`, which takes a number of seconds. MicroPython also has `time.sleep_ms()` for milliseconds and `time.sleep_us()` for microseconds. While the program sleeps, it does nothing else. Programmers call this *blocking*. The companion book explains why this matters in [blocking vs non-blocking code](https://dmccreary.github.io/learning-micropython/chapters/20-timers-multicore/#the-problem-blocking-vs-non-blocking-code).

The program below blinks the onboard LED. It first brings in the `Pin` tool and the `time` module. It then makes the LED object. The `while True:` loop repeats forever: it turns the LED on, waits half a second, turns it off, and waits another half second. Stop it with the red Stop button.

```python
from machine import Pin
import time

led = Pin("LED", Pin.OUT)

while True:
    led.value(1)
    time.sleep(0.5)
    led.value(0)
    time.sleep(0.5)
```

**Worked example.** What are the period and frequency of this blink? One cycle is on for 0.5 s plus off for 0.5 s, so the period is 1.0 s and the frequency is 1 Hz. To blink at 2 Hz, the period must be \( 1/2 = 0.5 \) s, so each half is 0.25 s: change both `0.5` values to `0.25`. The real period will be a tiny bit longer than the sum of the sleeps, because each other line also takes a little time. You could measure it with Millisecond Timing, below.

Blocking has a cost. Suppose a loop checks a button once and then sleeps 2 s. A button press that lasts 0.2 s is seen only if it overlaps that single check. If the check moments are about 2 s apart, the chance is about \( 0.2 / 2.0 = 10\% \) per press. The code looks fine and still misses nine presses in ten. That is a logic error of the kind Chapter 8 described, and no error message will announce it.

#### Diagram: Blink Timeline Predictor

<iframe src="../../sims/blink-timeline-predictor/main.html" width="100%" height="602px" scrolling="no"></iframe>

[Run Blink Timeline Predictor Fullscreen](../../sims/blink-timeline-predictor/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Blink Timeline Predictor</summary>
Type: microsim
**sim-id:** blink-timeline-predictor<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** execute<br/>
**Learning Objective:** The learner will execute four short MicroPython blink programs by hand, stating whether the onboard LED is on or off at each of 15 stated times, with at least 13 of 15 correct on the first attempt.

**Prerequisites:** digital output, onboard LED, `Pin("LED", Pin.OUT)`, `led.value(1)` and `led.value(0)`, `time.sleep()` in seconds, blocking, and the `while True:` and `for` loops (all defined in the chapter above this block or in Chapter 7).

**Evidence of Mastery:** For each of the 15 stated times the learner commits On or Off before the timeline is revealed. A commitment is correct when it matches the Correct answer column in Content. Mastery is 13 of 15 correct on the first attempt. Watching the revealed timeline afterward is not evidence.

**Misconceptions:** (1) A `time.sleep()` line changes the LED. (2) The LED turns off by itself when the program reaches the end of a loop. (3) A blink program with a missing `led.value(0)` still blinks. (4) The loop's first statement runs after one sleep rather than at once.

**Instructional Rationale:** Executing code by hand against a clock turns the loop into a timeline, which is the same reasoning the learner needs to read an assistant's blink code. Committing before the reveal makes a wrong mental model visible.

**Content:**

The learner sees four programs, one at a time, each preceded by the same two lines:

```python
from machine import Pin
import time
led = Pin("LED", Pin.OUT)
```

Program 1:

```python
while True:
    led.value(1)
    time.sleep(0.5)
    led.value(0)
    time.sleep(0.5)
```

Program 2:

```python
while True:
    led.value(1)
    time.sleep(0.1)
    led.value(0)
    time.sleep(0.9)
```

Program 3:

```python
for i in range(3):
    led.value(1)
    time.sleep(0.25)
    led.value(0)
    time.sleep(0.25)
```

Program 4:

```python
while True:
    led.value(1)
    time.sleep(0.5)
    time.sleep(0.5)
```

The 15 questions, in fixed order. Time t is in seconds from the moment the first statement after the three setup lines runs. The question is "Is the LED on or off at time t?"

| # | Program | t (s) | Correct answer | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | 1 | 0.25 | On | The first `led.value(1)` runs at t = 0, and the LED stays on for 0.5 s. |
| 2 | 1 | 0.75 | Off | At t = 0.5 s `led.value(0)` runs, and the LED stays off until t = 1.0 s. |
| 3 | 1 | 1.25 | On | The cycle is 1.0 s, so t = 1.25 s is 0.25 s into the second cycle, while the LED is on. |
| 4 | 1 | 2.75 | Off | t = 2.75 s is 0.75 s into the third cycle, while the LED is off. |
| 5 | 2 | 0.05 | On | The LED is on for the first 0.1 s of each cycle. |
| 6 | 2 | 0.50 | Off | After 0.1 s the LED is off for the remaining 0.9 s of the cycle. |
| 7 | 2 | 1.05 | On | The cycle is 1.0 s, so t = 1.05 s is 0.05 s into the second cycle. |
| 8 | 2 | 1.50 | Off | t = 1.50 s is 0.5 s into the second cycle, during the off time. |
| 9 | 3 | 0.10 | On | The first on time lasts from t = 0 to t = 0.25 s. |
| 10 | 3 | 0.40 | Off | The first off time lasts from t = 0.25 s to t = 0.50 s. |
| 11 | 3 | 1.10 | On | The third pass starts at t = 1.0 s, and its on time lasts until t = 1.25 s. |
| 12 | 3 | 2.00 | Off | The loop ends at t = 1.5 s after a final `led.value(0)`, and the LED stays off. |
| 13 | 4 | 0.25 | On | `led.value(1)` runs at t = 0. |
| 14 | 4 | 0.75 | On | Nothing ever sets the pin LOW, so the sleeps change nothing. |
| 15 | 4 | 1.25 | On | The loop sets the pin HIGH again, and it was never LOW. |

**Provenance:** Program 1 is the chapter's blink listing in the Time Delay section. The other programs are written for this sim. All answers follow from the Rules.

**Rules:** Each `led.value()` call takes effect at the instant it runs. A `time.sleep(s)` call delays the next statement by exactly s seconds. The time to run every other statement is ignored. In a `while True:` loop, the statements repeat in order. After a `for` loop ends, the LED keeps the last value that was set. The LED's state at t before the first statement runs is not asked about.

**Learner Activity:**

1. The learner reads program 1 and the question for t = 0.25 s.
2. The learner chooses On or Off and presses Commit.
3. The sim shows whether the choice was right and the Why sentence. The learner presses Next.
4. After the last question of a program, the sim draws the program's full timeline of on and off periods, and the learner can step through the statements one at a time to see which statement changed the LED.
5. After question 15, the sim shows the count correct and each missed question with its correct answer.

**Feedback:** Fifteen questions, fixed order, one attempt each. Correct: "Correct: <answer>. <Why>". Incorrect: "Not quite: <answer>. <Why>". A running count "Correct: n of 15" is shown. The summary says "Mastery reached" when the count is 13 or more, and otherwise says "Re-read the Time Delay section and try again"; trying again restarts at question 1.

**Starting State:** Program 1's code, the first question (t = 0.25 s), two choices (On and Off), and the question "Is the LED on or off at this time?"

**Chapter Anchors:** The chapter's blink listing (on 0.5 s, off 0.5 s, period 1.0 s, frequency 1 Hz) and its statement that the 2 Hz version uses 0.25 s for each half.
</details>

### Digital Input

A **digital input** is a pin your program reads as either HIGH (1) or LOW (0). You create one with `Pin(14, Pin.IN, Pin.PULL_UP)`, and `.value()` returns 1 or 0. An input pin that is not connected to anything is *floating*: its reading drifts at random, so every input needs something to hold it at a known level when nothing is pressed. The next section describes the setting that does that. The companion book covers reading a button in [Reading a button press](https://dmccreary.github.io/learning-micropython/chapters/06-digital-io-interrupts/#reading-a-button-press).

In this course, a button always connects the pin to ground, and the pin uses the internal pull-up. Wire one leg of the button to GP14 (pin 19) and the other leg to the ground pin 18. The pin then reads 1 while the button is released and 0 while it is pressed. This is *active low*: the "on" event reads LOW, which feels backwards at first.

| Button | What the pin sees | `button.value()` |
|---|---|---|
| Released | Held at 3.3 V by the pull-up | 1 |
| Pressed | Connected to ground | 0 |

**Worked example.** Make the onboard LED light while the button is held. First, what the code does. It makes an output for the LED and an input for the button. The loop then reads the button over and over. If the reading is 0, the button is pressed, so the LED goes on. Otherwise, the LED goes off.

```python
from machine import Pin

led = Pin("LED", Pin.OUT)
button = Pin(14, Pin.IN, Pin.PULL_UP)

while True:
    if button.value() == 0:
        led.value(1)
    else:
        led.value(0)
```

Predict: the LED is dark until you press the button, lights while you hold it, and goes dark when you release it. Then add `print(button.value())` inside the loop, press and release, and confirm that the numbers are 1 and 0, in that order. If they are the other way around, the button is wired to 3.3 V instead of to ground, so check the wiring against the table.

!!! mascot-tip "Name the Event, Not the Number"
    ![Gage tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Write `pressed = (button.value() == 0)` and then test `if pressed:`. The backwards reading is hidden in one line you have already checked, and every line after it reads like plain English.

### Pull-Up Resistor Setting

The **pull-up resistor setting** is the option `Pin.PULL_UP` that connects an input pin to 3.3 V through a resistor built into the chip. The resistor is weak, so a button connected to ground wins easily when pressed, and the pin reads HIGH whenever nothing else is connected. The companion book explains both pull directions in [Pull-up and pull-down resistors](https://dmccreary.github.io/learning-micropython/chapters/04-microcontrollers-hardware/#pull-up-and-pull-down-resistors).

The mirror-image option is `Pin.PULL_DOWN`. **Do not use it in this course.** An erratum, a known defect listed as E9 in Raspberry Pi's RP2350 documentation, can make an input with a pull-down read wrongly on some chip revisions, and our code must work on both boards. Wire to ground and use `Pin.PULL_UP`. If an assistant's code uses `PULL_DOWN`, ask it to rewrite the circuit and the code for a pull-up. Check the current RP2350 data sheet for which revisions are affected.

### Millisecond Timing

**Millisecond timing** is measuring elapsed time with a counter that runs in the background, so that your program can read the clock without stopping. In MicroPython you call `time.ticks_ms()` to get the counter, which counts milliseconds. Then you call `time.ticks_diff(new, old)` to find how many milliseconds passed between two readings. The companion book explains the pair in [Non-blocking timing with ticks_ms and ticks_diff](https://dmccreary.github.io/learning-micropython/chapters/20-timers-multicore/#non-blocking-timing-with-ticks_ms-and-ticks_diff), and its MicroSim [Blocking vs Non-Blocking](https://dmccreary.github.io/learning-micropython/sims/blocking-vs-nonblocking/) shows the difference between this and sleeping.

Always subtract with `ticks_diff`, never with a plain minus sign. The counter wraps around to a small number after it reaches its maximum, and a plain subtraction gives a wrong, even negative, answer at that moment. `ticks_diff` handles the wrap-around correctly.

**Worked example.** Measure how long you hold a button. Here is what the program does. It waits for the button to be pressed, which means it reads 0. It records the time, waits for the release, and then subtracts the two times.

```python
import time
from machine import Pin

button = Pin(14, Pin.IN, Pin.PULL_UP)

while button.value() == 1:
    pass
start_ms = time.ticks_ms()

while button.value() == 0:
    pass
duration_ms = time.ticks_diff(time.ticks_ms(), start_ms)

print("Pressed for", duration_ms, "ms")
```

Predict a normal press at about 150 ms, and a quick tap somewhat less. Then run it. A short, firm press should give a number in that range. Some buttons will also report a very short press of a few milliseconds, from contact bounce. That surprise is the subject of the next section.

The same clock also lets a loop do two things at once without sleeping. The loop below blinks the LED every 500 ms and is still free to do other work on every pass. Compare it with the blocking program above.

```python
import time
from machine import Pin

led = Pin("LED", Pin.OUT)
last_toggle_ms = time.ticks_ms()

while True:
    now_ms = time.ticks_ms()
    if time.ticks_diff(now_ms, last_toggle_ms) >= 500:
        led.toggle()
        last_toggle_ms = now_ms
    # other work can go here, and it runs on every pass
```

### Switch Debouncing

**Switch debouncing** is any technique that ignores the rapid false on and off readings that a mechanical switch makes in the first few milliseconds after it is pressed or released. The metal contacts bounce before they settle. The companion book describes the effect in [Button debouncing](https://dmccreary.github.io/learning-micropython/chapters/06-digital-io-interrupts/#button-debouncing). A program that counts presses can count one press as several.

The simplest fix is in software: accept a new button state only if it has lasted for a short time since the last accepted change. The program below does that with a 30 ms window. Here is what it does. It remembers the last accepted state and the time of the last accepted change. A new reading is accepted only if it differs from the last accepted state and enough time has passed, and a press is counted when the accepted state becomes 0.

```python
import time
from machine import Pin

button = Pin(14, Pin.IN, Pin.PULL_UP)

press_count = 0
last_state = 1
last_change_ms = time.ticks_ms()

while True:
    state = button.value()
    now_ms = time.ticks_ms()
    if state != last_state and time.ticks_diff(now_ms, last_change_ms) > 30:
        last_change_ms = now_ms
        last_state = state
        if state == 0:
            press_count += 1
            print("Presses:", press_count)
```

The logic was checked on a laptop with a simulated bouncing button, not on a real board. In that check, a button that flickered eight times counted as one press. Real buttons differ, so measure yours with the program from the previous section, and adjust the 30 ms if needed.

## Analog Readings and PWM

### Analog-to-Digital Converter

An **analog-to-digital converter** (ADC) is a circuit that measures a voltage and reports it as a whole number. A pin set to digital sees only HIGH or LOW. The ADC sees any value from 0 V to 3.3 V, such as the 1.65 V from a potentiometer turned halfway. The companion book covers this in [The ADC: turning voltage into numbers](https://dmccreary.github.io/learning-micropython/chapters/07-analog-adc-pwm/#the-adc-turning-voltage-into-numbers), with a MicroSim, [ADC Explorer](https://dmccreary.github.io/learning-micropython/sims/adc-potentiometer-explorer/).

The ADC is available on three header pins: GP26, GP27, and GP28 (analog inputs 0, 1, and 2), which are pins 31, 32, and 34. Never put more than 3.3 V on one. In MicroPython the `ADC` tool, from the `machine` module, reads a pin with `.read_u16()`, which returns a whole number from 0 to 65535. That scale is a convenience. The converter itself measures 12 bits, which is 4096 steps, and MicroPython stretches those onto the larger scale, so expect readings to move in jumps of about 16 counts rather than 1.

**Worked example.** Read a potentiometer, which is a knob that works as an adjustable voltage divider. With the board unplugged, connect the potentiometer's two outer legs to 3V3(OUT) (pin 36) and AGND (pin 33), and its middle leg to GP26 (pin 31). The middle leg's voltage then moves from 0 V to 3.3 V as you turn the knob.

```python
from machine import Pin, ADC
import time

pot = ADC(Pin(26))

while True:
    raw_counts = pot.read_u16()
    print(raw_counts)
    time.sleep(0.5)
```

Predict before you run it. At the knob's middle, you should see about 32768, which is half of the full scale, and the numbers should move toward 0 and 65535 at the two ends. The numbers will also flicker by a few counts even when you hold the knob still. That is noise, and Chapter 13 shows how to measure and reduce it. One step in volts is \( 3.3\ \text{V} / 4096 \approx 0.81 \) mV, and that is the smallest voltage change this converter can tell apart.

### ADC Reading Conversion

**ADC reading conversion** is turning the raw whole number from the ADC back into a voltage with units. The conversion is a ratio. The reading is the fraction of full scale, so multiply by the 3.3 V full-scale voltage.

\[ V = \frac{\text{raw}}{65535} \times 3.3\ \text{V} \]

where:

- \( V \) is the voltage on the pin, in volts (V)
- \( \text{raw} \) is the number from `read_u16()`, in counts, from 0 to 65535
- 3.3 V is the nominal full-scale voltage, which the real board only approximates

In code, with the units kept in the names as in Chapter 7: `voltage_v = raw_counts / 65535 * 3.3`. The companion book shows more scalings in [Scaling ADC values](https://dmccreary.github.io/learning-micropython/chapters/07-analog-adc-pwm/#scaling-adc-values).

| raw_counts | voltage_v |
|---|---|
| 0 | 0.00 V |
| 16384 | 0.825 V |
| 32768 | 1.65 V |
| 49152 | 2.475 V |
| 65535 | 3.30 V |

Because the 3.3 V is nominal, this is a calculation and not a measurement. Put a multimeter on the pin, compare it with the converted number, and treat any gap as data. Chapter 13 shows how to calibrate it.

### Pulse Width Modulation

**Pulse width modulation** (PWM) is a way to control how much power a device gets by switching a pin HIGH and LOW very fast and changing the fraction of the time it is HIGH. A pin cannot output 1.65 V, but it can be HIGH for half of each cycle. A slow device such as an LED or a motor responds to the average, so it behaves as if it had half the voltage. The companion book covers the idea in [Pulse-width modulation](https://dmccreary.github.io/learning-micropython/chapters/07-analog-adc-pwm/#pulse-width-modulation-pwm).

Two numbers describe a PWM signal. The **frequency** is how many complete cycles occur per second, in hertz. The **duty cycle** \( d \) is the fraction of each cycle for which the pin is HIGH. The average voltage is then \( d \times 3.3 \) V. In MicroPython, you wrap a pin in a `PWM` object and set `.freq()` in hertz and `.duty_u16()` from 0 (always LOW) to 65535 (always HIGH).

\[ \text{duty\_u16} = \text{round}(d \times 65535) \]

**Worked example.** Dim an LED to 25 percent. The duty fraction is 0.25, so \( \text{duty\_u16} = 0.25 \times 65535 = 16383.75 \), which rounds to 16384. The average voltage is \( 0.25 \times 3.3 = 0.825 \) V. Use the LED circuit from the Digital Output section on GP15, with the resistor.

```python
from machine import Pin, PWM

led = PWM(Pin(15))
led.freq(1000)
led.duty_u16(16384)
```

Predict that the LED is visibly dimmer than with `led.value(1)`. Then try 10 percent (6554) and 50 percent (32768). The brightness you see does not change in proportion to the duty, because eyes respond roughly logarithmically, so describe your observation in words. A servo uses the same tool differently: it needs a 50 Hz signal, a 20 ms period, with a pulse of about 1.5 ms near its middle (check the servo's data sheet). That is a duty fraction of \( 1.5 / 20 = 0.075 \), or \( 0.075 \times 65535 \approx 4915 \). Chapter 12 builds on this, and the companion book's [Servo PWM Explorer](https://dmccreary.github.io/learning-micropython/sims/servo-pwm-explorer/) lets you see it. Do not connect a servo yet. It needs its own supply with a shared ground, and Chapters 12 and 16 give the full steps.

!!! mascot-encourage "The Pin Never Outputs 1.65 Volts"
    ![Gage encouraging](../../img/mascot/encouraging.png){ class="mascot-admonition-img" }
    If "an average voltage from a pin that is only ever 0 or 3.3 V" feels slippery, that is normal, and most people need to run it once before it clicks. You already turned a count into a voltage with a ratio, and duty cycle is the same ratio run in reverse. Try 10, 50, and 90 percent on one LED and describe each one in a sentence.

#### Diagram: Duty Cycle and ADC Calculator

<iframe src="../../sims/duty-cycle-adc-calculator/main.html" width="100%" height="572px" scrolling="no"></iframe>

[Run Duty Cycle and ADC Calculator Fullscreen](../../sims/duty-cycle-adc-calculator/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Duty Cycle and ADC Calculator</summary>
Type: microsim
**sim-id:** duty-cycle-adc-calculator<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Apply<br/>
**Bloom Verb:** calculate<br/>
**Learning Objective:** The learner will calculate the `duty_u16` value for a stated duty cycle and the voltage for a stated ADC reading, to within the stated tolerances, in 6 of 7 challenges.

**Prerequisites:** pulse width modulation, frequency, duty cycle, `duty_u16`, analog-to-digital converter, `read_u16`, ADC reading conversion, nominal full-scale voltage of 3.3 V (all defined in the chapter above this block).

**Evidence of Mastery:** For each of the 7 challenges the learner types a calculated number before the sim shows the model value. An answer is correct when it is within the tolerance stated in the Content table. Mastery is 6 of 7 correct. Exploring with the controls afterward is not evidence.

**Misconceptions:** (1) The pin outputs the average voltage rather than switching between 0 V and 3.3 V. (2) The ADC reading is a voltage already. (3) A duty cycle of 50 percent means `duty_u16` of 50. (4) The scale for `duty_u16` and `read_u16` goes to 65536 or 100.

**Instructional Rationale:** Apply-level calculation needs practice with a check, so the learner commits a number before the model value appears. Showing the waveform and the average voltage next to the number ties the formula to what the pin does.

**Content:**

Formulas shown in the sim: \( \text{duty\_u16} = \text{round}(d \times 65535) \), average voltage \( = d \times 3.3 \) V, and \( V = (\text{raw} / 65535) \times 3.3 \) V.

The 7 challenges, in fixed order:

| # | Question | Model answer | Tolerance | Why (shown as feedback) |
|---|---|---|---|---|
| 1 | What `duty_u16` gives a duty cycle of 25 percent? | 16384 | plus or minus 1 | 0.25 × 65535 = 16383.75, which rounds to 16384. |
| 2 | What `duty_u16` gives a duty cycle of 80 percent? | 52428 | plus or minus 1 | 0.80 × 65535 = 52428. |
| 3 | What `duty_u16` gives a duty cycle of 10 percent? | 6554 | plus or minus 1 | 0.10 × 65535 = 6553.5, which rounds to 6554 (6553 is also accepted). |
| 4 | A reading of `read_u16()` is 16384. What is the pin voltage in volts? | 0.825 V | plus or minus 0.01 V | 16384 / 65535 × 3.3 V = 0.825 V. |
| 5 | A reading of `read_u16()` is 40000. What is the pin voltage in volts? | 2.01 V | plus or minus 0.01 V | 40000 / 65535 × 3.3 V = 2.014 V. |
| 6 | A reading of `read_u16()` is 8000. What is the pin voltage in volts? | 0.40 V | plus or minus 0.01 V | 8000 / 65535 × 3.3 V = 0.403 V. |
| 7 | A servo signal at 50 Hz has a 1.5 ms pulse. What `duty_u16` should the PWM object use? | 4915 | plus or minus 1 | The period is 20 ms, so the duty fraction is 1.5 / 20 = 0.075, and 0.075 × 65535 = 4915.1. |

After each of challenges 1 to 3 and 7, the sim shows the waveform for the model duty fraction and the average voltage \( d \times 3.3 \) V: 0.825 V, 2.64 V, 0.33 V, and 0.2475 V.

Exploration controls, unlocked after challenge 7:

| Control | Min | Max | Step | Default | Unit |
|---|---|---|---|---|---|
| Duty cycle | 0 | 100 | 5 | 50 | percent |
| ADC raw reading | 0 | 65535 | 1 | 32768 | counts |

**Provenance:** All formulas and the 65535 and 3.3 V values come from the chapter sections Pulse Width Modulation and ADC Reading Conversion. The challenge values are written for this sim and computed from the Rules. The servo values (50 Hz, 1.5 ms) come from the chapter's PWM worked example and are labeled "typical, check the servo's data sheet".

**Rules:** \( \text{duty\_u16} = \text{round}(d \times 65535) \), where d is a fraction from 0 to 1. Average voltage = d × 3.3 V. The voltage from a reading is raw / 65535 × 3.3 V. Round half up in the model answers. At d = 0 the output is always LOW and at d = 1 it is always HIGH. The waveform shown uses a frequency of 1000 Hz for challenges 1 to 3, and 50 Hz for challenge 7.

**Learner Activity:**

1. The learner reads challenge 1 and types a number.
2. The learner presses Check. The sim shows whether the answer is within tolerance, the model value with the worked calculation, and the waveform for challenges 1 to 3 and 7.
3. The learner presses Next and repeats for challenges 2 to 7.
4. After challenge 7, the exploration controls unlock. The learner changes the duty cycle and sees the waveform, the `duty_u16` value, and the average voltage update, and changes the raw reading and sees the voltage update.

**Feedback:** Seven challenges, fixed order, two attempts each. Correct: "Correct: <model answer>. <Why>". Incorrect on the first attempt: "Not quite. Try again. Hint: <the formula for this challenge>". After the second wrong attempt the model answer and the Why sentence are shown, and the challenge counts as missed. A challenge counts as correct if either attempt is within tolerance. A running count "Correct: n of 7" is shown. The summary says "Mastery reached" when the count is 6 or more, and otherwise says "Re-read the ADC Reading Conversion and Pulse Width Modulation sections and try again".

**Starting State:** Challenge 1 with an empty answer box, the formula for `duty_u16` visible, and the question "What number do you give `duty_u16`?"

**Chapter Anchors:** The chapter's worked example: 25 percent gives 16384 and an average of 0.825 V; 10 percent gives 6554; 50 percent gives 32768; the servo example gives 1.5 / 20 = 0.075 and about 4915. The ADC table gives 16384 counts as 0.825 V and 32768 counts as 1.65 V.
</details>

## Checking a Wiring Plan

You now have every kind of connection used in the course's first labs: a digital output, a digital input with a pull-up, an analog input, and a PWM output. Before any new circuit is powered, check its wiring plan with the rules above. The Pico lab rules are short: only 3.3 V signals on pins, wire buttons to ground and use `Pin.PULL_UP`, use a resistor with every LED, give servos and motors a separate supply that shares ground, and read the pin number from the pinout table, not from memory. An assistant's wiring advice is a claim like any other, and the checks are the same.

#### Diagram: Wiring Plan Checker

<iframe src="../../sims/wiring-plan-checker/main.html" width="100%" height="502px" scrolling="no"></iframe>

[Run Wiring Plan Checker Fullscreen](../../sims/wiring-plan-checker/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Wiring Plan Checker</summary>
Type: microsim
**sim-id:** wiring-plan-checker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge whether each of 11 described Pico wiring plans is acceptable under the course's Pico wiring rules, with at least 10 of 11 correct on the first attempt.

**Prerequisites:** GPIO pin, pinout diagram (including physical pin numbers versus GP numbers), 3.3 V logic and the 5 V rule, pull-up resistor setting, the LED resistor example, ADC pins, PWM, the separate-supply rule for servos, and the HC-SR04 echo voltage divider (all defined in the chapter above this block).

**Evidence of Mastery:** For each of the 11 plans the learner commits Accept or Reject before the reason is shown. A judgment is correct when it matches the Correct choice column in Content. Mastery is 10 of 11 correct on the first attempt. Reading the reasons afterward is not evidence.

**Misconceptions:** (1) A 5 V pin is fine because the board survived once. (2) The physical pin number and the GP number are the same. (3) A servo can run from the board's USB 5 V. (4) A pull-down is just as good as a pull-up. (5) An LED needs no resistor because the pin is small.

**Instructional Rationale:** Judging a described circuit against stated rules is the same decision the learner must make when an assistant describes a wiring. Plans that look reasonable but break one rule give practice at finding the specific violation.

**Content:**

The pin table from the chapter's Pinout Diagram section is available to the learner at all times. The 11 plans, in fixed order:

| # | Wiring plan shown | Correct choice | Why (shown as feedback) |
|---|---|---|---|
| 1 | A potentiometer's outer legs go to 3V3(OUT) (pin 36) and AGND (pin 33). Its middle leg goes to GP26 (pin 31). The code reads `ADC(Pin(26))`. | Accept | The middle leg stays between 0 V and 3.3 V, and GP26 is an analog pin. |
| 2 | A potentiometer's outer legs go to VBUS (pin 40) and GND (pin 38). Its middle leg goes to GP26 (pin 31). | Reject | VBUS is 5 V, so the middle leg can reach 5 V on a pin that allows 3.3 V. |
| 3 | A button goes between GP14 (pin 19) and GND (pin 18). The code uses `Pin(14, Pin.IN, Pin.PULL_UP)`. | Accept | A button to ground with a pull-up is the course pattern, and GP14 is pin 19. |
| 4 | A button goes between GP14 (pin 19) and 3V3(OUT) (pin 36). The code uses `Pin(14, Pin.IN, Pin.PULL_DOWN)`. | Reject | Our rule is to wire to ground and use a pull-up, because a pull-down can misread on some Pico 2 family chips. |
| 5 | A red LED goes from GP15 (pin 20) straight to GND (pin 18), with no resistor. | Reject | Nothing limits the current through the LED and the pin. |
| 6 | A 330 Ω resistor goes from GP15 (pin 20) to the long leg of an LED, and the short leg goes to GND (pin 18). | Accept | The resistor limits the current to about 3.9 mA. |
| 7 | A servo's power wire goes to VBUS (pin 40) of the Pico, its ground wire to GND (pin 38), and its signal wire to GP16 (pin 21). | Reject | A servo needs a separate supply, not the board's USB supply. |
| 8 | A servo's power wire goes to a separate supply that matches the servo's label. The supply's ground, the servo's ground, and Pico GND (pin 38) are joined. The signal wire goes to GP16 (pin 21). | Accept | A separate supply with a shared ground is the course rule for servos. |
| 9 | An HC-SR04 is powered at 5 V. Its echo wire goes straight to GP3 (pin 5). | Reject | The echo signal is 5 V, and 5 V must never go on a GPIO pin. |
| 10 | An HC-SR04 is powered at 5 V. Its echo wire goes through a 2.2 kΩ resistor to GP3 (pin 5), and a 3.3 kΩ resistor joins GP3 to GND (pin 3). | Accept | The divider lowers 5 V to \( 5 \times 3.3 / (2.2 + 3.3) = 3.0 \) V at the pin, which is under the 3.3 V limit with margin. |
| 11 | The code says `led = Pin(15, Pin.OUT)`. A 330 Ω resistor and LED are wired to physical pin 15. | Reject | Physical pin 15 is GP11. `Pin(15)` drives GP15, which is physical pin 20. |

There are 5 Accept items (1, 3, 6, 8, 10) and 6 Reject items.

**Provenance:** The pin numbers and labels come from the chapter's pin table. The resistor values and the 3.9 mA come from the chapter's GPIO Pin worked example. The divider values are written for this sim and checked with \( 5 \times 3.3 / (2.2 + 3.3) \).

**Rules:** A plan is acceptable only if it breaks none of the following. No 5 V signal on a GPIO pin. Buttons go to ground with `Pin.PULL_UP`. Every LED has a series resistor. Servos and motors use a separate supply with a shared ground. The physical pin matches the GP number in the code. A potentiometer's outer legs go to 3V3(OUT) and AGND or GND. The score counts first commitments only.

**Learner Activity:**

1. The learner reads plan 1 and, if needed, looks up pins in the table.
2. The learner chooses Accept or Reject and presses Commit.
3. The sim shows whether the choice was right and the Why sentence. The learner presses Next.
4. After plan 11, the sim shows the count correct out of 11, and each missed plan with its correct choice and Why sentence.

**Feedback:** Eleven plans, fixed order, one attempt each. Correct: "Correct: <choice>. <Why>". Incorrect: "Not quite: <choice>. <Why>". A running count "Correct: n of 11" is shown. The summary says "Mastery reached" when the count is 10 or more, and otherwise says "Re-read the GPIO Pin and Pinout Diagram sections and try again"; trying again restarts at plan 1.

**Starting State:** Plan 1, two choices (Accept and Reject), the pin table within reach, and the question "Does this plan follow the Pico wiring rules?"

**Chapter Anchors:** The chapter's three GPIO wiring rules and the lab rules in the Checking a Wiring Plan section, the table of pins (pin 19 is GP14, pin 20 is GP15, pin 31 is GP26, pin 36 is 3V3(OUT), pin 40 is VBUS), the 3.9 mA LED example with 330 Ω, and the statement that the HC-SR04 echo needs a voltage divider.
</details>

## Buses, Files, and Wi-Fi

### I2C Bus

An **I2C bus** (pronounced "I squared C") is a two-wire connection that lets the Pico talk to several sensors and displays at once. One wire carries data (SDA) and the other carries a clock (SCL), and every device on the bus has its own address. The companion book describes it in [I2C: two wires, many devices](https://dmccreary.github.io/learning-micropython/chapters/08-communication-protocols/#i2c-two-wires-many-devices). You will meet it again when a sensor needs it.

The first thing to do with a new I2C device is to scan the bus. The program below sets up I2C bus 0 on GP0 and GP1 (pins 1 and 2), then prints the addresses of any devices that answered. An empty list `[]` means nothing answered, so check the power, the 3.3 V supply, and whether SDA and SCL are swapped. The companion book explains the scan in [The I2C scanner](https://dmccreary.github.io/learning-micropython/chapters/08-communication-protocols/#i2cscan-the-i2c-scanner).

```python
from machine import Pin, I2C

i2c = I2C(0, sda=Pin(0), scl=Pin(1), freq=400000)
print(i2c.scan())
```

### File Writing on the Pico

**File writing on the Pico** is saving data from your program into a file in the board's flash memory, so that it survives a reset or a power loss. The standard `open()` function works here as on a laptop. You open a file in write mode, `"w"`, which erases any old content, or in append mode, `"a"`, which adds to the end. Using `with` closes the file for you when the block ends, so the data is stored. The companion book shows the three modes in [Open, reading, and writing files](https://dmccreary.github.io/learning-micropython/chapters/21-file-systems-debugging/#open-reading-and-writing-files).

The program below logs five potentiometer readings, one per second, as lines of comma-separated text, and then reads the file back. Here is what it does. It writes a header line first. Then it loops five times, writes the loop number and a reading on a line, and sleeps for a second. Finally it opens the file again for reading and prints it.

```python
from machine import Pin, ADC
import time

pot = ADC(Pin(26))

with open("log.csv", "w") as log_file:
    log_file.write("time_s,raw_counts\n")
    for time_s in range(5):
        log_file.write(f"{time_s},{pot.read_u16()}\n")
        time.sleep(1)

with open("log.csv", "r") as log_file:
    print(log_file.read())
```

**Worked example.** Predict the size of a one-hour log at one line per second before you decide how often to log. A line such as `3599,32768` plus a newline has up to 11 characters, which is about 11 bytes, so \( 3600 \times 11 = 39\,600 \) bytes, or about 40 KB. The board has about 2 MB of flash on the original Pico, shared with the firmware, so an hour of such logging fits easily. Check the free space on your board before you plan a long run. The file will have 3600 data lines plus the header, and the first lines will look like `time_s,raw_counts` followed by `0,32768`, assuming your knob rests at the middle. The numbers in the file are illustrative until you run it.

Two cautions. Writing in `"w"` mode erases yesterday's data, so give each run its own file name or use `"a"`. And flash memory survives a large but limited number of writes, so log every second or so, and not every millisecond. Do not unplug the board while the program is writing. Chapter 14 turns such a file into a plot.

### Wi-Fi on Pico 2 W

**Wi-Fi on Pico 2 W** is the board's ability to join a wireless network, through the `network` module and its wireless chip. The original Pico has no wireless chip, so wireless code runs only on a W board. The companion book walks through it in [Connecting to Wi-Fi](https://dmccreary.github.io/learning-micropython/chapters/19-wireless-iot/#connecting-to-wi-fi). Wireless activities in this course are optional extensions.

Joining a network needs the network's name and password. Treat the password as you would any secret from Chapter 4: do not paste it into an assistant prompt, and do not leave it in a program you share. Ask the assistant to read it from a separate file, and keep that file out of anything you send.

## Asking AI for Pico Code

### Outdated Pico Advice

**Outdated Pico advice** is a Pico answer that was right for an older board, an older firmware, or a different device, and is wrong or risky for the board in your hand. Assistants produce it often, because most of the Pico code they learned from was written for the original Pico or for other boards. Even the companion book's early examples use `Pin(25)`, as the warning in this book's [references page](../../references.md) notes.

| Outdated or risky advice | Why it fails | Use instead |
|---|---|---|
| `Pin(25, Pin.OUT)` for the LED | The Pico 2 W's LED is not on GPIO 25 | `Pin("LED", Pin.OUT)` |
| `Pin.PULL_DOWN` with a button to 3.3 V | Can misread on some Pico 2 family chips | Button to ground, `Pin.PULL_UP` |
| The firmware file for a different board | Firmware is made for one board | The download page for your board |
| A 5 V sensor output wired to a pin | Can damage the pin | A voltage divider |
| `import board` or `digitalio` | That is CircuitPython, a different system | `from machine import Pin` |
| `RPi.GPIO` | That is for Raspberry Pi computers, not the Pico | `machine.Pin` |
| "The Pico has 264 KB of RAM" for a Pico 2 W | That number is for the RP2040 | Check the board's own figure |

The general rule is to check any Pico answer against four things: the board it assumes, the firmware it assumes, the pin numbers it uses, and the voltage on every wire. Chapter 8's code review checklist and Chapter 5's check selection both apply, and the board name in your prompt is what makes the reply checkable at all.

**Worked example.** Review a reply. You asked: "I am using a Raspberry Pi Pico 2 W running MicroPython in Thonny. Write a program that lights the onboard LED while a button on GP14 is pressed." The reply below is an example written for this book in the style assistants use. It is not a recording of any product, and a real reply will differ.

```python
from machine import Pin
import time

led = Pin(25, Pin.OUT)
button = Pin(14, Pin.IN, Pin.PULL_DOWN)

while True:
    if button.value() == 1:
        led.value(1)
    else:
        led.value(0)
    time.sleep(0.01)
```

Predict whether it runs. It probably runs without an error message, which is exactly the trap, as Chapter 8 warned. Apply the checks. The LED line uses `Pin(25)`, which will not light the LED on the board you named. The button uses `Pin.PULL_DOWN`, and it reads 1 when pressed, so it assumes a button wired to 3.3 V, and our rule is to wire to ground and use a pull-up. The fix is the program from the Digital Input section: `Pin("LED", Pin.OUT)`, `Pin.PULL_UP`, and the test `button.value() == 0`. Then tell the assistant what was wrong and ask it to explain, so that the next reply names the board's rules.

#### Diagram: Board Difference Checker

<iframe src="../../sims/board-difference-checker/main.html" width="100%" height="542px" scrolling="no"></iframe>

[Run Board Difference Checker Fullscreen](../../sims/board-difference-checker/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Board Difference Checker</summary>
Type: microsim
**sim-id:** board-difference-checker<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Evaluate<br/>
**Bloom Verb:** judge<br/>
**Learning Objective:** The learner will judge which of four categories each of 12 statements about the Raspberry Pi Pico and Pico 2 W belongs to, with at least 10 of 12 correct on the first attempt.

**Prerequisites:** Raspberry Pi Pico, Raspberry Pi Pico 2 W, board differences, MicroPython firmware, onboard LED, pull-up resistor setting, GPIO pin and the 5 V rule, Wi-Fi on Pico 2 W, outdated Pico advice (all defined in the chapter above this block).

**Evidence of Mastery:** For each of the 12 statements the learner commits one of four categories before the reason is shown. A judgment is correct when it matches the Correct category column in Content. Mastery is 10 of 12 correct on the first attempt. Reading the reasons afterward is not evidence.

**Misconceptions:** (1) Pico code that runs on one board runs unchanged on the other. (2) Code that runs without an error is correct. (3) The Pico 2 W is the original Pico with Wi-Fi added and nothing else changed. (4) Any Pico answer found online or from an assistant applies to the board in hand.

**Instructional Rationale:** Sorting assistant-style statements by which board they hold for makes the learner perform the check the chapter teaches: name the board, then test the claim against it. The "do not use" category gives practice rejecting claims that look plausible.

**Content:**

The four categories are: Works on both boards, Original Pico only, Pico 2 W only, and Do not use in this course. The 12 statements, in fixed order:

| # | Statement shown to the learner | Correct category | Why (shown as feedback) |
|---|---|---|---|
| 1 | "Turn on the onboard LED with `Pin(25, Pin.OUT)`." | Original Pico only | On the Pico 2 W the LED is on the wireless chip, so GPIO 25 does not reach it. |
| 2 | "Turn on the onboard LED with `Pin("LED", Pin.OUT)`." | Works on both boards | The name `"LED"` selects the correct connection on each board. |
| 3 | "Join a Wi-Fi network with the `network` module." | Pico 2 W only | The original Pico has no wireless chip. |
| 4 | "Install MicroPython by dropping the RPI_PICO firmware file onto the board in boot mode." | Original Pico only | Firmware is made for one board, and the Pico 2 W has its own file. |
| 5 | "Read a button wired between a pin and ground with `Pin.PULL_UP`." | Works on both boards | A pull-up with the button to ground is the course pattern for both boards. |
| 6 | "Read a button wired to 3.3 V with `Pin.PULL_DOWN`." | Do not use in this course | A pull-down can misread on some Pico 2 family chips, and our code must work on both boards. |
| 7 | "Read a potentiometer on GP26 with `ADC(Pin(26)).read_u16()`." | Works on both boards | GP26 is an analog pin on both boards, and the call is the same. |
| 8 | "Load a 1 MB table of numbers into a list in RAM." | Do not use in this course | Neither board has 1 MB of RAM, typically 264 KB and 520 KB. |
| 9 | "Connect the HC-SR04's 5 V echo wire straight to GP3." | Do not use in this course | A 5 V signal must never go on a GPIO pin. |
| 10 | "Power a 3.3 V sensor from the 3V3(OUT) pin, pin 36." | Works on both boards | Pin 36 supplies 3.3 V on both boards, which have the same header layout. |
| 11 | "Set up the LED with `import board` and `import digitalio`." | Do not use in this course | Those modules belong to CircuitPython, not MicroPython. |
| 12 | "The board has 520 KB of RAM." | Pico 2 W only | The original Pico has 264 KB. |

There are 4 statements in Works on both boards (2, 5, 7, 10), 2 in Original Pico only (1, 4), 2 in Pico 2 W only (3, 12), and 4 in Do not use in this course (6, 8, 9, 11).

**Provenance:** The statements and categories come from the chapter's Board Differences table, the Onboard LED, Pull-Up Resistor Setting, GPIO Pin, and Outdated Pico Advice sections, and the Pinout Diagram table. The RAM figures are typical values stated in the chapter, with the instruction to confirm them against the data sheet.

**Rules:** A statement belongs to Works on both boards only if it is correct on the original Pico and on the Pico 2 W and breaks no course rule. It belongs to Do not use in this course if it breaks a course rule or is wrong on both boards, even if it would run on one board. The score counts first commitments only.

**Learner Activity:**

1. The learner reads statement 1 and the four categories.
2. The learner chooses a category and presses Commit.
3. The sim shows whether the choice was right and the Why sentence. The learner presses Next.
4. After statement 12, the sim shows the count correct out of 12, and each missed statement with its correct category and Why sentence.

**Feedback:** Twelve statements, fixed order, one attempt each. Correct: "Correct: <category>. <Why>". Incorrect: "Not quite: <category>. <Why>". A running count "Correct: n of 12" is shown. The summary says "Mastery reached" when the count is 10 or more, and otherwise says "Re-read the Board Differences and Outdated Pico Advice sections and try again"; trying again restarts at statement 1.

**Starting State:** Statement 1, the four categories, and the question "Which boards is this true for, and is it allowed in this course?"

**Chapter Anchors:** The chapter's Board Differences table (RAM 264 KB and 520 KB typical, wireless on the W board only, separate firmware files, the `"LED"` name, pull-up only), the table of outdated advice, and the statement that the header layout is the same on both boards.
</details>

!!! mascot-celebration "You Can Run Code on a Real Board and Check It"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now tell the original Pico from the Pico 2 W, run MicroPython in Thonny, wire an LED, a button, and a potentiometer by the pin table, and turn a PWM duty cycle or an ADC reading into a number you can predict and measure. Better still, you can spot `Pin(25)`, a pull-down, and an unnamed board in an assistant's reply before they cost you an afternoon.

## Key Takeaways

- A microcontroller is a whole small computer on one chip with no operating system, so your program owns the processor and nothing else will stop a loop that never ends.
- The lab has two boards, the original Pico (RP2040) and the Pico 2 W (RP2350). They share the 40-pin header but differ in memory, wireless, firmware file, and the onboard LED. Name the board in every prompt and every lab report.
- MicroPython is Python 3 plus a `machine` module for hardware. Check which interpreter Thonny has selected before you blame the code. Use `os.uname()` to record the board and firmware.
- The REPL runs one line at a time. Use it to test an assistant's claim, for example with `dir(machine)`.
- `main.py` runs by itself at power-up. Develop with the Run button, and do not leave a `main.py` that moves hardware.
- Your code uses GP numbers, but the wires go to physical pins. Look them up in a pin table every time.
- Only 3.3 V signals go on a GPIO pin, and servos and motors get a separate supply with a shared ground. Measure when in doubt.
- Use `Pin("LED", Pin.OUT)` for the onboard LED, and wire buttons to ground with `Pin.PULL_UP`. Avoid `Pin(25)` and `Pin.PULL_DOWN`.
- `time.sleep()` blocks the program. `time.ticks_ms()` and `time.ticks_diff()` measure time without blocking and are safe at wrap-around.
- A button bounces for a few milliseconds, so debounce it by ignoring changes that come too soon after the last one.
- `ADC.read_u16()` returns 0 to 65535 for 0 V to 3.3 V, so the voltage is raw divided by 65535, times 3.3 V. PWM `duty_u16` uses the same scale: duty fraction times 65535.
- Files written to the board survive a reset. Use `"w"` to start fresh and `"a"` to add, and do not log faster than you need.
- An assistant's Pico answer is a claim about one board. Check the board, the firmware, the pin numbers, and every wire's voltage before you run it.
