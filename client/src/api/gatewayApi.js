const API_BASE = '/api';

async function handleResponse(response) {
  if (!response.ok) {
    let errorMsg = `HTTP Error ${response.status}`;
    try {
      const errorJson = await response.json();
      errorMsg = errorJson.error || errorJson.message || errorMsg;
    } catch (e) {
      // ignore
    }
    throw new Error(errorMsg);
  }
  return await response.json();
}

export const gatewayApi = {
  // Stats & Health
  async getDashboardStats() {
    const res = await fetch(`${API_BASE}/dashboard/stats`);
    return handleResponse(res);
  },

  async getHealth() {
    const res = await fetch(`${API_BASE}/health`);
    return handleResponse(res);
  },

  // Agents
  async getAgents() {
    const res = await fetch(`${API_BASE}/agents`);
    return handleResponse(res);
  },

  async getAgentById(id) {
    const res = await fetch(`${API_BASE}/agents/${id}`);
    return handleResponse(res);
  },

  async createAgent(data) {
    const res = await fetch(`${API_BASE}/agents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateAgent(id, data) {
    const res = await fetch(`${API_BASE}/agents/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async disableAgent(id, reason) {
    const res = await fetch(`${API_BASE}/agents/${id}/disable`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason }),
    });
    return handleResponse(res);
  },

  async enableAgent(id) {
    const res = await fetch(`${API_BASE}/agents/${id}/enable`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    return handleResponse(res);
  },

  // Gateway Requests Pipeline
  async processRequest(payload) {
    const res = await fetch(`${API_BASE}/gateway/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async checkRiskScore(payload) {
    const res = await fetch(`${API_BASE}/gateway/risk-score`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async getRequests(params = {}) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/requests?${query}`);
    return handleResponse(res);
  },

  async getRequestById(id) {
    const res = await fetch(`${API_BASE}/requests/${id}`);
    return handleResponse(res);
  },

  // Approvals
  async getApprovals(status = 'ALL') {
    const res = await fetch(`${API_BASE}/approvals?status=${status}`);
    return handleResponse(res);
  },

  async approveTicket(id, reviewerName = 'Security Admin', notes = '') {
    const res = await fetch(`${API_BASE}/approvals/${id}/approve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reviewerName, notes }),
    });
    return handleResponse(res);
  },

  async rejectTicket(id, reviewerName = 'Security Admin', reason = '') {
    const res = await fetch(`${API_BASE}/approvals/${id}/reject`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reviewerName, reason }),
    });
    return handleResponse(res);
  },

  // Audit Logs
  async getAuditLogs(params = {}) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/audit-logs?${query}`);
    return handleResponse(res);
  },

  // Alerts
  async getAlerts(severity = 'ALL') {
    const res = await fetch(`${API_BASE}/alerts?severity=${severity}`);
    return handleResponse(res);
  },

  async acknowledgeAlert(id) {
    const res = await fetch(`${API_BASE}/alerts/${id}/acknowledge`, {
      method: 'POST',
    });
    return handleResponse(res);
  },

  // Attack Simulator
  async simulateAttack(attackType) {
    const res = await fetch(`${API_BASE}/simulator/attack`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ attackType }),
    });
    return handleResponse(res);
  },

  async getAttackPresets() {
    const res = await fetch(`${API_BASE}/simulator/presets`);
    return handleResponse(res);
  },

  // Settings & Webhooks
  async getSettings() {
    const res = await fetch(`${API_BASE}/settings`);
    return handleResponse(res);
  },

  async updateSettings(data) {
    const res = await fetch(`${API_BASE}/settings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async testWebhook(webhookUrl) {
    const res = await fetch(`${API_BASE}/settings/webhook/test`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ webhookUrl }),
    });
    return handleResponse(res);
  },
};
