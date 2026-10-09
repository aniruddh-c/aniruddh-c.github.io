---
title: "Heterogeneous Compute & Real-Time DDS QoS Architecture for ROS 2 Autonomous Navigation"
type: "Research Initiative"
status: "In Progress"
venue: "Target Peer-Reviewed Robotics Venue"
date: "Active (2026)"
targetCompletion: "December 2026 – Mid-January 2027"
authors:
  - "Aniruddh Chowdhury"
abstract: "Investigates architectural decoupling of real-time kinematic actuation and non-real-time probabilistic path planning in ROS 2. Proposes a heterogeneous edge topology integrating Micro-ROS on ARM Cortex-M7 with tailored Data Distribution Service (DDS) Quality of Service (QoS) profiles to guarantee sub-millisecond control determinism during high-bandwidth 3D LiDAR SLAM in unstructured outdoor environments."
keywords:
  - "ROS 2"
  - "Micro-ROS"
  - "DDS Quality of Service"
  - "Autonomous Navigation"
  - "Real-Time Systems"
featured: true
order: 5
---

> **Active Research Status Notice:** This research initiative is currently in progress, with targeted completion and formal manuscript submission slated for the **December 2026 to mid-January 2027** window. The experimental framework, simulation pipelines, and Micro-ROS communication benchmarks described below represent verified ongoing milestones.

## Research Context & Long-Term Trajectory
This research project represents a primary technical cornerstone leading toward competitive graduate research applications (Target: Fall 2028 MS/Ph.D. programs in Robotics and Autonomous Systems).

As mobile autonomous platforms scale to higher speeds and harsher terrains, the software architecture bridging high-level spatial perception (3D LiDAR, stereo visual odometry, costmap planning) and low-level physical dynamics (field-oriented motor control, wheel odometry synchronization, emergency stopping) faces severe timing contention.

## Fundamental Research Questions
1. **Timing Contention in Monolithic ROS 2:** When high-bandwidth sensor topics (such as 3D LiDAR point clouds at 10 Hz / 50 MB/s) saturate Linux kernel network sockets, how much jitter is induced in the publish-subscribe pipeline of safety-critical velocity command topics (`/cmd_vel`)?
2. **Deterministic Micro-ROS Partitioning:** Can offloading low-level joint states and IMU integration to a dedicated bare-metal or FreeRTOS ARM Cortex-M7 core using Micro-ROS reduce control loop latency standard deviation to $< 50\ \mu\text{s}$ under peak CPU load on the host SBC?
3. **QoS Profile Optimization:** What exact configuration of DDS Reliability, Durability, History Depth, and Deadline QoS policies achieves the optimal Pareto boundary between wireless telemetry packet loss and deterministic state estimation?

## Architectural Formulation & System Diagram
```
+-------------------------------------------------------------------+
|               HIGH-LEVEL COGNITIVE COMPUTE (SBC)                  |
|                                                                   |
|   +-------------------+                +----------------------+   |
|   | 3D LiDAR Points   |                | Nav2 Planner Server  |   |
|   | (BEST_EFFORT QoS) |                | (RELIABLE QoS)       |   |
|   +---------+---------+                +----------+-----------+   |
|             |                                     |               |
|             v                                     v               |
|   +-------------------+                +----------------------+   |
|   | Costmap 3D Voxel  |                | Behavior Tree Engine |   |
|   +---------+---------+                +----------+-----------+   |
+-------------|-------------------------------------|---------------+
              |                                     |
              |       Fast-DDS Middleware Bus       |
              +------------------+------------------+
                                 |
                                 v  (UART / Micro-ROS Agent)
+-------------------------------------------------------------------+
|             HARD REAL-TIME EMBEDDED NODE (Cortex-M7)              |
|                                                                   |
|   +------------------------+        +-------------------------+   |
|   | Micro-ROS Client Node  | <----> | 200 Hz EKF Sensor Fusion|   |
|   +-----------+------------+        +------------+------------+   |
|               |                                  |                |
|               v                                  v                |
|   +-----------------------------------------------------------+   |
|   | Deterministic Actuation Loop (10 kHz PWM Current Clamping)|   |
|   +-----------------------------------------------------------+   |
+-------------------------------------------------------------------+
```

## Methodology & Experimental Milestones
* **Phase 1: Simulation & Jitter Benchmarking (Completed):** Built high-fidelity physical simulation in Gazebo Fortress with simulated ROS 2 topic traffic generation. Benchmark measured baseline Linux CFS scheduler latency spikes up to 45 ms during heavy point-cloud processing.
* **Phase 2: Micro-ROS Integration & IPC Characterization (Completed):** Implemented Micro-ROS client stack on STM32H7 hardware. Measured round-trip communication delays across serial, SPI, and Ethernet transports.
* **Phase 3: Sensor Fusion & Multi-Rate Synchronization (Active):** Developing an Extended Kalman Filter (EKF) to fuse high-frequency IMU vectors (200 Hz) with low-frequency visual-inertial odometry updates.
* **Phase 4: Physical Hardware-in-the-Loop Validation (Scheduled: Nov 2026):** Deploying the complete compute architecture onto an outdoor mobile rover platform navigating challenging sandy and rocky terrain.
* **Phase 5: Manuscript Finalization (Target: Dec 2026 – mid-Jan 2027):** Consolidating empirical timing metrics, CPU utilization profiles, and trajectory tracking error distributions for peer-reviewed conference submission.

## Anticipated Contributions
* A mathematically characterized DDS QoS profile matrix optimized for heterogeneous SBC-to-MCU robotics architectures.
* An open-source, reproducible reference design for Micro-ROS integration with the Nav2 behavior tree planning framework.
* Empirical validation demonstrating deterministic sub-millisecond motion control during peak perception workloads.
