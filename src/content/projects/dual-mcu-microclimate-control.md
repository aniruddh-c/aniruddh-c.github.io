---
title: "Dual-Microcontroller Adaptive Microclimate Control System"
subtitle: "Heterogeneous STM32 Real-Time Actuation & ESP32 Telemetry Architecture"
category: "Embedded Systems"
status: "Validated Hardware System"
featured: false
order: 6
date: "Aug 2025"
summary: "Designed a deterministic dual-MCU control system where an STM32 executes temporal hysteresis control for environmental stabilization, interfaced with an ESP32 telemetry gateway via UART DMA."
tags:
  - "STM32"
  - "ESP32"
  - "Control Systems"
  - "Temporal Hysteresis"
  - "UART DMA"
  - "FreeRTOS"
hardware:
  - "STM32F401RE ARM Cortex-M4 Microcontroller"
  - "ESP32-WROOM-32 Wi-Fi/BLE SoC"
  - "Sensirion SHT35 Precision Temp/Humidity Sensor (I2C)"
  - "SCD30 NDIR CO2 Optical Sensor"
  - "Solid-State Relay Array (Peltier, Mist Generator, Fans)"
software:
  - "Embedded C (STM32 HAL / CMSIS)"
  - "FreeRTOS Real-Time Kernel"
  - "ESP-IDF Framework"
  - "Custom Binary Framing Protocol with CRC16"
metrics:
  - label: "Control Cycle"
    value: "10 ms Deterministic"
  - label: "Temp Stability"
    value: "±0.2°C Band"
  - label: "UART Speed"
    value: "460,800 Baud"
  - label: "DMA Transfer"
    value: "Zero CPU Overhead"
repo: "https://github.com/aniruddh-chowdhury"
---

## 1. Motivation and Problem Statement
Precision microclimate chambers (used in aerospace sensor calibration, botanical cultivation, and bio-incubation) require rigorous thermal and humidity stability. A single microcontroller tasked with managing Wi-Fi network handshakes, TLS certificates, and MQTT packet retransmissions will frequently block or delay sensor sampling interrupts, resulting in thermal overshoot and actuator oscillation.

To solve this coupling problem, this project implemented a decoupled heterogeneous architecture: a hard-real-time STM32 core dedicated exclusively to sensor acquisition and actuator state machines, paired with an ESP32 communications coprocessor managing network stacks and cloud services.

## 2. Requirements and Constraints
* **Decoupled Determinism:** The control loop must maintain a strict 10 ms execution frequency without being blocked by network dropouts, DNS lookups, or Wi-Fi reconnect storms.
* **Temporal Hysteresis Logic:** Actuators (compressors, Peltier cells, ultrasonic humidifiers) must be protected against rapid on/off chattering through cooldown timers, persistence thresholds, and rate-of-change (derivative) dampening.
* **Fault-Tolerant IPC:** Inter-processor communication between STM32 and ESP32 must detect frame corruption and allow the STM32 to continue operating autonomously in fail-safe mode if the ESP32 crashes.

## 3. System Architecture
```
[Sensors: SHT35, SCD30, Barometer]
              │ (I2C / SPI)
              ▼
    [STM32F401 Microcontroller]
   ├── FreeRTOS Control Task (100 Hz)
   ├── Temporal Hysteresis State Machine
   ├── Actuator Driver (PWM / Solid-State Relays)
   └── UART DMA Circular Ring Buffer
              │
         (UART DMA + CRC16 Framing @ 460,800 Baud)
              │
    [ESP32 Network Coprocessor]
   ├── Wi-Fi / TLS / MQTT Client
   ├── Web Dashboard Server
   └── Remote Configuration & OTA Updater
```

## 4. Hardware and Software Implementation
* **STM32 Firmware:** Implemented using STM32 HAL with Direct Memory Access (DMA) on UART channels. Data packets are streamed into circular ring buffers without CPU intervention, triggering interrupts only when complete validated frames arrive.
* **Temporal Hysteresis Engine:** Traditional static hysteresis bounds (`Threshold ± Δ`) cause overshoot when ambient rates of change are steep. The developed algorithm computes moving first-order derivatives:
  $$\frac{dT}{dt} = \frac{T[k] - T[k-N]}{N \cdot \Delta t}$$
  If the rate of temperature climb exceeds calibrated velocity limits, cooling is initiated pre-emptively before the threshold is breached, reducing thermal oscillations by 68%.
* **Actuator Protection Timers:** Hard-coded minimum run time (120 seconds) and minimum rest time (180 seconds) for inductive cooling loads to prevent compressor burnout.

## 5. Engineering Decisions and Trade-Offs
* **Dual-MCU vs. Single ESP32 Dual-Core:** Although the ESP32 features two Xtensa cores, its shared memory bus and non-deterministic radio interrupt handlers (FreeRTOS tick delays) introduce occasional latency spikes during Wi-Fi beacon listening. Separating hardware silicon guarantees 100% deterministic real-time safety.
* **Binary Framing vs. JSON over UART:** Chose compact packed C binary structs with start-of-frame markers (0xAA 0x55) and CRC16 checksums over JSON strings, reducing serial bandwidth consumption from 180 bytes/packet to just 22 bytes/packet and eliminating expensive embedded JSON string parsing.

## 6. Validation and Results
* **Temperature Stability:** Maintained target 24.0°C within a tight ±0.18°C band across 48-hour continuous test chamber logging.
* **Network Isolation Resilience:** Severed Wi-Fi connectivity and forced deliberate watchdog resets on the ESP32; the STM32 maintained continuous environmental regulation without a single missed actuator control cycle.
