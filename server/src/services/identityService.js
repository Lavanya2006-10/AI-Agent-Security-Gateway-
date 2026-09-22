const { Agent } = require('../models');

/**
 * Service 1: Identity Service
 * - Agent registration & directory lookup
 * - API Key / Token Authentication
 * - Agent Active / Kill-Switch Status Check
 */
class IdentityService {
  async authenticateAgent({ agentId, apiKey }) {
    const startTime = Date.now();
    let agent = null;

    if (agentId) {
      agent = await Agent.findOne({ agentId });
    } else if (apiKey) {
      agent = await Agent.findOne({ apiKey });
    }

    if (!agent) {
      return {
        step: 1,
        name: 'Identity Service',
        status: 'FAILED',
        latencyMs: Date.now() - startTime,
        authenticated: false,
        reason: 'Unregistered or invalid agent identity/API key',
        agent: null,
      };
    }

    // Check if agent was revoked or killed by Kill Switch
    if (agent.status === 'DISABLED') {
      return {
        step: 1,
        name: 'Identity Service',
        status: 'FAILED',
        latencyMs: Date.now() - startTime,
        authenticated: false,
        reason: 'AGENT REVOKED: This AI Agent has been disabled via Emergency Kill Switch',
        agent,
      };
    }

    return {
      step: 1,
      name: 'Identity Service',
      status: 'PASSED',
      latencyMs: Date.now() - startTime,
      authenticated: true,
      agent,
      detail: `Authenticated: ${agent.name} (${agent.role}) | Trust Score: ${agent.trustScore}/100`,
    };
  }
}

module.exports = new IdentityService();
