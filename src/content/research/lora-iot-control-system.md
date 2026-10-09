---
title: "Low-Power Long-Range IoT Control and Offline Bi-Directional Telemetry System"
type: "Patent Published"
status: "Patent Published"
venue: "Indian Patent Office (IPO)"
date: "Published 2025"
authors:
  - "Aniruddh Chowdhury"
patentNumber: "[Patent Identifier on File / Published by IPO]"
abstract: "A low-power, long-range wireless control and bi-directional telemetry architecture operating over sub-GHz chirp spread spectrum (LoRa) frequencies. Enables deterministic remote actuator sequencing and sensor acquisition in telecommunication-denied rural and industrial environments, interfaced with direct mobile control without internet gateways."
keywords:
  - "LoRa Telemetry"
  - "Sub-GHz RF"
  - "Offline Control Architecture"
  - "Mobile-Coupled Gateway"
  - "Patent Published"
featured: false
order: 3
---

## Patent Summary & Legal Status
* **Jurisdiction:** Indian Patent Office (IPO).
* **Legal Status:** Officially Published.
* **Inventor:** Aniruddh Chowdhury.
* **Technology Classification:** H04W (Wireless Communication Networks), H04L (Transmission of Digital Information).

## Architectural Innovation
Traditional Internet of Things (IoT) frameworks rely on continuous end-to-end IP connectivity through cellular 4G/5G base stations or centralized Wi-Fi routers. In rural agriculture, disaster recovery zones, deep mines, and forward military defense posts, centralized telecom infrastructure is either non-existent, jammed, or unreliable.

This invention provides a localized, completely offline sub-GHz mesh/star topology that connects a consumer mobile smartphone (running a custom control interface) directly to long-range Semtech LoRa transceivers over short-range local links (BLE or USB Serial), establishing reliable bidirectional control over physical actuators kilometers away.

## Key Inventions Claimed
1. **Asynchronous Low-Jitter Framing Protocol:** A deterministic 16-byte telemetry packet structure designed to maintain link margins down to -136 dBm with Spreading Factor 10 (SF10) over 433/868 MHz ISM bands.
2. **Deterministic Closed-Loop Physical Verification:** The remote node contains hardware feedback lines directly monitoring physical contactor states, sending a cryptographically signed positive acknowledgment frame back to the mobile client only after physical current flow is verified.
3. **Channel Activity Detection (CAD) Energy Management:** Remote receiver nodes employ CAD listening cycles that draw less than 18 µA average current, extending single-battery deployments beyond 18 months.
