const { createDualModel } = require('./modelAdapter');

// 1. Agent Model
const Agent = createDualModel('Agent', 'agents', {
  name: { type: String, required: true },
  agentId: { type: String, required: true, unique: true },
  role: { type: String, required: true },
  apiKey: { type: String, required: true },
  trustScore: { type: Number, default: 85, min: 0, max: 100 },
  status: { type: String, enum: ['ACTIVE', 'DISABLED', 'SUSPENDED'], default: 'ACTIVE' },
  permissions: [{ type: String }],
  deniedPermissions: [{ type: String }],
  baselineFrequency: { type: Number, default: 12 }, // requests/min
  lastActive: { type: Date, default: Date.now },
  description: { type: String, default: '' },
  avatar: { type: String, default: 'bot' },
});

// 2. ActionRequest Model
const ActionRequest = createDualModel('ActionRequest', 'actionRequests', {
  requestId: { type: String, required: true, unique: true },
  agentId: { type: String, required: true },
  agentName: { type: String, required: true },
  action: { type: String, required: true },
  resource: { type: String, required: true },
  context: { type: String, default: '' },
  riskScore: { type: Number, required: true },
  riskLevel: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], required: true },
  riskFactors: [{
    factor: String,
    points: Number,
    reason: String,
  }],
  intentMatch: {
    status: { type: String, enum: ['MATCH', 'WARNING', 'MISMATCH'] },
    reason: String,
  },
  behaviorDeviation: {
    normalFreq: Number,
    currentFreq: Number,
    deviationScore: Number,
    isAnomaly: Boolean,
  },
  pipelineSteps: [{
    step: Number,
    name: String,
    status: { type: String, enum: ['PASSED', 'FAILED', 'WARNING', 'PENDING'] },
    latencyMs: Number,
    detail: String,
  }],
  decision: { type: String, enum: ['ALLOW', 'PENDING_APPROVAL', 'BLOCK'], required: true },
  status: { type: String, enum: ['COMPLETED', 'PENDING', 'APPROVED', 'REJECTED', 'BLOCKED'], default: 'COMPLETED' },
  ipAddress: { type: String, default: '192.168.1.104' },
  executedAt: { type: Date, default: Date.now },
});

// 3. Approval Model
const Approval = createDualModel('Approval', 'approvals', {
  approvalId: { type: String, required: true, unique: true },
  requestId: { type: String, required: true },
  agentId: { type: String, required: true },
  agentName: { type: String, required: true },
  action: { type: String, required: true },
  resource: { type: String, required: true },
  riskScore: { type: Number, required: true },
  riskLevel: { type: String, required: true },
  reasons: [{ type: String }],
  userIntent: { type: String, default: '' },
  status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED'], default: 'PENDING' },
  reviewedBy: { type: String, default: null },
  reviewedAt: { type: Date, default: null },
  reviewNotes: { type: String, default: '' },
});

// 4. AuditLog Model
const AuditLog = createDualModel('AuditLog', 'auditLogs', {
  logId: { type: String, required: true, unique: true },
  timestamp: { type: Date, default: Date.now },
  agentId: { type: String, required: true },
  agentName: { type: String, required: true },
  action: { type: String, required: true },
  resource: { type: String, required: true },
  riskScore: { type: Number, required: true },
  decision: { type: String, required: true },
  reason: { type: String, required: true },
  ipAddress: { type: String, default: '192.168.1.104' },
  payload: { type: Object, default: {} },
});

// 5. Alert Model
const Alert = createDualModel('Alert', 'alerts', {
  alertId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  type: {
    type: String,
    enum: ['UNAUTHORIZED_ACCESS', 'HIGH_RISK_ACTION', 'BEHAVIOR_ANOMALY', 'KILL_SWITCH_TRIGGERED', 'RATE_LIMIT_EXCEEDED', 'INTENT_VIOLATION'],
    default: 'HIGH_RISK_ACTION'
  },
  severity: { type: String, enum: ['CRITICAL', 'HIGH', 'MEDIUM', 'INFO'], required: true },
  agentId: { type: String, required: true },
  agentName: { type: String, required: true },
  message: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  acknowledged: { type: Boolean, default: false },
  riskScore: { type: Number, default: 0 },
});

// 6. User Model
const User = createDualModel('User', 'users', {
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'Security Admin' },
});

// 7. BehaviorLog Model
const BehaviorLog = createDualModel('BehaviorLog', 'behaviorLogs', {
  agentId: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  requestCount: { type: Number, default: 0 },
  deviationScore: { type: Number, default: 0 },
  anomalyDetected: { type: Boolean, default: false },
});

module.exports = {
  Agent,
  ActionRequest,
  Approval,
  AuditLog,
  Alert,
  User,
  BehaviorLog,
};
