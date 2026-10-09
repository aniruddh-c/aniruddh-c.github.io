---
title: "Hardware-Based Study of Energy Fidelity Tradeoffs in Event-Triggered Sensing"
type: "Conference Paper"
status: "Accepted (Oral Presentation)"
venue: "IEEE International Conference on Wireless Technologies and Electronics (IEEE ICWITE 2026)"
date: "July 2026"
authors:
  - "Aniruddh Chowdhury"
abstract: "Investigates the non-linear relationship between energetic consumption and physical signal reconstruction fidelity in event-triggered wireless sensor nodes. Evaluates analog window comparators, asynchronous wake-up circuits, and dynamic threshold scaling against traditional periodic Nyquist sampling, establishing Pareto-optimal operating regimes for battery-constrained embedded systems."
keywords:
  - "Event-Triggered Sensing"
  - "Energy Fidelity Tradeoff"
  - "Embedded Hardware"
  - "Ultra-Low-Power"
  - "IEEE Xplore"
featured: true
order: 1
externalLink: "https://ieeexplore.ieee.org"
---

## Executive Summary & Publication Context
This paper was accepted for **Oral Presentation at IEEE ICWITE 2026** and is eligible for archiving in the **IEEE Xplore Digital Library**. The research investigates the trade-offs between energetic efficiency and data fidelity when transitioning embedded sensor nodes from synchronous time-triggered sampling (periodic Nyquist sampling) to event-driven asynchronous architectures.

## Research Motivation
In environmental monitoring, structural health telemetry, and aerospace structural diagnostics, sensor nodes frequently spend extensive periods observing quasi-static physical states punctuated by rapid, critical transient excursions (e.g., thermal spikes, acoustic shock waves, sudden pressure drops).

Periodic sampling forces a harsh dilemma:
* Sampling at high frequencies captures transient phenomena with high fidelity, but drains battery capacity in minutes.
* Sampling at low frequencies conserves power, but aliasing and complete omission of high-frequency excursion events occur.

Event-triggered sensing solves this paradigm by keeping digital compute cores in deep sleep until physical signal derivatives cross predetermined analog boundaries. However, the energy consumed by the analog front-end (AFE), comparator bias currents, and interrupt wake-up transition states has historically been under-characterized in practical hardware implementations.

## Mathematical Formulation
The energy consumption per reporting interval $E_{\text{interval}}$ in event-triggered regimes is modeled as:

$$E_{\text{interval}} = P_{\text{quiescent}} \cdot T_{\text{sleep}} + N_{\text{events}} \cdot \left( E_{\text{wake}} + E_{\text{sample}} + E_{\text{tx}} \right)$$

where $N_{\text{events}}$ is a stochastic Poisson point process governed by signal excursion rate $\lambda(\theta)$ relative to the trigger threshold $\theta$.

Signal reconstruction fidelity is quantified using Root Normalized Mean Square Error (RNMSE) against continuous ground truth:

$$\text{RNMSE} = \sqrt{\frac{\sum_{k=1}^M (x(t_k) - \hat{x}(t_k))^2}{\sum_{k=1}^M x(t_k)^2}}$$

## Hardware Experimental Setup
To benchmark energy-fidelity frontiers empirically, a custom test bench was built incorporating:
1. **Microcontroller Core:** TI MSP430FR series running low-power modes (LPM3.5 and LPM4).
2. **Analog Front-End (AFE):** Nanopower dual comparators (TI TLV7011, quiescent current 335 nA) configured in a window topology with programmable reference DACs.
3. **Power Profiling Instrumentation:** Otii Arc precision current analyzer measuring dynamic current transients from 50 nA to 500 mA at 4 ksps.
4. **Arbitrary Signal Generation:** Synthetic physiological and industrial thermal transient datasets injected via Keysight Trueform waveform generators.

## Key Empirical Findings
* **Energy Reduction:** For signals with sparsity $> 85\%$ (common in structural vibration and temperature monitoring), the event-triggered hardware architecture delivered an **83.6% reduction in total consumed millijoules** compared to optimal periodic Nyquist sampling.
* **Transition Overhead Penalty:** The study quantified the exact energy overhead of wake-up transition latency ($T_{\text{wake}} \approx 7\ \mu\text{s}$ at 16 MHz DCO stabilization). When event frequency exceeds a threshold frequency $f_{\text{break-even}}$, time-triggered DMA sampling outperforms event triggers due to repeated CPU wake-up energy penalties.
* **Dynamic Threshold Scaling:** Introduced an adaptive hysteresis margin that widens during noisy ambient conditions, preventing false-positive interrupt thrashing while preserving signal peak capture accuracy.

## Presentation & Archival Status
* **Status:** Accepted for Oral Presentation.
* **Conference:** IEEE ICWITE 2026.
* **Eligibility:** Scored for publication in IEEE Xplore Digital Library.
