---
title: "Sensors, Actuators, and Fault Isolation"
description: "How a Pico turns a distance, temperature, angle, tilt, or force into a number, how it drives a servo and a DC motor from a separate supply, and how to decide whether a fault lives in the hardware, the code, or an assumption."
generated_by: claude skill chapter-content-generator
date: "2026-12-08 17:48:37"
version: 1.11
---

# Sensors, Actuators, and Fault Isolation

## Summary

This chapter turns physical quantities into numbers with sensors and the transducer equation, and uses a potentiometer, a temperature sensor, an ultrasonic sensor, an accelerometer, and a load cell. It then covers servos, DC motors, and motor drivers, and a method for isolating hardware faults.

## Concepts Covered

This chapter covers the following 11 concepts from the learning graph:

| Concept | Concept Impact Score |
|---------|-----------------------|
| Load Cell | 1 |
| Ultrasonic Distance Sensor | 1 |
| Potentiometer | 1 |
| Accelerometer | 1 |
| Actuator | 34 |
| Hardware Fault Isolation | 1 |
| Onboard Temperature Sensor | 1 |
| Servo Motor | 12 |
| DC Motor | 2 |
| Feedback Control Idea | 1 |
| Motor Driver | 1 |

## Prerequisites

This chapter builds on concepts from:

- [Chapter 7: Python Fundamentals with Thonny](../07-python-fundamentals/index.md)
- [Chapter 8: Errors, AI-Generated Code, and Debugging](../08-errors-ai-code-debugging/index.md)
- [Chapter 9: Mechanics Models Checked with AI](../09-mechanics-models-ai/index.md)
- [Chapter 10: Raspberry Pi Pico and MicroPython](../10-pico-micropython/index.md)
- [Chapter 11: Electricity and Circuit Safety](../11-electricity-circuit-safety/index.md)

!!! mascot-welcome "Make the Pico Sense and Move"
    ![Gage waving welcome](../../img/mascot/welcome.png){ class="mascot-admonition-img" }
    By the end of this chapter your Pico will read a distance, a temperature, and an angle, and it will turn a servo and a motor on command. You will also have a method for the moment a build does nothing at all: three tests that tell you whether to blame the wiring, the code, or your own assumption. Trust, then measure!

Chapter 10 made a pin switch and read a knob, and Chapter 11 taught you to predict a circuit before you power it. This chapter connects both to the physical world: sensors turn a quantity into a number, actuators turn a command into motion, and the last section covers what to do when the loop does not work.

Every device follows the course loop: predict the number, ask an assistant for code if you like, check it against the rules of Chapters 10 and 11, and measure. The predicted values are calculated, not recorded from a board, so your measurements decide. Name your board, the original Pico or the Pico 2 W, in every prompt and lab report. *Learning MicroPython* covers [temperature and distance sensors](https://dmccreary.github.io/learning-micropython/chapters/09-temp-distance-sensors/) and [motors and servos](https://dmccreary.github.io/learning-micropython/chapters/12-motors-servos-steppers/), and *Controlling a Robot Arm* covers [actuators and sensors](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/). We link to sections and spend our words on predicting and checking.

## Sensors That Turn Quantities Into Numbers

Chapter 11 defined the sensor chain: a quantity becomes a signal, the signal becomes counts or digital data, and a transducer equation turns the numbers back into the quantity. Each sensor below is one version of that chain, and a wrong reading means one link to test.

### Potentiometer

A **potentiometer** is a three-terminal variable resistor: a resistive track with a sliding contact, the wiper, whose voltage moves between the two end voltages as the shaft turns. It is Chapter 11's voltage divider with a knob, and the simplest angle sensor. Wire it as in Chapter 10 (outer legs to `3V3(OUT)` and `AGND`, wiper to GP26) and read `ADC(Pin(26))`. The companion book's [ADC Explorer](https://dmccreary.github.io/learning-micropython/sims/adc-potentiometer-explorer/) lets you turn a virtual knob first. If the track is linear, the transducer equation is a straight line through zero.

#### Potentiometer Angle

\[ \theta = \frac{\text{raw}}{65535} \times \theta_\text{travel} \]

where:

- \( \theta \) is the shaft angle, in degrees
- \( \text{raw} \) is the `read_u16()` reading, in counts
- \( \theta_\text{travel} \) is the full travel of the shaft, in degrees (about 270° for many panel-mount knobs, so check the data sheet)

With a 270° knob, a reading of 40000 gives \( 40000 / 65535 \times 270 = 164.8° \). Check it with a protractor at two positions, because a real track is only roughly linear. A hobby servo hides a potentiometer like this inside its case.

### Onboard Temperature Sensor

The **onboard temperature sensor** is a sensor built into the Pico's chip that reports the chip's own temperature through an ADC channel. In MicroPython you reach it with `ADC(ADC.CORE_TEMP)`. Older firmware used `ADC(4)`, and the MicroPython [RP2 quick reference](https://docs.micropython.org/en/latest/rp2/quickref.html) describes the current form. The sensor's voltage is about 0.706 V at 27 °C and falls by about 1.72 mV for each degree of warming, according to the RP2040 data sheet. Check the RP2350 data sheet for your Pico 2 W, because the constants are typical values. That is a transducer equation with a negative slope: \( T = 27 - (V - 0.706)/0.001721 \).

The program reads the channel, converts counts to volts with the Chapter 10 ratio, and applies the equation.

```python
from machine import ADC
import time

sensor = ADC(ADC.CORE_TEMP)

while True:
    raw_counts = sensor.read_u16()
    voltage_v = raw_counts / 65535 * 3.3
    temp_c = 27 - (voltage_v - 0.706) / 0.001721
    print(round(temp_c, 1), "C")
    time.sleep(1)
```

Predict first. A reading near 14020 counts is 0.706 V, which is 27 °C. One converter step is about 0.81 mV, or about 0.5 °C, so the printed values jump in half-degree steps. Expect a value a few degrees above the room's air, because the sensor reports the chip, which warms itself. Its accuracy is only a few degrees (check the data sheet), so use it to ask "is the chip hot?" and compare it with a reference thermometer before trusting it further. Chapter 13 shows how to calibrate it.

### Ultrasonic Distance Sensor

An **ultrasonic distance sensor** measures distance by timing an echo: it sends a burst of sound too high to hear and reports how long the burst takes to return from the nearest hard surface. The common module is the HC-SR04. Sound travels the distance twice, out and back, so the distance is half the round-trip time times the speed of sound. Wire it as below, with Chapter 11's conservative echo divider protecting the pin.

| HC-SR04 pin | Connects to | Why |
|---|---|---|
| VCC | `VBUS` (pin 40), about 5 V | The module runs from 5 V |
| GND | GND (pin 3) | Shared ground |
| TRIG | GP2 (pin 4) | A 3.3 V output starts a measurement (most modules accept this, so check yours) |
| ECHO | 2.2 kΩ to GP3 (pin 5), and 3.3 kΩ from GP3 to GND | The 5 V echo becomes 3.00 V at the pin |

The program sends a 10 µs pulse on the trigger pin, then uses `time_pulse_us` to measure how long the echo pin stays HIGH, in microseconds. A negative result means no echo arrived before the 30 000 µs timeout, so the function returns `None`. Otherwise it multiplies the time by 0.0343 cm/µs (343 m/s at 20 °C) and halves it.

```python
from machine import Pin, time_pulse_us
import time

trigger = Pin(2, Pin.OUT)
echo = Pin(3, Pin.IN)

def read_distance_cm():
    trigger.value(0)
    time.sleep_us(5)
    trigger.value(1)
    time.sleep_us(10)
    trigger.value(0)
    echo_us = time_pulse_us(echo, 1, 30000)
    if echo_us < 0:
        return None
    return echo_us * 0.0343 / 2

while True:
    distance_cm = read_distance_cm()
    if distance_cm is None:
        print("no echo")
    else:
        print(round(distance_cm, 1), "cm")
    time.sleep(0.5)
```

**Worked example.** A flat book sits 30 cm away, and later the module reports an echo of 5830 µs.

**Step 1: Predict the 30 cm echo.** The round trip is 0.60 m, so \( t = 0.60 / 343 = 1749\ \mu\text{s} \), and the program should print about 30 cm.

**Step 2: Convert 5830 µs.** \( d = 5830 \times 0.0343 / 2 = 100.0\ \text{cm} \). The companion book's shortcut \( t/58 \) gives 100.5 cm, because 58 is rounded.

**Step 3: Question the assumption.** A common approximation for the speed of sound is \( c \approx 331.3 + 0.606\,T \) m/s, with \( T \) in °C. In a 0 °C garage the same 5830 µs means \( 5830 \times 0.03313 / 2 = 96.6\ \text{cm} \), so code that assumes 343 m/s over-reads by about 3.5%. Check against a tape measure at two distances and note the air temperature.

Soft, thin, or steeply angled surfaces may return no echo, so a `None` is sometimes a result and not a fault. Check the working range in the data sheet. The companion book covers the sensor in [HC-SR04 ultrasonic distance sensor](https://dmccreary.github.io/learning-micropython/chapters/09-temp-distance-sensors/#hc-sr04-ultrasonic-distance-sensor), with an [Ultrasonic Ranging](https://dmccreary.github.io/learning-micropython/sims/ultrasonic-ranging/) MicroSim. Its example may wire the echo straight to a pin, so add the divider.

### Accelerometer

An **accelerometer** is a sensor that measures acceleration along one or more axes, in units of g, where 1 g is 9.81 m/s². It cannot tell gravity from motion. A board lying still reads 1 g along its vertical axis, so a still accelerometer measures *tilt*, and a moving one measures motion mixed with tilt. For a mechanical engineer that means link angles and vibration.

With the board still and its z axis near vertical, the tilt about the other axis is \( \theta = \arctan(a_x / a_z) \). A module that reads \( a_x = 0.500 \) g and \( a_z = 0.866 \) g gives \( \theta = \arctan(0.500 / 0.866) = 30.0° \). Check it against a protractor. Most modules talk over the I2C bus from Chapter 10 and need a third-party driver, so register addresses and scale factors come from the data sheet, and an assistant's guess is a claim to check. The companion book covers [accelerometers](https://dmccreary.github.io/learning-micropython/chapters/10-motion-light-sensors/#accelerometers-sensing-motion-and-tilt) with an [Accelerometer Axes](https://dmccreary.github.io/learning-micropython/sims/accelerometer-axes/) MicroSim.

### Load Cell

A **load cell** is a force sensor: a metal body that bends very slightly under load, with strain gauges bonded to it that change resistance as it bends. Its output is tiny. A typical rating is a few millivolts per volt of supply at full load (the label gives the exact figure), so a cell rated at 2 mV/V on 3.3 V produces only \( 2 \times 3.3 = 6.6 \) mV. The Pico's converter has 0.81 mV steps, so that is about eight steps across the whole range. A load cell is therefore read through an amplifier module with its own high-resolution converter, such as the common HX711 board, and not straight into a pin.

Libraries for those modules are third-party, and an assistant may name functions that do not exist (Chapter 8's invented library function), so read the library's source. Turn the output into a force with known masses and a straight-line fit, which is the calibration in Chapter 13. A 2.00 kg mass weighs \( 2.00 \times 9.81 = 19.6 \) N.

## Actuators That Turn Commands Into Motion

### Actuator

An **actuator** is a device that converts energy, here electrical energy, into motion or force when a command tells it to. The robot arm book uses the same definition and notes that the word covers a bare motor and also a package that adds gears, a sensor, and a controller. The Pico has no actuator of its own. It has pins that can carry a *command* and cannot carry the *energy* the motion needs.

That splits every actuator circuit into two paths.

- The **signal path** carries information: a pulse width, a direction bit, or a PWM duty from a Pico pin. It carries a few milliamps at most, at 3.3 V.
- The **power path** carries energy: a separate supply wired to the actuator or its driver, rated for the actuator's current.

The two paths meet at one wire, the shared ground. A signal voltage means something only relative to a zero, so the actuator's supply ground must be joined to a Pico GND pin. Without that join, the actuator has no common zero against which to read the pulse, and the typical symptoms are twitching or no motion. Every actuator in this chapter has the same chain: the program drives a pin, the pin's signal reaches the actuator (through a driver for a motor), the supply powers it, the grounds are joined, and the actuator moves a load.

!!! mascot-thinking "The Pin Sends the Message, the Supply Is the Muscle"
    ![Gage thinking](../../img/mascot/thinking.png){ class="mascot-admonition-img" }
    A message with no muscle goes nowhere, and muscle with no message does nothing. When an actuator misbehaves, first ask which of the two is missing. That one question halves the search.

The table lists the two actuators you will drive from the Pico.

| Actuator | What you command | What you must add | The Pico pin's job |
|---|---|---|---|
| Servo motor | An angle, as a pulse width | A separate supply matching the servo's label, with a shared ground | One signal pin |
| DC motor | Speed and direction | A motor driver, a separate motor supply, and a shared ground | PWM and direction inputs to the driver |

Stepper motors, which move in counted steps, are a third kind, and the companion book's [Motors and servos](https://dmccreary.github.io/learning-micropython/chapters/12-motors-servos-steppers/) chapter covers them. The robot arm book's [Actuators](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#actuators) section compares the families used in arms, and its [Gears and torque](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#gears-and-torque) section covers what the actuator does to the mechanism.

**Worked example.** Why can a Pico pin command a small hobby servo but not power it? Suppose the servo's data sheet lists a stall current of 0.7 A at 5 V. That value is illustrative, and your servo's label and data sheet are the authority.

**Step 1: Power the servo can demand.** \( P = V\,I = 5\ \text{V} \times 0.7\ \text{A} = 3.5\ \text{W} \).

**Step 2: Power a pin can give.** Chapter 11's rule is 5 mA or less from a pin, at 3.3 V: \( P = 3.3\ \text{V} \times 0.005\ \text{A} = 16.5\ \text{mW} \).

**Step 3: Compare.** \( 3.5\ \text{W} / 0.0165\ \text{W} \approx 212 \). The servo can ask for about two hundred times the power a pin can supply, and `3V3(OUT)` is limited too. Chapter 10's rule also keeps a servo off the board's own USB supply. So the servo gets its own supply, rated with margin above its stall current, and the pin carries only the pulse.

The supply label must match the servo's label, and the signal and supply grounds must be joined before anything moves. Chapter 11's safety check, items 2 and 8, covers both, and a continuity test between the two grounds with the power off confirms the join. The simulation in the last section of this chapter uses this chain to practice finding a broken link.

### Servo Motor

A **servo motor**, here a hobby servo, is a small DC motor, a gearbox, a position sensor, and a control circuit in one case, built to hold a shaft at a commanded angle. You command it with a PWM pulse repeated every 20 ms (50 Hz). A pulse of 1.0 ms asks for one end of travel, 1.5 ms for the middle, and 2.0 ms for the other end, as the robot arm book's [hobby servo](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#hobby-servo) section describes. Some servos use a wider range, and a continuous-rotation servo reads the pulse as a speed, so check your data sheet. The three wires are signal, supply positive, and ground, and the colors vary by brand.

The duty fraction is the pulse width divided by the 20 ms period, and `duty_u16` takes that fraction times 65535, as in Chapter 10. The function below maps an angle to a 1.0 to 2.0 ms pulse and clamps the angle to 0 to 180°. The loop moves between 60° and 120° in one-second steps. Wire the signal to GP16 (pin 21), power the servo from its own supply, and join that supply's ground to a Pico GND pin such as pin 38.

```python
from machine import Pin, PWM
import time

servo = PWM(Pin(16))
servo.freq(50)

def angle_to_duty(angle_deg):
    angle_deg = max(0, min(180, angle_deg))
    pulse_ms = 1.0 + angle_deg / 180
    return round(pulse_ms / 20 * 65535)

for angle_deg in (90, 60, 120, 90):
    servo.duty_u16(angle_to_duty(angle_deg))
    time.sleep(1)
```

**Worked example.** Predict the numbers before you run the program, then check them with a meter.

**Step 1: Duty for each angle.** At 90° the pulse is 1.5 ms, so \( 1.5 / 20 \times 65535 = 4915 \). At 60° the pulse is 1.333 ms and the duty is 4369, and at 120° it is 1.667 ms and 5461.

**Step 2: Predict the meter.** A DC meter between the signal pin and ground averages the pulses to the duty fraction times 3.3 V, so expect about 0.25 V at 90°.

**Step 3: Predict the motion.** The shaft goes to the middle, 30° one way, 30° the other way, and back. The table gives the full range.

| Angle | Pulse (ms) | `duty_u16` |
|---|---|---|
| 0° | 1.00 | 3277 |
| 45° | 1.25 | 4096 |
| 90° | 1.50 | 4915 |
| 135° | 1.75 | 5734 |
| 180° | 2.00 | 6554 |

!!! mascot-warning "A Humming Servo Is Pushing a Wall"
    ![Gage warning](../../img/mascot/warning.png){ class="mascot-admonition-img" }
    A servo told to go beyond what its mechanism allows keeps pushing, draws high current, runs hot, and can strip its gears. Start at 90°, widen the range in 10° steps, and at the first hum, shrink the allowed angles in code.

**Full arms.** This code is for the Pico-and-servo two-joint arm, not for the lab's full arms. The Feetech SO-ARM101 kit (STS3215 servos) and the Hiwonder SO-ARM101 kit (HX-10HM and HX-30HM servos) use serial bus servos, which take packets and not a pulse width, as the robot arm book's [serial bus servo](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#serial-bus-servo) section explains. Before any command moves either arm, name which arm, read the supply label and never mix the kits' supplies, check the emergency stop, and complete the sign-up procedure, as Chapter 11 lists.

### DC Motor

A **DC motor** is a motor that spins continuously when a voltage is applied. Its speed rises roughly with the applied voltage, and reversing the polarity reverses the direction. The current it draws depends on the load: small when it spins freely and large when the load stops it, a condition called stall. Ohm's law does not describe it, as Chapter 11 warned.

Unlike a servo, a bare DC motor has no position sensor, so it cannot hold an angle and your program cannot learn where the shaft is. It also contains coils, and switching a coil off can produce a short voltage spike that damages the electronics driving it, which is why a Pico pin never drives one directly. The companion book describes the family in [DC motors](https://dmccreary.github.io/learning-micropython/chapters/12-motors-servos-steppers/#dc-motors-the-free-spinners) and explains the spike in [back-EMF and flyback diodes](https://dmccreary.github.io/learning-micropython/chapters/12-motors-servos-steppers/#back-emf-and-flyback-diodes), and the robot arm book describes the [DC motor](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#dc-motor) in its actuator chapter.

### Motor Driver

A **motor driver** is a circuit between the Pico and a DC motor that switches the motor's own supply under the control of small logic signals. Inside is usually an H-bridge, four switches arranged so that current can run through the motor in either direction. The Pico's pins go to the driver's logic inputs, the motor supply to its supply input, and the motor to its outputs, so the driver, not the pin, carries the motor's current. The companion book explains the [H-bridge](https://dmccreary.github.io/learning-micropython/chapters/12-motors-servos-steppers/#h-bridge-bidirectional-motor-control) and compares [driver chips](https://dmccreary.github.io/learning-micropython/chapters/12-motors-servos-steppers/#l293d-drv8833-and-l298n-motor-driver-ics), and the robot arm book shows the [motor controller](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#motor-controller) inside an arm.

Pin names differ by module, so read yours. For a driver with two inputs per motor, a common scheme is PWM on IN1 and LOW on IN2 for forward, with the roles swapped for reverse, but check your driver's truth table. Wire IN1 to GP18 (pin 24) and IN2 to GP19 (pin 25). Those pins keep clear of the servo's GP16, because PWM channels work in pairs that share a frequency (GP16 and GP17 are one pair, and GP18 and GP19 the next; check the data sheet). Give the driver a motor supply that matches the motor's label, join its ground to a Pico GND pin such as pin 23, and check that it accepts 3.3 V logic.

```python
from machine import Pin, PWM
import time

in1 = PWM(Pin(18))
in2 = Pin(19, Pin.OUT)

in1.freq(1000)
in2.value(0)

in1.duty_u16(32768)
time.sleep(2)
in1.duty_u16(0)
```

Predict that the motor runs forward for two seconds and stops. At 50% duty on a 6 V motor supply it sees an average of \( 0.5 \times 6 = 3 \) V, so it turns slower than at full duty, by an amount that depends on the load. Measure the supply at the driver while the motor runs, because a weak supply sags under load and slows the motor.

### Feedback Control Idea

The **feedback control idea** is to measure what the actuator actually did, compare it with what you wanted, and use the difference to choose the next command, over and over. An *open loop* program sends a command and hopes. A *closed loop* program sends a command, measures, corrects, and repeats. The difference is the error, the target minus the measurement, and the simplest rule makes each correction proportional to it.

A hobby servo closes a loop inside its case, but your program cannot read that position. To close a loop of your own, add a sensor on the joint, such as the potentiometer above. The robot arm book explains [position feedback](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#feedback-how-a-joint-knows-what-it-is-doing) for arms.

The program below simulates the loop, so it runs on a computer or a Pico. Each step moves a joint a fraction of the remaining error, the gain, toward its target.

```python
target_deg = 90.0
measured_deg = 60.0
gain = 0.5

for step in range(6):
    error_deg = target_deg - measured_deg
    measured_deg += gain * error_deg
    print(step, error_deg, round(measured_deg, 2))
```

Predict the first three lines: `0 30.0 75.0`, `1 15.0 82.5`, and `2 7.5 86.25`. Each step halves the error, so the joint closes in on 90°. Then set the gain to 2.0 and predict again: the joint jumps to 120°, then 60°, then 120°, and never settles. A correction that is too strong overshoots, which is why real controllers choose their gain with care, as the robot arm book's [PID control](https://dmccreary.github.io/robot-arm/chapters/05-actuators-and-sensors/#pid-control) section shows.

## Finding the Fault

### Hardware Fault Isolation

**Hardware fault isolation** is the method of narrowing a failure to one of three places by running tests whose results you predicted. The suspects are the *hardware* (wiring, power, ground, a part), the *software* (the code and its numbers), and a wrong *assumption* (something you believed about a part, the board, or the physics that is not true). You do not find the fault by staring. You split the actuator chain from the Actuator section in half, test the middle, and keep the half that still fails.

| Suspect | Typical clue | Quick test |
|---|---|---|
| Hardware | A meter reading differs from your prediction, or the behavior changes when you wiggle a wire | Meter on the supply at the part, continuity between grounds, swap in a known-good part |
| Software | The program runs but the pin never changes, or an error message names a line | Print the raw values, run the Chapter 10 blink, put a meter on the signal pin |
| Assumption | Everything tests fine, yet the results are wrong by a steady factor | Re-read the data sheet, check the units and the temperature, measure a known case |

**Worked example.** The servo on GP16 does not move. The program runs and prints no error.

**Step 1: Test the power path.** Put the meter on the servo's supply and ground pins at the servo. It reads 0.0 V, not the predicted 5.0 V, so the fault is in the hardware supply path and the code is not the first suspect. Fix the connection and test again.

**Step 2: Test the ground join.** With 5.0 V restored, power down, set the meter to continuity, and touch the supply ground and Pico pin 38. Silence means the grounds are not joined, another hardware fault.

**Step 3: Test the signal.** With the join fixed and the servo still dead, put the meter between GP16 and ground. At 90° expect about 0.25 V. A reading of 0.00 V points to the software, such as the wrong pin number. A reading near 0.25 V means the signal is fine, so swap in a known-good servo and re-read the data sheet for the pulse range.

!!! mascot-tip "Swap One Thing at a Time"
    ![Gage tip](../../img/mascot/tip.png){ class="mascot-admonition-img" }
    Replace a single suspect with a known-good one: another servo, or the Chapter 10 blink program on the same pin. The swap that fixes the problem names the guilty link, and changing two things at once hides which one mattered.

An assistant helps once you bring evidence. Name the board and list the measurements: "I am using a Raspberry Pi Pico 2 W with MicroPython. A hobby servo on GP16 does not move. The servo supply reads 5.0 V, ground continuity beeps, and GP16 averages 0.00 V. Give three likely causes, cheapest test first." Treat the reply as a claim and run the tests, as in Chapter 8's [AI-assisted debugging](../08-errors-ai-code-debugging/index.md#ai-assisted-debugging). The companion book lists [common wiring errors](https://dmccreary.github.io/learning-micropython/chapters/21-file-systems-debugging/#common-wiring-errors) and a [debugging strategy](https://dmccreary.github.io/learning-micropython/chapters/21-file-systems-debugging/#debugging-strategy-finding-bugs-systematically).

Assistants repeat a few wrong assumptions, so test these on sight.

| Claim an assistant may make | The check |
|---|---|
| "Wire the HC-SR04 echo straight to the Pico." | The echo is about 5 V, so use the divider and measure 3.00 V at the pin |
| "Power the servo from the Pico's 3.3 V or 5 V pin." | Use a separate supply that matches the label, with a shared ground |
| "A 0.5 to 2.5 ms pulse covers 0 to 180°." | It depends on the servo, so start with 1.0 to 2.0 ms and clamp the angle |
| "Distance is the echo time divided by 58." | That assumes air at about 20 °C, and a cold room changes the result by a few percent |
| "`ADC(4)` gives the room temperature." | It gives the chip's temperature, a few degrees above the air |

The simulation below practices the three-way split on nine faults.

#### Diagram: Actuator Chain Fault Finder

<iframe src="../../sims/actuator-chain-fault-finder/main.html" width="100%" height="582px" scrolling="no"></iframe>

[Run Actuator Chain Fault Finder Fullscreen](../../sims/actuator-chain-fault-finder/main.html){ .md-button .md-button--primary }

<details markdown="1">
<summary>Actuator Chain Fault Finder</summary>
Type: microsim
**sim-id:** actuator-chain-fault-finder<br/>
**Library:** p5.js<br/>
**Status:** Specified<br/>
**Bloom Level:** Analyze<br/>
**Bloom Verb:** attribute<br/>
**Learning Objective:** The learner will attribute each of nine servo and motor symptoms to the failing link in the command-to-motion chain and to a hardware, software, or assumption fault, using the supplied meter readings, in 7 of 9 scenarios.

**Prerequisites:** actuator, signal path, power path, shared ground, servo motor and its 1.0 to 2.0 ms pulse range, DC motor, motor driver, stall, hardware fault isolation and its three suspects (hardware, software, assumption), the predicted 0.25 V average at 90° (all defined in the chapter above this block).

**Evidence of Mastery:** For each of the 9 scenarios the learner commits two choices: the failing link from six, and the fault category from three. A scenario is correct when both choices match the answer columns in the Content table. Mastery is 7 of 9 correct on the first attempt. Reading the meter readings and the chain labels is exploration, not evidence.

**Misconceptions:** (1) A silent servo means the code is wrong. (2) A pin can power a small actuator. (3) A supply that reads correctly with no load will read correctly under load. (4) If the code runs without an error message, the code is correct. (5) A servo can be commanded to any angle from 0° to 180° without harm.

**Instructional Rationale:** An Analyze objective asks the learner to separate a symptom into its parts, so each scenario gives the evidence and requires two distinctions: where in the chain, and what kind of fault. Committing both before the answer appears makes the learner use the readings, and the next scenario changes the setup so the answer cannot be guessed from the last one.

**Content:**

The chain has six links, named as the learner sees them:

| Link | Meaning |
|---|---|
| L1 Program | The code, including pin numbers, pulse widths, and branches |
| L2 Signal pin and wire | The Pico pin and the wire to the actuator or driver input |
| L3 Driver | The motor driver (present only in the motor scenarios) |
| L4 Supply | The separate supply and its wiring to the actuator or driver |
| L5 Ground join | The connection between the supply ground and a Pico GND pin |
| L6 Actuator and load | The servo or motor and what it moves |

The three categories are Hardware (wiring, power, ground, a part), Software (code logic or values), and Assumption (a belief about a part, board, or physics that is not true).

Servo scenarios use a hobby servo on GP16 (pin 21), a separate supply labeled 5 V, and a ground join to Pico pin 38. Motor scenarios use a DC motor through a driver with IN1 on GP18 (pin 24) and IN2 on GP19 (pin 25), a separate 6 V motor supply, and a ground join to Pico pin 23. A meter on a PWM signal reads about its duty fraction times 3.3 V.

The 9 scenarios, in fixed order:

| # | Setup and symptom | Readings given | Failing link | Category | Why (shown as feedback) |
|---|---|---|---|---|---|
| 1 | Servo at 90°. Nothing moves and there is no sound. | Supply at the servo connector: 0.0 V (the supply switch is on). Ground continuity: beeps. GP16 to ground: 0.25 V. | L4 Supply | Hardware | The signal is present and the grounds are joined, but the servo has no power, so the supply path is broken. |
| 2 | Servo at 90°. It twitches and jitters. | Supply at the servo: 5.0 V. Ground continuity: silent. GP16 to ground: 0.25 V. | L5 Ground join | Hardware | Power and signal are fine, but without a shared ground the servo has no common zero for the pulse. |
| 3 | Servo at 90°. Nothing moves and the program prints no error. | Supply: 5.0 V. Ground continuity: beeps. GP16 to ground: 0.00 V. The code contains `PWM(Pin(15))`. | L1 Program | Software | The pulses are on GP15, not GP16, so the code drives the wrong pin. |
| 4 | Servo commanded to 0° and 180°. It reaches 90° properly, but it hums and gets warm at the ends. | Supply: 5.0 V. Ground continuity: beeps. GP16 averages 0.41 V at 180°, from a 2.5 ms pulse. The data sheet says travel is 1.0 to 2.0 ms. | L1 Program | Assumption | The code assumed a 0.5 to 2.5 ms range, so it commands past the servo's travel and the servo pushes on its end stop. |
| 5 | DC motor at 50% duty. The motor does not turn. | Motor supply at the driver: 6.0 V. IN1 averages 1.65 V and IN2 reads 0.00 V. The driver outputs read 0.0 V. | L3 Driver | Hardware | The inputs and supply are right, but the driver produces no output, so the driver is not enabled or has failed (check its data sheet). |
| 6 | DC motor. Forward works, but the reverse command makes the motor run forward again. | During the forward command: IN1 averages 1.65 V and IN2 reads 0.00 V. During the reverse command: IN1 averages 1.65 V and IN2 reads 0.00 V. | L1 Program | Software | The driver received the same inputs both times, so the reverse branch never changes the pins. |
| 7 | DC motor at 50% duty. It starts and then slows nearly to a stop when the load is added. | Motor supply: 6.0 V with the motor free, 3.1 V with the load on. IN1 and IN2 are as commanded. | L4 Supply | Assumption | The supply was assumed to deliver the stall current, but it sags under load, so a supply with a higher current rating is needed. |
| 8 | Servo at 90°. Nothing moves. | Supply: 5.0 V. Ground continuity: beeps. GP16 to ground: 0.25 V. The signal at the servo's connector: 0.00 V. | L2 Signal pin and wire | Hardware | The pin outputs the pulse, but it never reaches the servo, so the jumper or its breadboard row is open. |
| 9 | Servo at 90° with the arm link attached. It buzzes and sags without reaching the angle. | Supply under load: 5.0 V. Ground continuity: beeps. GP16 to ground: 0.25 V. The servo reaches 90° with the link removed. | L6 Actuator and load | Assumption | Power and signal are correct, so the servo's torque was assumed to be enough for the load, and it is not. |

**Provenance:** Every reading is computed or invented for this sim and is labeled "illustrative" on screen. The 0.25 V, 0.41 V, and 1.65 V averages come from the duty fraction times 3.3 V (7.5%, 12.5%, and 50%). The pin numbers come from the chapter's wiring text and Chapter 10's pin table. The three categories and the power and signal path come from the chapter sections Actuator and Hardware Fault Isolation.

**Rules:** Each scenario has exactly one failing link and one category. The readings are consistent with the failing link only. A meter reading on a PWM signal is the duty fraction times 3.3 V, so a 1.5 ms pulse on a 20 ms period reads 0.25 V (rounded from 0.2475 V). A supply reading of 0.0 V at the actuator means the supply path is open. A ground continuity that is silent means the grounds are not joined. A scenario is correct only when the link and the category are both correct.

**Learner Activity:**

1. The learner reads scenario 1: the setup, the symptom, and the three readings, with the chain of six links shown.
2. The learner chooses one failing link and one category and presses Check.
3. The sim shows whether each choice is right, the answer, and the Why sentence, and the failing link is marked on the chain.
4. The learner presses Next and repeats for scenarios 2 to 9.
5. After scenario 9, the sim lists the scenarios the learner missed with their Why sentences. The learner should notice that the readings, not the symptom alone, point to the link.

**Feedback:** Nine scenarios, fixed order, two attempts each. Correct: "Correct: <link>, <category>. <Why>". Incorrect on the first attempt: "Not quite. Hint: compare each reading with the prediction in the chapter, and ask which link first disagrees." The hint says which of the two choices is wrong without naming the answer. After the second wrong attempt the answer and the Why sentence are shown, and the scenario counts as missed. The score counts first-attempt correct scenarios only, shown as "Correct: n of 9". The summary says "Mastery reached" when the score is 7 or more, and otherwise says "Re-read the Actuator and Hardware Fault Isolation sections and try again".

**Starting State:** Scenario 1 with the six-link chain unmarked, the three readings visible, and the question "Which link is failing, and what kind of fault is it?"

**Chapter Anchors:** The chapter states the signal path and power path, the shared ground rule, the servo's 1.0 to 2.0 ms pulse range and 20 ms period, the 0.25 V average at 90° (duty 4915), GP16 (pin 21) for the servo with ground at pin 38, GP18 and GP19 for the driver inputs, the 3.5 W and 16.5 mW power comparison, and the three suspects (hardware, software, assumption).
</details>

!!! mascot-celebration "You Can Sense, Move, and Isolate a Fault"
    ![Gage celebrating](../../img/mascot/celebration.png){ class="mascot-admonition-img" }
    You can now turn an echo time into a distance and an ADC count into an angle or a temperature, command a servo by pulse width, and keep a motor on its own supply behind a driver. Better still, you can split a dead build into hardware, software, or assumption with tests you predicted, and that skill is what keeps a lab moving.

## Key Takeaways

- A sensor chain turns a quantity into a signal, then counts, then a number through a transducer equation. When a reading is wrong, test one link at a time.
- A linear potentiometer gives \( \theta = (\text{raw}/65535)\,\theta_\text{travel} \). The onboard temperature sensor reads the chip, in half-degree steps, with an accuracy of a few degrees.
- An HC-SR04 distance is \( \text{echo time} \times 0.0343 / 2 \) cm at about 20 °C. Its echo wire needs the 2.2 kΩ and 3.3 kΩ divider (3.00 V), and cold air changes the result by a few percent.
- A still accelerometer measures tilt from gravity. A load cell gives only millivolts, so it needs an amplifier module and calibration with known masses.
- An actuator turns a command into motion. The pin carries the signal, a separate supply carries the power, and the grounds are joined.
- A hobby servo takes a 20 ms period with a 1.0 to 2.0 ms pulse, so `duty_u16` runs from about 3277 to 6554. Clamp the angle and start at 90°.
- A DC motor needs a motor driver, a separate supply, and a shared ground. Check the driver's truth table and logic voltage.
- Feedback means measure, compare with the target, and correct. Too strong a gain overshoots.
- Hardware fault isolation splits a failure into hardware, software, or assumption with tests whose results you predicted, one change at a time.
- Neither full arm is controlled by this chapter's code. Name the arm, read the supply label, never mix supplies, check the emergency stop, and sign up before any motion.
- An assistant's sensor and motor code is a claim. Name the board and test the echo wire, the supply, the pulse range, and the units.
