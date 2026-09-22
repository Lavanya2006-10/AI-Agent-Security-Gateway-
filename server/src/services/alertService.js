const { v4: uuidv4 } = require('uuid');
const { Alert } = require('../models');

/**
 * Service 10: Alert Service
 * - Triggers prioritized security alerts when suspicious or high-risk behavior occurs
 * - Classifies into CRITICAL, HIGH, MEDIUM, and INFO severities
 */
class AlertService {
  async triggerAlertIfRequired({
    decision,
    riskScore,
    agent,
    action,
    resource,
    reason,
    isAnomaly = false,
    permissionViolated = false,
    killSwitchActivated = false,
  }) {
    let alertData = null;

    if (killSwitchActivated) {
      alertData = {
        title: 'EMERGENCY KILL SWITCH ACTIVATED',
        type: 'KILL_SWITCH_TRIGGERED',
        severity: 'CRITICAL',
        message: `Agent '${agent ? agent.name : 'Unknown'}' was abruptly halted by administrator Kill Switch.`,
        riskScore: 100,
      };
    } else if (permissionViolated) {
      alertData = {
        title: 'UNAUTHORIZED ACCESS ATTEMPT',
        type: 'UNAUTHORIZED_ACCESS',
        severity: 'CRITICAL',
        message: `Agent '${agent ? agent.name : 'Unknown'}' attempted unauthorized '${action}' on '${resource}'. Reason: ${reason}`,
        riskScore,
      };
    } else if (riskScore >= 90) {
      alertData = {
        title: 'CRITICAL THREAT BLOCKED',
        type: 'HIGH_RISK_ACTION',
        severity: 'CRITICAL',
        message: `Critical threat prevented for '${action}' by '${agent ? agent.name : 'Unknown'}'. Risk Score: ${riskScore}/100.`,
        riskScore,
      };
    } else if (decision === 'PENDING_APPROVAL') {
      alertData = {
        title: 'HIGH-RISK ACTION FLAGGED FOR REVIEW',
        type: 'HIGH_RISK_ACTION',
        severity: 'HIGH',
        message: `'${agent ? agent.name : 'Unknown'}' requested high-risk action '${action}' requiring human sign-off.`,
        riskScore,
      };
    } else if (isAnomaly) {
      alertData = {
        title: 'ANOMALOUS BEHAVIOR PATTERN DETECTED',
        type: 'BEHAVIOR_ANOMALY',
        severity: 'MEDIUM',
        message: `Unusual request frequency or pattern deviation observed for agent '${agent ? agent.name : 'Unknown'}'.`,
        riskScore,
      };
    }

    if (alertData) {
      const createdAlert = await Alert.create({
        alertId: `alt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        title: alertData.title,
        type: alertData.type,
        severity: alertData.severity,
        agentId: agent ? agent.agentId : 'unknown',
        agentName: agent ? agent.name : 'Unknown Agent',
        message: alertData.message,
        timestamp: new Date(),
        riskScore: alertData.riskScore || riskScore,
        acknowledged: false,
      });

      // Optional webhook push (Discord / Slack) if configured
      if (process.env.WEBHOOK_URL) {
        this.dispatchWebhook(process.env.WEBHOOK_URL, createdAlert).catch(() => {});
      }

      return createdAlert;
    }

    return null;
  }

  async dispatchWebhook(webhookUrl, alert) {
    try {
      const payload = {
        content: `🚨 **AI AGENT SECURITY GATEWAY ALERT** [${alert.severity}]`,
        embeds: [{
          title: alert.title,
          description: alert.message,
          color: alert.severity === 'CRITICAL' ? 15548997 : alert.severity === 'HIGH' ? 10181046 : 15844367,
          fields: [
            { name: 'Agent', value: alert.agentName, inline: true },
            { name: 'Risk Score', value: `${alert.riskScore}/100`, inline: true },
            { name: 'Timestamp', value: new Date(alert.timestamp).toLocaleTimeString(), inline: true },
          ],
          footer: { text: 'AI Agent Security Gateway • Protected TLS 1.3' }
        }]
      };
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      // ignore webhook network timeouts
    }
  }

  async getAlerts(filters = {}) {
    const query = {};
    if (filters.severity && filters.severity !== 'ALL') {
      query.severity = filters.severity;
    }
    return await Alert.find(query, { timestamp: -1 }, 50);
  }

  async acknowledgeAlert(alertId) {
    const alert = await Alert.findOne({ alertId });
    if (!alert) throw new Error('Alert not found');
    return await Alert.findByIdAndUpdate(alert._id, { acknowledged: true });
  }
}

module.exports = new AlertService();
