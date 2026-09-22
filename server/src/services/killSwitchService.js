const { Agent } = require('../models');
const alertService = require('./alertService');
const auditService = require('./auditService');

/**
 * Service 11: Kill-Switch Service
 * - Emergency circuit breaker to instantly revoke agent credentials
 * - Enforces zero-trust isolation of compromised autonomous agents
 */
class KillSwitchService {
  async triggerKillSwitch(agentId, reason = 'Operator invoked Emergency Kill Switch') {
    const agent = await Agent.findOne({ agentId });
    if (!agent) {
      throw new Error(`Agent ${agentId} not found`);
    }

    // Set agent status to DISABLED
    const updated = await Agent.findByIdAndUpdate(agent._id, {
      status: 'DISABLED',
      lastActive: new Date(),
    });

    // Create high-priority critical alert
    const alert = await alertService.triggerAlertIfRequired({
      killSwitchActivated: true,
      agent,
      action: 'EMERGENCY_KILL_SWITCH_ENGAGED',
      resource: 'ALL_SYSTEMS',
      reason,
      riskScore: 100,
      decision: 'BLOCK',
    });

    // Audit log
    await auditService.logEvent({
      agentId: agent.agentId,
      agentName: agent.name,
      action: 'EMERGENCY_KILL_SWITCH',
      resource: 'AGENT_GATEWAY_CONTROL_PLANE',
      riskScore: 100,
      decision: 'BLOCK',
      reason: `Kill switch tripped. Agent revoked: ${reason}`,
      ipAddress: '127.0.0.1 (Admin Console)',
      payload: { initiatedBy: 'Security Admin', previousStatus: agent.status },
    });

    return {
      success: true,
      agent: updated,
      alert,
      message: `Emergency Kill Switch engaged. Agent '${agent.name}' is now strictly DISABLED. All requests blocked.`,
    };
  }

  async restoreAgent(agentId) {
    const agent = await Agent.findOne({ agentId });
    if (!agent) {
      throw new Error(`Agent ${agentId} not found`);
    }

    const updated = await Agent.findByIdAndUpdate(agent._id, {
      status: 'ACTIVE',
      lastActive: new Date(),
    });

    await auditService.logEvent({
      agentId: agent.agentId,
      agentName: agent.name,
      action: 'RESTORE_AGENT_CREDENTIALS',
      resource: 'AGENT_GATEWAY_CONTROL_PLANE',
      riskScore: 10,
      decision: 'ALLOW',
      reason: 'Administrator restored agent to ACTIVE operational status.',
      ipAddress: '127.0.0.1 (Admin Console)',
    });

    return {
      success: true,
      agent: updated,
      message: `Agent '${agent.name}' credentials restored. Operational status: ACTIVE.`,
    };
  }
}

module.exports = new KillSwitchService();
