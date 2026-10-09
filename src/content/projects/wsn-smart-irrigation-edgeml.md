---
title: "Wireless Sensor Network for Intelligent Adaptive Irrigation"
subtitle: "Hybrid MSP430 + ESP32 Edge ML Decision Architecture (Patent Pending)"
category: "Embedded Systems & Edge ML"
status: "Patent Pending"
featured: false
order: 9
date: "Jun 2025 – Jun 2026"
summary: "Engineered a dual-layer decision architecture combining ultra-low-power MSP430 physical sensor nodes, ESP32 mesh routing, and quantized Edge ML models for water conservation and adaptive regulation."
tags:
  - "MSP430"
  - "ESP32"
  - "Edge ML"
  - "Mesh Network"
  - "WSN"
  - "Patent Pending"
hardware:
  - "TI MSP430FR2433 Low-Power MCU Nodes"
  - "ESP32 Mesh Gateway Routers"
  - "Capacitive Soil Moisture & Dielectric Sensors"
  - "Solar Harvester with Supercapacitor Buffer"
software:
  - "Embedded C (TI Code Composer Studio)"
  - "ESP-MESH Protocol"
  - "TensorFlow Lite for Microcontrollers (TFLM)"
  - "Quantized Random Forest / Decision Tree Classifier"
metrics:
  - label: "Water Savings"
    value: "38% vs. Scheduled"
  - label: "Node Lifespan"
    value: "Perpetual Solar / Supercap"
  - label: "Model Size"
    value: "14.2 KB Quantized"
  - label: "Network Topology"
    value: "Multi-Hop Self-Healing"
patentUrl: "/research/wsn-smart-irrigation-system/"
---

## 1. Motivation and Problem Statement
Traditional automated irrigation systems rely on simplistic static timers or raw threshold triggers. These methods lead to heavy water wastage during rain events, fail to account for evapotranspiration rates, and ignore soil moisture retention dynamics across varying soil strata.

The engineering challenge was to build a resilient, battery-less wireless sensor network (WSN) that deploys dual-layer decision logic: physical hardware bounds at the edge sensor node, combined with light machine learning models running on local mesh gateways to forecast moisture depletion and schedule optimal valve actuation.

## 2. Requirements and Constraints
* **Energy Autonomous Nodes:** Sensor nodes must harvest solar energy and operate on supercapacitor storage without regular battery replacements.
* **Dual-Layer Intelligence:** Sensor nodes must execute immediate fail-safe shutoffs locally if flooding occurs, while the mesh gateway runs predictive ML inference combining humidity, ambient light, temperature history, and soil capacitance.
* **Self-Healing Mesh:** Support self-configuring multi-hop communications to navigate topological obstructions across vast agricultural fields.

## 3. System Architecture
```
[Distributed Edge Field Nodes (MSP430)]
   ├── Solar Cell + Supercapacitor Energy Harvester
   ├── Capacitive Soil Moisture & Temperature (I2C)
   └── Sub-GHz / Low-Power RF Broadcast
               │ (Low-Power Transmissions)
               ▼
[Cluster Gateway Node (ESP32 ESP-MESH)]
   ├── Multi-Hop Mesh Aggregator
   ├── TFLM Quantized Decision Engine (14.2 KB)
   │     └── Inputs: Soil Cap, Solar Flux, Hist Temp, Vapor Pressure
   └── Adaptive Actuation Controller (Solenoid Valve Driver)
```

## 4. Hardware and Software Implementation
* **Ultra-Low-Power Field Nodes:** Powered by TI MSP430FR2433 with FRAM. The firmware spends 99.7% of its cycle in LPM3 deep sleep, waking every 10 minutes to sample capacitive probes via 10-bit ADC before broadcasting a 12-byte payload.
* **Edge ML Model Deployment:** Trained a compact multi-variable regression model in scikit-learn, converted into fixed-point integer weights using TensorFlow Lite for Microcontrollers. The model predicts the moisture depletion curve for the next 6 hours, calculating exact volumetric water needs.
* **Solar Energy Management:** Integrated a Texas Instruments BQ25570 nano-power boost charger IC to harvest ambient light down to 100 lux, storing charge in dual 50F supercapacitors.

## 5. Engineering Decisions and Trade-Offs
* **Capacitive vs. Resistive Probes:** Avoided cheap resistive probes which corrode rapidly due to electrolysis. Designed custom PCB capacitive trace geometry conformally coated in solder mask, ensuring zero copper exposure and multi-year calibration stability.
* **Local Edge ML vs. Cloud Analytics:** Local gateway inference eliminates recurring cellular cloud subscription fees and guarantees system operation during telecom blackouts.

## 6. Validation and Results
* Deployed a 12-node test network over a 3-month testing cycle. Achieved a verified 38% reduction in water usage compared to standard timer-based irrigation while maintaining optimal root-zone soil saturation.
* The proprietary dual-layer decision architecture and energy-harvesting control method was filed as an invention patent (Patent Pending) with the Indian Patent Office.
