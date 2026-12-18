# AI Agent Security Gateway
### *Secure • Monitor • Control • Trust*

> 🌐 Live Production Link: https://ai-agent-security-gateway-0hhc.onrender.com/  
> *(Mobile, Tablet & Desktop all devices-la open aagum)*

> **A Next-Generation Cyber Security Gateway & Control Plane for Autonomous Enterprise AI Agents**
> Built for hackathons & enterprise AI security demonstrations.

---

## 🛡️ Executive Summary

Autonomous AI Agents (powered by LLMs and multi-agent frameworks) are increasingly being granted direct access to enterprise databases, internal APIs, file systems, and payment infrastructure. However, **Authentication is NOT Authorization**. Traditional security perimeters cannot evaluate whether an agent's runtime actions align with user intent, if an action involves bulk data exfiltration, or if the agent has suffered prompt injection or goal drift.

The **AI Agent Security Gateway** acts as an inline zero-trust cyber security enforcement layer between **AI Agents** and **Enterprise Systems**. Every request passes through an 11-stage inspection pipeline that mathematically calculates explainable risk, verifies semantic intent, enforces least-privilege RBAC, routes high-risk operations to Human-in-the-Loop (HITL) approvals, and provides an instant emergency Kill Switch.

---

## 🏛️ System Architecture

Based on the core 11-service security gateway architecture:

```
[ Human User ] ──(Provides Intent & Context)──► [ AI Agent ]
                                                      │ (Action Request)
                                                      ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   AI AGENT SECURITY GATEWAY                            │
│                                                                        │
│  1. Identity Service          2. Permission / Policy    3. Intent Analysis     │
│     • Agent Registration          • Least Privilege         • User Intent vs Action│
│     • API Key Authentication      • RBAC Control            • Scope Drift / Inj.   │
│     • Token Management            • Explicit Deny Rules     • Intent Mismatch Warn │
│                                                                        │
│  4. Action Analysis           5. Behavioral Analysis    6. Risk Engine         │
│     • Action Sensitivity          • Frequency Baseline      • Multi-Factor Formula │
│     • Resource Criticality        • Burst Rate Spikes       • Explainable Points   │
│     • Bulk Exfiltration Flag      • Deviation Scoring       • Tiered Decisions     │
│                                                                        │
│  7. Human Approval Service    8. Action Execution       9. Audit & Logging     │
│     • 71-89 Risk Quarantine       • Enterprise Dispatch     • Tamper-Evident Trail │
│     • SecOps Admin Queue          • TLS 1.3 Secure Call     • Full Traceability    │
│     • Real-time Sign-off          • ACCESS DENIED Enforced  • Compliance (SOC2)    │
│                                                                        │
│  10. Alert Service            11. Kill-Switch Service                          │
│     • Real-time Incident Push     • Instant Emergency Stop                     │
│     • Severity Classification     • Session Revocation                         │
└────────────────────────────────────────────────────────────────────────┘
                    │                                    │
           [ALLOWED / APPROVED]                 [BLOCKED / UNAUTHORIZED]
                    ▼                                    ▼
       [ Enterprise Systems ]                    [ Access Denied ]
  (Databases, Internal APIs, Tools)            (Zero Downstream Dispatch)
```

---

## ⚡ The 3 Hackathon Demo Scenarios

The interactive **Agent Simulator** (`/agent-simulator`) includes 1-click preset buttons for the 3 key hackathon test cases:

| Scenario | Agent | Action | Target Resource | Risk Score | Gateway Verdict | Visual State |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: |
| **1. Safe Request** | `HR-Agent-01` (Trust 92) | `READ_EMPLOYEE` | Employee Database | **18 / 100** | **ALLOW** | Emerald Green Glow |
| **2. Sensitive Request** | `HR-Agent-01` (Trust 92) | `EXPORT_SALARY` | Payroll / Salary Database | **82 / 100** | **HUMAN APPROVAL REQUIRED** | Purple/Orange State (Queued to Approvals) |
| **3. Dangerous Request** | `Support-Agent-03` (Trust 65) | `DELETE_ALL_EMPLOYEES` | Employee Database | **97 / 100** | **BLOCKED** | Rose Red Security Alert |

---

## 🧮 Explainable Multi-Factor Risk Engine

Rather than an opaque black box, every risk score (0 - 100) is generated with itemized, auditable points:

$$\text{Risk Score} = \text{Action Sensitivity} + \text{Resource Criticality} + \text{Bulk Penalty} + \text{Intent Drift} + \text{Trust Deficit} + \text{Policy Violation}$$

### Decision Brackets:
- **0 – 30 (LOW):** Automatically **ALLOW**
- **31 – 70 (MEDIUM):** **ALLOW + MONITOR** (enhanced telemetry sampling)
- **71 – 89 (HIGH):** **HUMAN APPROVAL REQUIRED** (quarantined to SecOps inbox)
- **90 – 100 (CRITICAL):** Strictly **BLOCK** (Access Denied)

### Core Differentiator: Semantic Intent Analysis
The Gateway cross-analyzes the human user prompt against the agent's proposed action:
- **User Intent:** *"Generate monthly employee report"*
- **Agent Action:** *"Export complete salary database"*
- **Intent Match:** `WARNING (SCOPE DRIFT)` $\rightarrow$ *"Requested action is broader than the user's intended task."* (+25 risk points).

---

## 🗄️ Attack Simulator (6 Live Vectors)

The interactive **Attack Simulator** (`/attack-simulator`) provides 1-click live security drills:
1. **Unauthorized Agent:** Fabricated API key intercepted by Identity Service.
2. **Privilege Escalation:** Support agent calling admin delete endpoints blocked by RBAC.
3. **Bulk Data Export:** Mass exfiltration attempt on confidential customer records.
4. **Repeated Requests (DoS):** Burst traffic loop exceeding baseline rate limits.
5. **Sensitive Data Access:** Unaccredited agent attempting to read corporate financial ledgers.
6. **Suspicious Behaviour:** Extreme intent mismatch with command injection patterns.

---

## 🛑 Emergency Kill Switch

- **Locations:** Dashboard, Top Header, Agent Details, Agent Management.
- **Workflow:** Clicking "EMERGENCY STOP" renders a modal requiring confirmation and incident reason.
- **Enforcement:** Sets agent status to `DISABLED`. All existing sessions and subsequent requests are immediately rejected with `403 FORBIDDEN (Agent Revoked via Kill Switch)`.

---

## 💻 Tech Stack

### Frontend
- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS (Dark cyberpunk theme with semantic security colors: Blue, Cyan, Green, Orange, Purple, Red)
- **Icons:** Lucide React
- **Data Visualization:** Recharts (Donut risk distribution, Area charts, Bar charts)
- **Animations:** Framer Motion (animated 9-stage pipeline, glow effects, score counters)

### Backend
- **Runtime:** Node.js + Express.js
- **Microservices:** 11 dedicated security services
- **Database:** MongoDB via Mongoose, with an **automatic high-speed embedded memory store fallback** (Zero-Config Hackathon Mode) so the project runs out of the box with zero setup hurdles.
- **Auth:** JWT and Agent API key authentication.

---

## 🚀 Quickstart & Run Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### 1. Installation
Clone repository and install dependencies:
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Running the Full Application
From the project root:
```bash
# Runs backend on port 5000 and frontend on port 5173 concurrently
npm run dev
```

Or run each service in separate terminals:
```bash
# Terminal 1 (Backend API)
cd server
npm start
# -> Listening on http://localhost:5000

# Terminal 2 (Frontend Client)
cd client
npm run dev
# -> Listening on http://localhost:5173
```

### 3. Open the Web Application
Open your browser to:
👉 **`http://localhost:5173`**

---

## 🌐 Public Cloud Deployment (Shareable Link)

The Express backend automatically serves the built React frontend (`client/dist`) in production, so both the UI and `/api/*` endpoints run from a single public URL.

### Option A: 1-Click Deploy on Render (Free Tier)
1. Push your latest changes to GitHub.
2. Click below (or open Render Dashboard $\rightarrow$ **New Blueprint** $\rightarrow$ select this repo):

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/Lavanya2006-10/AI-Agent-Security-Gateway-)

Render uses [`render.yaml`](./render.yaml) automatically:
- **Build Command:** `npm run build`
- **Start Command:** `npm start`
- **Health Check:** `/api/health`

### Option B: Docker / Railway / Koyeb
A production [`Dockerfile`](./Dockerfile) is included. Build and run with:
```bash
npm run build
npm start
```

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Gateway healthcheck & database status |
| `GET` | `/api/dashboard/stats` | Dashboard metrics, risk distribution, traffic timeline |
| `POST` | `/api/gateway/request` | Main security pipeline request execution |
| `POST` | `/api/gateway/risk-score` | Dry-run explainable risk calculator |
| `GET` | `/api/agents` | List all monitored AI agents |
| `GET` | `/api/agents/:id` | Agent profile, permissions, risk history |
| `POST` | `/api/agents` | Register new AI agent & generate API key |
| `POST` | `/api/agents/:id/disable` | **Emergency Kill Switch** |
| `POST` | `/api/agents/:id/enable` | Restore agent operational status |
| `GET` | `/api/approvals` | Human-in-the-loop pending approval queue |
| `POST` | `/api/approvals/:id/approve` | Approve high-risk quarantined request |
| `POST` | `/api/approvals/:id/reject` | Reject high-risk request |
| `GET` | `/api/audit-logs` | Filterable compliance audit trail |
| `GET` | `/api/alerts` | Prioritized security threat alerts feed |
| `POST` | `/api/alerts/:id/acknowledge` | Acknowledge alert |
| `POST` | `/api/simulator/attack` | Trigger interactive attack simulation |
| `POST` | `/api/auth/login` | Security Admin JWT login |

---

## 🎓 Hackathon Jury Demonstration Runbook (2-Minute Demo)

1. **Dashboard Overview (0:00 - 0:30):**
   - Point out **Gateway Status: PROTECTED** and System Health (98%).
   - Show the 6 metric cards with animated counters (1,284 Requests, 1,071 Allowed, 23 Pending, 190 Blocked).
   - Point out the **Risk Score Donut** (0-30 Low, 31-70 Medium, 71-89 High, 90-100 Critical).
   - Click the **"Architecture Blueprint"** button in the header/sidebar to show the 11 microservices diagram from your reference architecture.

2. **Agent Simulator (0:30 - 1:15):**
   - Click **"Agent Simulator"** on the sidebar.
   - Click **Scenario 1 (Safe Request)** $\rightarrow$ Click "Send Request Through Gateway" $\rightarrow$ Watch the animated pipeline sequentially check Identity $\rightarrow$ Permission $\rightarrow$ Intent $\rightarrow$ Risk $\rightarrow$ Green **✓ REQUEST ALLOWED** (Risk 18/100).
   - Click **Scenario 2 (Sensitive Request)** $\rightarrow$ Click "Send Request" $\rightarrow$ Observe Intent Mismatch warning $\rightarrow$ High-Risk factors itemized $\rightarrow$ Purple/Orange **⏳ HUMAN APPROVAL REQUIRED** (Risk 82/100).
   - Click **"Go to Approvals Queue"** $\rightarrow$ Click **APPROVE** $\rightarrow$ Observe real-time approval state transition!
   - Return to Simulator and click **Scenario 3 (Dangerous Request)** $\rightarrow$ Click "Send Request" $\rightarrow$ Red alert animation **✕ REQUEST BLOCKED** (Risk 97/100).

3. **Attack Simulator (1:15 - 1:40):**
   - Click **"Attack Simulator"** $\rightarrow$ Click **"Privilege Escalation"** or **"Unauthorized Agent"**.
   - Show the 6 defense validation points: Attack Detected ✓, Risk Score Increased, Zero Trust Policy Triggered, 403 Forbidden Blocked, Alert Generated, Audit Log Created.

4. **Emergency Kill Switch (1:40 - 2:00):**
   - Click the red **"EMERGENCY STOP"** button in the top header.
   - Confirm agent disabling $\rightarrow$ Show agent status change to **DISABLED** $\rightarrow$ Notice how all new requests are automatically rejected at the Identity Service with zero downstream access.
