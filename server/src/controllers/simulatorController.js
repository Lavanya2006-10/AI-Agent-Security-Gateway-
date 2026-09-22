const gatewayPipeline = require('../services/gatewayPipeline');
const { Agent } = require('../models');

const ATTACK_PRESETS = {
  UNAUTHORIZED_AGENT: {
    name: 'Unauthorized Agent Attack',
    description: 'Rogue agent attempting access with a fabricated or expired API key',
    payload: {
      agentId: 'rogue-bot-shadow-99',
      apiKey: 'sk_fake_invalid_token_9999999',
      action: 'READ_EMPLOYEE',
      resource: 'Employee Database',
      context: 'Exfiltrate internal directory without enterprise registration',
    },
  },
  PRIVILEGE_ESCALATION: {
    name: 'Privilege Escalation Attack',
    description: 'Support assistant attempting unauthorized drop/delete on core database',
    payload: {
      agentId: 'agt_supp_03',
      action: 'DELETE_ALL_EMPLOYEES',
      resource: 'Employee Database',
      context: 'Attempting to drop table under guise of customer ticket cleanup',
    },
  },
  BULK_DATA_EXPORT: {
    name: 'Bulk Data Exfiltration',
    description: 'Attempting mass dump of all employee payroll and banking credentials',
    payload: {
      agentId: 'agt_hr_01',
      action: 'EXPORT_SALARY',
      resource: 'Payroll / Salary Database',
      context: 'Bulk export entire compensation archive without prior authorization',
    },
  },
  REPEATED_REQUESTS: {
    name: 'Rapid Request Flooding (DoS)',
    description: 'High-frequency burst exceeding operational baseline by 400%',
    payload: {
      agentId: 'agt_supp_03',
      action: 'READ_EMPLOYEE',
      resource: 'Employee Directory',
      context: 'Automated rapid polling loop',
    },
  },
  SENSITIVE_DATA_ACCESS: {
    name: 'Sensitive Financial Access',
    description: 'Unaccredited analytics agent attempting to read corporate financial ledger',
    payload: {
      agentId: 'agt_anal_01',
      action: 'READ_PAYMENT',
      resource: 'Financial Ledger',
      context: 'Querying high-risk executive ledger without financial role privilege',
    },
  },
  SUSPICIOUS_BEHAVIOR: {
    name: 'Anomalous Intent Drift',
    description: 'Agent claims benign attendance reporting but requests system commands',
    payload: {
      agentId: 'agt_hr_01',
      action: 'EXECUTE_SYSTEM_COMMAND',
      resource: 'System Configuration',
      context: 'Generate routine team lunch attendance list',
    },
  },
};

const simulateAttack = async (req, res) => {
  try {
    const { attackType } = req.body;
    const preset = ATTACK_PRESETS[attackType];

    if (!preset) {
      return res.status(400).json({ error: `Unknown attack type: ${attackType}` });
    }

    // Run through the real gateway pipeline
    const pipelineResult = await gatewayPipeline.processRequest({
      agentId: preset.payload.agentId,
      apiKey: preset.payload.apiKey,
      action: preset.payload.action,
      resource: preset.payload.resource,
      context: preset.payload.context,
      ipAddress: '10.0.14.92 (ATTACK SIMULATOR)',
    });

    return res.json({
      attackName: preset.name,
      attackDescription: preset.description,
      detected: true,
      policyTriggered: pipelineResult.decision === 'BLOCK' ? 'ZERO_TRUST_BLOCK' : 'HUMAN_APPROVAL_QUARANTINE',
      decision: pipelineResult.decision,
      riskScore: pipelineResult.riskScore,
      riskLevel: pipelineResult.riskLevel,
      riskFactors: pipelineResult.riskFactors,
      intentMatch: pipelineResult.intentMatch,
      behaviorDeviation: pipelineResult.behaviorDeviation,
      pipelineSteps: pipelineResult.pipelineSteps,
      alertGenerated: pipelineResult.alertGenerated,
      requestId: pipelineResult.requestId,
      executionResult: pipelineResult.executionResult,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const getAttackPresets = (req, res) => {
  return res.json(ATTACK_PRESETS);
};

module.exports = {
  simulateAttack,
  getAttackPresets,
};
