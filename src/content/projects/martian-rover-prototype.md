---
title: "Martian Rover Prototype: Power, Traversal & Robotic Arm Subsystems"
subtitle: "Subsystem Architecture for Desert Terrains (University Rover Challenge)"
category: "Robotics"
status: "Competition Prototype"
featured: true
order: 1
date: "Apr 2024 – Dec 2024"
summary: "Engineered high-current power distribution, robust BLDC motor traversal electronics, and a 6-DOF robotic manipulator for a harsh-environment planetary rover prototype with Team Vyadh."
tags:
  - "ROS 2"
  - "STM32"
  - "Power Distribution"
  - "Robotic Arm"
  - "CAN Bus"
  - "Embedded C"
hardware:
  - "STM32F407 Microcontroller"
  - "High-current MOSFET Power Distribution Board (Custom PCB)"
  - "RoboClaw Motor Controllers"
  - "Planetary Gearbox BLDC Motors"
  - "Multi-turn Absolute Encoders"
software:
  - "ROS 2 (Robot Operating System)"
  - "Embedded C / HAL"
  - "MoveIt 2 Kinematics"
  - "Python Telemetry & Diagnostics"
metrics:
  - label: "Payload Capacity"
    value: "12.5 kg"
  - label: "Bus Voltage"
    value: "24V / 40A Peak"
  - label: "Joint Precision"
    value: "0.25°"
  - label: "Max Incline"
    value: "35° Grade"
repo: "https://github.com/aniruddh-chowdhury"
---

## 1. Motivation and Problem Statement
Planetary exploration rovers must operate in unstructured desert terrains characterized by steep sandy inclines, high ambient temperature swings, fine particulate dust, and non-line-of-sight RF multipath interference. During the University Rover Challenge (URC) and Indian Rover Challenge (IRC) competitions, rovers must complete autonomous transit across rough boulder fields, service equipment panels with high dexterity, and retrieve biological soil samples.

As a Core Committee Member within the Electrical Subsystem of **Team Vyadh**, the challenge was to eliminate single-point power failures, manage high stall currents across six drive motors, and deliver sub-millimeter repeatable manipulation for the rover's robotic arm without thermal shutdowns or telemetry drops.

## 2. Requirements and Constraints
* **Continuous Power Delivery:** Supply a regulated 24V bus supporting up to 40A peak transient spikes during high-torque boulder climbing, while isolating sensitive 5V/3.3V logic systems.
* **Traversal Reliability:** Maintain deterministic motor control across six rocker-bogie wheels with zero CAN bus collisions or brownout resets during simultaneous stall events.
* **Manipulator Kinematics:** Drive a 6-DOF robotic arm capable of lifting a 5 kg mass at full 0.85m reach, with precision inverse-kinematic positioning for precision tool interaction.
* **Harsh-Environment Sealing:** Enclosures rated against dust ingress, thermal throttling mitigation through passive conduction heatsinking, and modular quick-disconnect wire harnesses.

## 3. System Architecture
The electrical architecture is divided into three isolated domains:

```
[24V 6S LiPo Battery Pack] ──┬──> [High-Current PDB & Shunt Sensors] ──> [6x BLDC Wheel Drives]
                             │
                             ├──> [Robotic Arm Power Bus (DC-DC)]  ──> [6x Joint Actuators]
                             │
                             └──> [Isolated Regulators (5V / 3.3V)] ──> [STM32 + Jetson + Sensors]
                                                                                ▲
                                                                          [CAN Bus 2.0B]
```

1. **High-Voltage Battery & Power Distribution Domain:** Centralizes fused circuit protection, current sensing, and solid-state emergency e-stop disconnects.
2. **Compute & Communication Backbone:** An onboard NVIDIA Jetson for ROS 2 perception and trajectory execution, bridged via CAN 2.0B to low-level STM32 microcontrollers managing hardware timing.
3. **Actuation & Feedback Domain:** Closed-loop magnetic encoder feedback polled at 100 Hz, with differential drive velocity commands regulated by localized PID controllers.

## 4. Hardware and Software Implementation
* **Custom Power Distribution Board (PDB):** Designed with 4-layer 2oz copper pours to minimize trace resistance and resistive heating. Integrated low-side current shunts with INA219 monitors over I2C, providing real-time telemetry on voltage sag and amperage draw.
* **Microcontroller Firmware:** Developed in bare-metal Embedded C with FreeRTOS tasks partitioned into:
  * High-priority PID motor control loops (1 kHz interrupt frequency).
  * CAN bus frame transmission and arbitration handler (500 kbps baud rate).
  * Safety supervisor: detects battery under-voltage (<19.8V) and thermal thresholds (>75°C) to command graceful safe-mode stops.
* **Manipulator Control (ROS 2 & MoveIt 2):** Developed URDF kinematics models for the 6-DOF manipulator, executing inverse kinematics via Trac-IK solvers. Integrated soft velocity limits to prevent joint inertia backlash on abrupt stops.

## 5. Engineering Decisions and Trade-Offs
* **CAN Bus vs. RS-485:** Selected CAN 2.0B over RS-485 for the subsystem bus due to its non-destructive bitwise arbitration and hardware-level CRC error detection, ensuring that safety-critical e-stop frames preempt sensor telemetry.
* **Independent Arm Actuation vs. Centralized Drivers:** Placed custom dual-channel motor driver boards near joint clusters rather than running bulky high-current wires through the slip rings, reducing arm mass moments of inertia by 18%.
* **Solid-State E-Stop vs. Mechanical Relay:** Replaced heavy mechanical contactors with an N-channel power MOSFET array in high-side configuration with gate driver isolation, eliminating contact chatter under extreme vibration.

## 6. Implementation & Field Testing
The prototype was validated through rigorous field tests in rocky quarry environments replicating Martian regolith:
* Calibrated rocker-bogie differential articulation across 30 cm step obstacles.
* Instrumented continuous 90-minute stress tests measuring junction temperatures and battery discharge curves.
* Configured ROS 2 nodes for joint trajectory controllers and integrated ROS 2 telemetry topics with our terrestrial ground control station (GCS).

## 7. Validation and Results
* **Current Stability:** Maximum measured trace temperature stayed under 48°C at 35A sustained draw during uphill traversal.
* **Zero Brownouts:** Dedicated logic power decoupling capacitors (1000 µF low-ESR electrolytic + ferrite bead LC filters) prevented resets during peak current reversals.
* **Manipulator Accuracy:** Achieved ±1.5 mm end-effector positioning repeatability across 50 consecutive pick-and-place cycles of sample containers.

## 8. Limitations and Future Work
* **Slip-Ring Bandwidth:** High-frequency video feeds from arm-mounted inspection cameras occasionally suffered packet dropouts across the 12-channel slip ring, suggesting an optical slip ring or wireless 60GHz bridge is needed for future revisions.
* **Adaptive Soil Estimation:** Future iterations could incorporate motor torque current estimation to compute terramechanics slip ratios and adjust individual wheel RPM autonomously on soft sand.

## 9. References and Source-Code Links
* Team Vyadh Technical System Documentation (VIT University Rover Team).
* University Rover Challenge Technical Rules & Design Benchmark Requirements.
* ROS 2 MoveIt 2 Framework: Multi-DOF Manipulator Inverse Kinematic Controls.
