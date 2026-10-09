---
title: "FRAM-Based Tamper-Proof Thermal Exceedance Logger"
subtitle: "Hardware-Enforced Cryptographic Cold-Chain Verification (Patent Published)"
category: "Embedded Systems"
status: "Patent Published"
featured: true
order: 3
date: "Jan 2026 – Jun 2026"
summary: "Architected an ultra-low-power, tamper-evident thermal logger utilizing MSP430 Ferroelectric RAM (FRAM) with irreversible hardware memory locking and cryptographic record binding for pharmaceutical cold-chain custody."
tags:
  - "MSP430"
  - "FRAM"
  - "Cryptography"
  - "Ultra-Low-Power"
  - "Hardware Security"
  - "Patent Published"
hardware:
  - "TI MSP430FR5969 Ultra-Low-Power MCU with 64KB FRAM"
  - "TMP117 0.1°C NIST-Traceable Temperature Sensor"
  - "Hardware-Isolated Tamper Detection Switches"
  - "Coin-Cell CR2032 Power Source"
software:
  - "MSP430 Embedded C / DriverLib"
  - "Hardware MPFS (Memory Protection File System) Controller"
  - "HMAC-SHA256 Cryptographic Primitives"
  - "Custom Python Host Verification CLI"
metrics:
  - label: "Standby Current"
    value: "< 1.2 µA"
  - label: "Write Endurance"
    value: "10^15 Cycles"
  - label: "Battery Life"
    value: "> 3.5 Years"
  - label: "Tamper Response"
    value: "Single-Cycle Lock"
patentUrl: "/research/fram-thermal-exceedance-logger/"
---

## 1. Motivation and Problem Statement
Biologics, mRNA vaccines, and precision aerospace adhesives require strict temperature bounds throughout logistical transit. Conventional flash-based data loggers present two vulnerabilities:
1. High erase/write energy costs severely limit battery lifetime.
2. Software-only audit logs can be overwritten, erased, or manipulated by malicious actors in transit who alter timestamps or temperature readings prior to inspection.

The objective was to design a hardware-rooted logging platform where temperature exceedance records become physically immutable once committed, using the unique non-volatile endurance and write speed of Ferroelectric RAM (FRAM).

## 2. Requirements and Constraints
* **Ultra-Low Power Budget:** Total continuous average consumption must remain under 2 µA on a single CR2032 coin cell (220 mAh) to guarantee multi-year shelf life.
* **Tamper-Evident Immutability:** Once an exceedance event occurs, the record must be irreversibly locked in hardware such that even a firmware compromise cannot erase the violation.
* **High-Accuracy Sensing:** ±0.1°C thermal accuracy across the critical -40°C to +85°C industrial temperature envelope.
* **Non-Repudiation:** Every log entry must include cryptographic binding (HMAC) linking timestamp, device serial number, and sensor readings to prevent replay attacks.

## 3. System Architecture
The architecture leverages TI MSP430FR architecture with hardware Memory Protection Unit (MPU) segmentation:

```
[TMP117 Temperature Sensor]
         │ (I2C Alert Line / DMA Trigger)
         ▼
[MSP430FR5969 (LPM3.5 Sleep Mode: 0.4 µA)]
   ├── Active State Transition on Exceedance Alert
   ├── Hardware HMAC Digest Calculation
   ├── Atomic Write to FRAM Exceedance Ring Buffer
   └── MPU Register Inversion (Hardware-Enforced Irreversible Write-Lock)
```

## 4. Hardware and Software Implementation
* **Ferroelectric RAM (FRAM) Advantages:** Unlike Flash memory, which requires high-voltage charge pumps (consuming 10–20 mA during sector write) and block-erase cycles, FRAM allows byte-level writes at 8 MHz bus speeds consuming less than 100 µA/MHz with virtually infinite endurance (10¹⁵ cycles).
* **Hardware-Enforced Irreversible Locking:** The system employs the MSP430's integrated Memory Protection Unit (MPU). When an exceedance event is logged and verified, the firmware commits the record and immediately writes a locked configuration key to the MPU register, transforming the memory sector into Read-Only hardware memory until an entire hardware power-on-reset and factory cryptographic re-authorization occurs.
* **Cryptographic Record Binding:** Each entry is formatted as a 32-byte struct containing UTC timestamp, signed sensor data, consecutive event counter, and an HMAC-SHA256 digest derived from a pre-provisioned device root key securely stored in protected memory.

## 5. Engineering Decisions and Trade-Offs
* **FRAM vs. EEPROM:** EEPROM has write latencies of ~5 ms and limited write cycles (100k–1M). FRAM completes writes in 125 nanoseconds without page buffers, preventing data corruption if the battery is forcibly removed during an active logging transaction.
* **Hardware Interrupt Driven vs. Polling:** Configured the TMP117's internal digital comparator to pull a hardware GPIO line low only when temperature breaches pre-programmed thresholds. The MCU remains in LPM3.5 deep sleep (0.4 µA) between samples rather than waking up periodically to execute analog-to-digital conversions.
* **Symmetric HMAC vs. Asymmetric RSA/ECC:** Asymmetric cryptography would require seconds of compute time on a 16-bit 16 MHz microcontroller, draining millions of microjoules per transaction. Optimized HMAC-SHA256 was computed in under 4.2 ms with a total energy expenditure of just 12 microjoules per exceedance record.

## 6. Implementation & Benchmarking
* Fabricated double-sided 2-layer prototype PCBs (dimensions: 32 mm x 24 mm) conformally coated against moisture condensation.
* Conducted environmental chamber thermal tests cycling between -25°C and +70°C to characterize crystal oscillator drift and battery voltage sag under sub-zero conditions.
* Implemented a host Python verification utility that interrogates the device over NFC/UART, validates the HMAC signature chain, and outputs a certified audit certificate.

## 7. Validation and Results
* **Current Consumption:** Achieved 1.18 µA standby current at 3.0V in deep-sleep mode with RTC clock active.
* **Tamper Proofing:** Zero successful record overwrite attempts during fault-injection and flash reprogramming tests; the hardware MPU successfully intercepted all illegal write instructions, triggering a secure NMI (Non-Maskable Interrupt).
* **Patent Publication:** The underlying irreversible hardware-locking memory architecture was recognized and officially published by the Indian Patent Office.

## 8. Limitations and Future Work
* Future hardware spins will evaluate integration of an energy-harvesting RF frontend (such as passive RFID / NFC ISO 15693) to enable batteryless operation during long-term cryogenic storage.
* Expanding memory segmentation to record multi-axis shock and tilt profiles alongside thermal exceedance.

## 9. References and Source-Code Links
* Official Patent Publication Record (Indian Patent Office).
* Texas Instruments MSP430FR59xx Ultra-Low-Power FRAM Microcontroller User Guide.
* NIST Special Publication 800-107: Recommendation for Using Cryptographic Hash Algorithms.
