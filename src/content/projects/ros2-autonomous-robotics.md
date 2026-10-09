---
title: "ROS 2 Autonomous Navigation & Real-Time Control Architecture"
subtitle: "Heterogeneous Compute Architecture for High-Reliability Mobile Robotics"
category: "Autonomous Systems"
status: "In Progress (Target: Dec 2026 – Jan 2027)"
featured: true
order: 2
date: "2026 – Present (Active Development)"
summary: "Designing a modular ROS 2 architecture combining Nav2 path planning, Micro-ROS microcontroller execution, and deterministic DDS QoS policies for autonomous navigation across unstructured environments."
tags:
  - "ROS 2"
  - "Nav2"
  - "Micro-ROS"
  - "DDS QoS"
  - "C++20"
  - "Sensor Fusion"
hardware:
  - "NVIDIA Jetson Orin Nano (SBC Host)"
  - "STM32H7 Dual-Core ARM Cortex-M7/M4 (Real-Time Node)"
  - "Livox Mid-360 3D LiDAR"
  - "BNO085 9-DOF IMU"
  - "Direct-Drive In-Wheel Hub Motors"
software:
  - "ROS 2 Humble / Iron"
  - "Nav2 Navigation Stack (Behavior Trees)"
  - "Micro-ROS (eProsima Client)"
  - "Fast-DDS Middleware"
  - "Robot Localization (Extended Kalman Filter)"
metrics:
  - label: "Loop Latency"
    value: "< 2.5 ms (Target)"
  - label: "State Frequency"
    value: "200 Hz IMU"
  - label: "QoS Policy"
    value: "Deterministic Real-Time"
  - label: "Status"
    value: "Milestone 3 / 5"
repo: "https://github.com/aniruddh-chowdhury"
---

> **Development Status Notice:** This research project is actively underway with a targeted validation and completion window of December 2026 to mid-January 2027. Preliminary architectural benchmarks and node prototypes are operational; complete hardware-in-the-loop validation is currently ongoing.

## 1. Motivation and Problem Statement
Autonomous mobile robots deployed in challenging terrestrial or off-road conditions require simultaneous execution of high-level probabilistic path planners (such as Dijkstra / A* / costmap evaluations) and deterministic, jitter-free motor commutation loops. Monolithic architectures that run all control logic on a single operating system often encounter non-deterministic scheduling latencies, memory locks, or driver interruptions that lead to odometry drift and erratic trajectory tracking.

The objective of this research is to architect and evaluate a heterogeneous ROS 2 framework that physically separates non-real-time cognitive processing from hard real-time actuation using Micro-ROS on ARM Cortex-M7 microcontrollers, bridged by custom Data Distribution Service (DDS) Quality of Service (QoS) profiles.

## 2. Requirements and Constraints
* **Hard Real-Time Motor Loop:** Microcontroller execution of low-level velocity commands with maximum acceptable jitter under 250 microseconds.
* **Low-Latency Sensor Ingestion:** Ingest 9-DOF IMU updates at 200 Hz and 3D LiDAR point clouds at 10 Hz without dropping critical state messages.
* **DDS Network Reliability:** Ensure zero packet drops for emergency safety topics over lossy wireless/UART links, while allowing graceful best-effort drops for high-bandwidth raw sensor frames.
* **Costmap Resolution:** Support 3D voxel grid costmaps with 0.05m cell resolution running within a 15W compute budget on an edge SBC.

## 3. System Architecture
The computing pipeline is organized hierarchically:

```
[High-Level Edge SBC: Jetson Orin]
   ├── 3D LiDAR SLAM (Fast-LIO / Cartographer)
   ├── Global / Local Costmap Generation
   └── Nav2 Behavior Tree Navigator
          │
     (Fast-DDS over Ethernet / Micro-ROS Agent)
          │
[Low-Level MCU: STM32H7 Dual-Core]
   ├── Core M7: Micro-ROS Node + EKF Odometry Fusion (200 Hz)
   ├── Core M4: Hardware PWM Motor Inverters + Current Clamping (10 kHz)
   └── Hardware Watchdog & Safe-State Monitor
```

## 4. Hardware and Software Implementation
* **Host Compute Node:** NVIDIA Jetson Orin Nano running Ubuntu 22.04 LTS and ROS 2 Humble. Hosts the Nav2 planning stack, behavior tree engines, and LiDAR point cloud filtering pipelines.
* **Micro-ROS Real-Time Node:** Implemented on an STM32H743ZI microcontroller running FreeRTOS. Integrates eProsima Micro-ROS client over serial transport at 921,600 baud, exposing native ROS 2 publishers (`/odometry/unfiltered`, `/joint_states`) and subscribers (`/cmd_vel`).
* **Sensor Fusion Pipeline:** An Extended Kalman Filter (EKF) combining wheel encoder pulses, optical flow odometry, and BNO085 orientation vectors to produce continuous state estimates even during momentary slip conditions.

## 5. Engineering Decisions and Trade-Offs
* **Micro-ROS vs. Custom Serial Protocol:** While custom binary serial framing has marginally lower packet overhead, Micro-ROS eliminates manual serialization, supports ROS 2 topic introspection natively, and allows direct participation in ROS 2 node lifecycles (`unconfigured`, `inactive`, `active`).
* **DDS QoS Tailoring:** Configured `RELIABLE` with `TRANSIENT_LOCAL` durability for system configuration parameters and safety heartbeats, but selected `BEST_EFFORT` with shallow history depth (depth = 1) for raw sensor feeds to prevent buffer bloat and latency spikes.
* **Behavior Trees vs. Finite State Machines (FSMs):** Adopted Nav2 Behavior Trees to allow dynamic recovery behaviors (such as clearing costmaps, backing up, or executing in-place rotations) without state-explosion or brittle transitions common to traditional FSMs.

## 6. Implementation Milestones & Timeline
* **Milestone 1 (Completed):** ROS 2 simulation environment constructed in Gazebo Fortress with custom URDF and sensor plugins.
* **Milestone 2 (Completed):** Micro-ROS agent-client communication benchmarked on STM32H7; latency and memory footprint characterized.
* **Milestone 3 (In Progress):** EKF sensor fusion integration and multi-rate odometry synchronization.
* **Milestone 4 (Target: November 2026):** Field test integration on physical robotic platform across outdoor obstacle courses.
* **Milestone 5 (Target: Dec 2026 – Jan 2027):** Complete system benchmarking, jitter analysis publication, and open-source release of hardware-agnostic Micro-ROS bridge configurations.

## 7. Preliminary Validation and Results
* **Communication Round-Trip:** Micro-ROS publisher-to-subscriber round-trip delay measured at 2.1 ms over high-speed UART transport.
* **Memory Footprint:** Client memory usage on STM32H7 constrained to under 48 KB RAM, easily fitting within the 1 MB SRAM budget.
* **Simulation Navigation:** Zero collisions observed in 100 simulated trials across dense clutter environments using Nav2 MPPI (Model Predictive Path Integral) controller.

## 8. Limitations and Future Work
* Currently optimizing point cloud voxelization filters on GPU to decrease Jetson CPU utilization from 65% down to under 30%.
* Exploring hardware-accelerated time synchronization (PTP IEEE 1588) to synchronize camera exposure triggers with LiDAR sweeps.

## 9. References and Source-Code Links
* ROS 2 Documentation & Nav2 Architecture Specifications (Open Robotics).
* eProsima Micro-ROS: Architecture and Embedded Client Protocol Reference.
* Thrun, Burgard, Fox, *Probabilistic Robotics*, MIT Press.
