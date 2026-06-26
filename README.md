# 🛡️ AI-SENTINEL: Autonomous AI Security Audit Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Vite](https://img.shields.io/badge/Vite-6.0.0-646CFF.svg)](https://vite.dev/)
[![React](https://img.shields.io/badge/React-18.0.0-20232A.svg)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-4.21.0-000000.svg)](https://expressjs.com/)

**AI-SENTINEL** is a state-of-the-art, high-fidelity security auditing and governance platform designed specifically for Enterprise AI workloads, Large Language Models (LLMs), and autonomous AI agents. It bridges the gap between deep cybersecurity auditing and non-technical executive visibility, providing end-to-end compliance mapping, vulnerability scanning, autonomous red-teaming simulations, and cryptographic audit trails.

---

## 📸 Platform Showcase

### 📊 Security Command Center (Dashboard)
A modern, dark-mode-first command center dashboard showcasing the enterprise AI risk score, live threat feed, OWASP Top 10 radar mapping, risk trend telemetry, and critical CISA alert feeds.
![Dashboard Overview](docs/assets/dashboard_top.png)
![Dashboard Telemetry](docs/assets/dashboard_bottom.png)

### 🔍 Automated Vulnerability Scanner
Scans and evaluates AI assets across 10 specialized OWASP Top 10 LLM vulnerability modules (including prompt injection, data poisoning, and model denial of service) with real-time feedback.
![Vulnerability Scanner](docs/assets/scanner.png)

### ⚔️ Simulated Autonomous Red Team Engine
Launches controlled simulation attacks targeting model vulnerabilities (such as jailbreak attempts, exfiltration vectors, and training data poisonings) to test active defenses.
![Red Team Engine](docs/assets/redteam.png)

### 📜 Cryptographic Audit Trail & Compliance Hub
Maintains a tamper-proof audit trail using a cryptographic SHA-256 hash-chain to log all platform configurations, scan results, and admin actions. Evaluates stance against frameworks like Gartner AI TRiSM, EU AI Act, NIST AI RMF, and CISA guidelines.
![Compliance Hub](docs/assets/compliance.png)

### 💡 Plain-English Remediation Guide
Translates complex vulnerabilities into actionable guidance for developers and non-technical decision makers, presenting: **What was found**, **Why it matters**, **How to fix it**, and **How to verify**.
![Remediation Guide](docs/assets/remediation.png)

---

## 🚀 Key Use Cases

1. **AI Asset Discovery & Shadow AI Detection**: Maps and catalogs active LLMs, custom wrappers, and agent systems inside your infrastructure to identify unauthorized "Shadow AI".
2. **Continuous Compliance Readiness**: Prepares organizations for upcoming AI regulations (such as the EU AI Act) and maps existing stances to standards (NIST, GDPR, SOC 2).
3. **Post-Incident Forensic Analysis**: Provides deep forensic investigation into AI behavior, allowing security teams to replay agent execution steps and analyze decision patterns.
4. **Vulnerability Mitigation**: Simplifies the remediation lifecycle by providing explicit code snippets, configuration modifications, and verification commands.

---

## 💎 What Makes AI-SENTINEL Unique? (The Innovation Gap)

While legacy tools scan standard APIs and virtual machines, **AI-Sentinel is built specifically for the unique failure modes of the AI era**:

* **Tamper-Proof Audit Logging**: Every scan result, red-team exercise, and compliance update is cryptographically linked to the previous log using a **SHA-256 hash-chain** (similar to a private blockchain block verification). Even database administrators cannot alter the logs without breaking the chain integrity.
* **Gartner AI TRiSM & CISA 2026 Core Alignment**: Integrates Gartner's AI Trust, Risk, and Security Management framework alongside up-to-date CISA binding operational directives directly into the vulnerability scoring logic.
* **Chain-of-Thought Forensic Replay**: When analyzing a suspicious AI interaction, security analysts can inspect a step-by-step model reasoning timeline, identifying exactly where a prompt injection overrode system instructions.
* **Executive-Ready Translation Layer**: The platform is dual-mode. It provides raw system logs and JSON outputs for red-team operators, alongside high-level risk metrics, impact explanations, and plain-English guides for executive leadership.

---

## 🛠️ Tech Stack & Architecture

AI-SENTINEL is built with a decoupled architecture focusing on speed, responsiveness, and clean telemetry:

* **Frontend**:
  * **React & React Router (v6)**: Single-page application structure.
  * **Vite**: Rapid hot module replacement and lightning-fast builds.
  * **Recharts**: Responsive SVG charts representing radar metrics, compliance bars, and risk trends.
  * **Lucide React**: Clean, modern iconography.
  * **Custom Vanilla CSS**: No bulky CSS frameworks; utilizing custom CSS variables, glassmorphism, responsive grid layouts, and hardware-accelerated animations.
* **Backend**:
  * **Node.js & Express**: High-concurrency JSON REST API.
  * **Cryptographic Hash-Chain Engine**: Built-in verification engine utilizing Node's native `crypto` module.
  * **Self-Contained Demo Database**: Uses an optimized, in-memory JSON state representation for zero-configuration deployments.

---

## ⚙️ Installation & Running Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v16.0.0 or higher recommended; tested on v24.15.0).

### Step 1: Clone the repository
```bash
git clone https://github.com/jamwalgokul/AI-Sentinel.git
cd AI-Sentinel
```

### Step 2: Install dependencies
Install all frontend and backend dependencies using the root `package.json` configuration:
```bash
npm install
```

### Step 3: Start the servers
Launch the Vite development server and the Express backend simultaneously using the pre-configured concurrency script:
```bash
npm start
```

* **Frontend** runs at: [http://localhost:5173](http://localhost:5173)
* **Backend** API runs at: `http://localhost:3001`

---

## ⚠️ High-Fidelity Prototype Disclaimer

AI-SENTINEL is currently released as a **high-fidelity interactive prototype / Minimum Viable Product (MVP)**. 
* The scanning outputs, compliance scores, forensic traces, and red-team behaviors utilize robust, deterministic simulation models mapped to real-world threat vectors (OWASP Top 10 LLM).
* Production-level integrations require connecting the scan APIs to active system logs, prompt firewalls, or production model endpoints via the integration tokens page.

---

## 📜 License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.
