---
title: "Assistive 6-DOF Robotic Feeding Manipulator"
subtitle: "Context-Aware Food Acquisition & Mouth Detection for Motor Impairments"
category: "Robotics"
status: "Functional Prototype"
featured: false
order: 5
date: "May 2025"
summary: "Designed and built an assistive robotic arm combining inverse kinematics with OpenCV face/mouth detection to deliver safe, dignified, and context-aware feeding assistance for individuals with tetraplegia."
tags:
  - "Raspberry Pi"
  - "Robotic Arm"
  - "OpenCV"
  - "Inverse Kinematics"
  - "Python"
  - "Assistive Tech"
hardware:
  - "6-DOF Robotic Arm with High-Torque Metal Servos"
  - "Raspberry Pi 4 Model B (4GB RAM)"
  - "Wide-Angle HD Camera Module"
  - "Soft-Tip Silicone Food Gripper / Utensil End-Effector"
  - "Dedicated 5V 10A Servo Power Supply"
software:
  - "Python 3.10"
  - "OpenCV Computer Vision Library"
  - "MediaPipe Face Mesh (Facial Landmark Detection)"
  - "Analytical Inverse Kinematics Engine"
metrics:
  - label: "Mouth Detection"
    value: "30 FPS Real-Time"
  - label: "Stop Safety Distance"
    value: "25 mm Threshold"
  - label: "Degrees of Freedom"
    value: "6 DOF"
  - label: "End-Effector Precision"
    value: "±2.0 mm"
repo: "https://github.com/aniruddh-chowdhury"
---

## 1. Motivation and Problem Statement
Individuals living with severe motor impairments, spinal cord injuries, or tetraplegia frequently depend on human caregivers for mealtime assistance. Existing assistive commercial robotic feeding platforms are often prohibitive in cost and rigid in trajectory execution, lacking adaptive awareness of user head movement, mouth openness, or hesitation.

The goal was to design an affordable, safety-centric assistive feeding manipulator that leverages vision-based closed-loop mouth tracking to guide a meal spoon gently toward the user and immediately abort or hold position if the user pulls back or turns away.

## 2. Requirements and Constraints
* **Human-Centric Safety:** Velocity near user's face must be restricted to < 20 mm/s. The arm must halt instantaneously if the user closes their mouth or rotates their head beyond 15 degrees.
* **Low-Latency Vision:** Real-time mouth landmark detection at > 25 frames per second on embedded hardware (Raspberry Pi 4) without requiring power-hungry desktop GPUs.
* **Smooth Kinematics:** Jitter-free trajectory generation with continuous acceleration profiles to prevent spilling liquid or semi-solid foods.
* **Affordable Hardware Bill of Materials:** Sub-$300 component cost to ensure accessibility for low-resource assistive environments.

## 3. System Architecture
```
[HD Camera Stream] ──> [MediaPipe Face Mesh] ──> [Mouth Aspect Ratio (MAR) & 3D Pose]
                                                               │
                                                               ▼
[Safety Supervisor State Machine] <─── [Distance / Engagement Check]
         │
         ▼ (Interpolated Target Position)
[Inverse Kinematics Solver (Analytical 6-DOF)]
         │
         ▼ (PWM Signals @ 50 Hz)
[PCA9685 Servo Driver] ──> [6x Metal-Gear Robotic Joint Servos]
```

## 4. Hardware and Software Implementation
* **Vision Pipeline:** Utilized lightweight facial landmark tracking (MediaPipe Face Mesh) to compute Mouth Aspect Ratio (MAR) and head orientation yaw/pitch/roll angles. A dedicated bounding zone around lips establishes the 3D target waypoint.
* **Analytical Inverse Kinematics:** Derived closed-form analytical geometric kinematic equations for the 6-DOF arm. Solving analytically on embedded ARM CPU took under 0.8 ms per cycle—far faster and more deterministic than numerical Jacobian iterative solvers.
* **Safety State Machine:** Implemented four hierarchical operational states:
  * `IDLE`: Resting at plate level.
  * `SCOOP`: Navigating to pre-mapped bowl coordinates and acquiring food item.
  * `TRANSIT`: Moving to standby distance (120 mm from user face).
  * `FEED`: Approaching user mouth only while mouth remains open (MAR > 0.45) and head is aligned.
  * `EMERGENCY RETRACT`: Immediate 100mm backward pull if sudden forward movement or face loss occurs.

## 5. Engineering Decisions and Trade-Offs
* **Analytical IK vs. Numerical (Damped Least Squares):** Numerical IK can fall into singularities or oscillate between branches. Analytical closed-form solution mathematically guarantees predictable joint angles and near-zero compute latency.
* **Soft Silicone Spoon vs. Rigid Utensil:** Incorporated a compliance flex-joint at the wrist and food-grade silicone spoon to ensure mechanical cushioning even in the event of an unexpected head nod.

## 6. Validation and Results
* Successfully demonstrated reliable food transfer across 40 consecutive test trials with zero face collisions.
* Latency between user mouth-closing and manipulator cessation was benchmarked at under 65 milliseconds, well within human comfort safety tolerances.

## 7. Limitations and Future Work
* Integrating eye-gaze tracking to allow users to select specific food compartments on multi-course plates without vocal cues.
* Transitioning from hobby RC servos to high-resolution brushless actuators with integrated current sensing for direct tactile torque feedback.
