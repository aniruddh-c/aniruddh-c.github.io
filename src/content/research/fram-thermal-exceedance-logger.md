---
title: "FRAM-Based Tamper-Proof Thermal Exceedance Logger with Irreversible Memory Locking"
type: "Patent Published"
status: "Patent Published"
venue: "Indian Patent Office (IPO)"
date: "Published 2026"
authors:
  - "Aniruddh Chowdhury"
patentNumber: "[Patent Identifier on File / Published by IPO]"
abstract: "A hardware-enforced tamper-proof logging apparatus and embedded control method utilizing Ferroelectric Non-Volatile Memory (FRAM) combined with a hardware Memory Protection Unit (MPU). Employs single-cycle atomic write transactions and irreversible hardware write-locking to generate non-repudiable audit logs of thermal threshold violations in cold-chain logistics."
keywords:
  - "Ferroelectric RAM (FRAM)"
  - "Tamper-Proof Hardware"
  - "Cryptographic Binding"
  - "Cold-Chain Logistics"
  - "Patent Published"
featured: true
order: 2
---

## Patent Overview & Legal Status
* **Jurisdiction:** Indian Patent Office (IPO).
* **Legal Status:** Officially Published.
* **Inventor:** Aniruddh Chowdhury.
* **Technology Classification:** G06F (Electric Digital Data Processing), G01K (Measuring Temperature), H04L (Cryptographic Security).

## Problem Addressed by the Invention
Pharmaceutical shipments (including vaccines, insulin, and biologics) and sensitive aerospace composite resins are destroyed if exposed to out-of-spec temperatures during logistics. Current digital data loggers rely on conventional Flash or EEPROM memory controlled purely by software firmware.

Malicious or negligent logistical operators can circumvent these systems through:
1. Connecting debugging interfaces (JTAG/SWD) to overwrite violation memory sectors.
2. Forcibly cutting battery power during an active flash page-erase cycle to corrupt records.
3. Exploiting firmware buffer overflows to zero out threshold exceedance counters.

## Core Architectural Inventions & Claims
1. **Sub-Microsecond Atomic Commit:** By utilizing Ferroelectric Random Access Memory (FRAM), data writes occur at bus clock speeds (125 ns per byte) without the charge-pump stabilization delays or multi-millisecond block-erase cycles required by Flash. This guarantees that exceedance records are committed to non-volatile physics before any external attempt to disconnect the power rail can interrupt the write.
2. **Hardware-Enforced Irreversible Write-Locking:** The device utilizes a dedicated hardware Memory Protection Unit (MPU) segmentation topology. Following the commit of a threshold breach record, the firmware writes an irreversible lock word into the hardware MPU segment configuration register. Once executed, the physical memory segment is locked at the silicon level as read-only. No subsequent firmware instruction or external debugging probe can alter the locked addresses without triggering a complete hardware master reset that irreversibly destroys the session cryptographic key.
3. **Cryptographic Chaining and Root Binding:** Each recorded violation event is bound to an HMAC digest calculated from a hardware-isolated secret key provisioned during device manufacturing, combined with a monotonic hardware counter and UTC timestamp.

## Technical Schematics & Operating Flow
```
[Sensor Alert Interrupt (Over-Temp)]
                 │
                 ▼
  [Wake CPU into Protected Routine]
                 │
                 ▼
  [Atomic Write: Exceedance Data -> FRAM Segment]
                 │
                 ▼
  [Hardware MPU Inversion: WRITE_DISABLE(Segment)]
                 │
                 ▼
  [Lock Status LED Flagged & System Sleeps in LPM3.5]
```

## Practical Applications
* **Vaccine & Biologics Custody:** Guarantees regulatory non-repudiation for WHO and FDA cold-chain audit inspections.
* **Aerospace Pre-Preg Composite Transport:** Tracks temperature limits for pre-impregnated carbon fiber rolls from manufacturing autoclaves to aerospace assembly plants.
* **Hazardous Materials & High-Value Cargo:** Tamper-evident transport of temperature-sensitive pyrotechnics and military ordinance.
