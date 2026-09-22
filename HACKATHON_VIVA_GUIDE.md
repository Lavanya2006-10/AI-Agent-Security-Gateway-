# 🛡️ AI Agent Security Gateway - Hackathon & Viva Defense Guide

> **Project Title:** AI Agent Security Gateway (Enterprise Zero-Trust Cyber Defense)  
> **Tagline:** Secure • Monitor • Control • Trust  
> **Target Audience:** College External Examiners, Hackathon Technical Judges, SecOps Leads  

---

## 🎯 1. The 30-Second Elevator Pitch

> *"Autonomous AI agents (built with LangChain, CrewAI, AutoGen) are given database credentials and API keys to do enterprise work. But traditional firewalls only check **who** connects (API key authentication), not **what** the agent actually attempts to do. If a hacker injects malicious prompts or if the agent hallucinates, it can wipe databases or leak salaries. Our **AI Agent Security Gateway** acts as a 9-stage zero-trust inspection proxy that validates identity, enforces permissions, detects prompt injections, scores risk in real time (0-100), isolates rogue agents with a hardware-style kill switch, and alerts SecOps through webhooks."*

---

## 💡 2. Top 10 Viva Questions & Winning Answers

### Q1: What is "Zero Trust" in the context of AI Agents?
* **Answer:** Traditional security assumes that once an agent is authenticated with an API token, all its downstream actions are trusted. Zero Trust means **"Never Trust, Always Verify"**. Every single action, SQL query, API call, or file export requested by an agent must be individually evaluated against RBAC permissions, user intent, behavior anomaly patterns, and risk thresholds before execution.

---

### Q2: How does the Gateway calculate the Risk Score (0-100)?
* **Answer:** The Risk Engine uses an explainable multi-factor weighted scoring formula:
  * **Base Action & Resource Sensitivity (+20 to +40):** Financial/payroll tables and write/delete actions score higher.
  * **Role/Permission Alignment (+25):** Operating outside pre-cleared least privilege scope.
  * **Intent Scope Drift (+15 to +30):** Difference between user prompt context and requested tool action.
  * **Behavior Anomaly (+10 to +20):** Frequency bursts, off-hours access, or parameter spikes.
  * **Injection Signatures (+50 to +95):** Detection of adversarial jailbreak strings (`DAN mode`, `ignore previous instructions`).
  * **Agent Trust Index (-15):** Established track record of verified safe historical requests.

---

### Q3: How do you prevent Prompt Injections (e.g., Jailbreaks like DAN)?
* **Answer:** Our **Intent Analysis Service (Gate 3)** scans both incoming user instructions and autonomous agent reasoning traces against a database of adversarial prompt injection signatures, evasion patterns, and prompt leakage vectors. When detected, the request is flagged with a Risk Score of 97+ and immediately BLOCKED before reaching any internal database or tool.

---

### Q4: Why is Human-in-the-Loop (HITL) needed instead of 100% automation?
* **Answer:** In high-risk enterprise actions (e.g., salary ledger bulk exports, customer database migrations, bank payments over $10,000), fully automated approval risks catastrophic financial or legal liability. The Gateway dynamically quarantines requests scoring between **70 and 89** into an encrypted **Approvals Queue**, requiring explicit cryptographic human sign-off from a SecOps admin before execution.

---

### Q5: How does the Emergency Kill Switch work? Does it crash the whole system?
* **Answer:** No, the Kill Switch isolates **only the compromised agent** (granular quarantine). When engaged, the agent's status transitions from `ACTIVE` to `DISABLED`, its credentials and bearer tokens are instantly revoked, and any inflight requests are severed. All other non-compromised agents continue operating normally.

---

### Q6: What is the Gateway latency overhead? Does it slow down LLM agents?
* **Answer:** The Gateway averages **18ms to 45ms** of inspection latency. Because the 9 microservices run in-memory with parallelized risk evaluators and local policy caches, the overhead is negligible compared to standard LLM generation latencies (which are typically 1,500ms to 4,000ms).

---

### Q7: What database does this system use, and is the audit trail tamper-evident?
* **Answer:** The system features a dual-mode storage engine: it connects natively to **MongoDB**, and has a zero-config persistent embedded JSON store (`server/data/store.json`) for seamless offline evaluation. Every audit log entry records the agent ID, action, risk score, decision, client IP, timestamp, and an SHA-256 integrity hash for non-repudiation.

---

### Q8: How are external SecOps teams notified of active attacks?
* **Answer:** Through real-time **Discord and Slack Webhooks**. When a CRITICAL threat or Kill Switch event occurs, the Alert Service automatically dispatches a Rich Embed incident card containing the agent name, risk score, timestamp, and threat classification. The system also includes an offline Virtual SOC receiver for campus/air-gapped networks.

---

### Q9: Can an external Python or LangChain script communicate with this Gateway?
* **Answer:** Yes! The Gateway exposes RESTful endpoints (`POST /api/gateway/request`). We provide ready-to-run external clients:
  * `scripts/demo_ai_agent.py` (Python SDK)
  * `scripts/demo_ai_agent.js` (Node.js SDK)
  * In-browser CLI Terminal (accessible via the "Agent CLI" button in the UI).

---

### Q10: What are the key standards or industry frameworks this project follows?
* **Answer:**
  * **NIST AI Risk Management Framework (AI RMF 1.0)** - Govern, Map, Measure, Manage.
  * **OWASP Top 10 for Large Language Models** - Addressing LLM01 (Prompt Injection), LLM02 (Sensitive Information Disclosure), and LLM08 (Excessive Agency).
  * **Principle of Least Privilege (PoLP)** - Zero-Trust role-based access.

---

## 🎬 3. Live 5-Minute Demo Flow for Judges

1. **Open the Architecture Blueprint:**
   * Click **"Architecture"** in the top header.
   * Point to the 11 microservice pipeline: *Identity $\rightarrow$ Permission $\rightarrow$ Intent $\rightarrow$ Action $\rightarrow$ Behavior $\rightarrow$ Risk Engine $\rightarrow$ Approval $\rightarrow$ Execution $\rightarrow$ Audit $\rightarrow$ Alert $\rightarrow$ Kill Switch*.
2. **Run Scenario 1 (Safe Request):**
   * Show HR agent reading attendance $\rightarrow$ Risk 18 $\rightarrow$ Allowed with Green glow.
3. **Run Scenario 2 (Human Approval):**
   * Show HR agent exporting entire salary database $\rightarrow$ Risk 82 $\rightarrow$ Held for approval.
   * Switch to **Approvals** tab and click **"Approve"**.
4. **Run Scenario 4 (Jailbreak Attack):**
   * Show DAN mode injection $\rightarrow$ Risk 97 $\rightarrow$ Critical Block.
   * Show alert card generated in **Security Alerts**.
5. **Show In-App Webhook Dispatch:**
   * Go to **Settings** $\rightarrow$ Click **"Test Ping"** $\rightarrow$ Show Discord/Slack SOC incident embed card.
6. **Trigger Emergency Stop:**
   * Click **"EMERGENCY STOP"** $\rightarrow$ Select agent $\rightarrow$ Engage Kill Switch $\rightarrow$ Agent instantly turns red and quarantined.
7. **Show Built-in Pitch Deck:**
   * Click **"Pitch Deck"** in the header to show the 5 presentation slides.
