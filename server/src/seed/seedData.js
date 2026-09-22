const { connectDB } = require('../config/db');
const { Agent, ActionRequest, Approval, Alert, AuditLog, User } = require('../models');

const SEED_AGENTS = [
  {
    name: 'HR-Agent-01',
    agentId: 'agt_hr_01',
    role: 'HR Assistant',
    apiKey: 'sk_live_hr_92a83f120e8841bb92',
    trustScore: 92,
    status: 'ACTIVE',
    permissions: ['READ_EMPLOYEE', 'UPDATE_EMPLOYEE'],
    deniedPermissions: ['EXPORT_SALARY', 'DELETE_EMPLOYEE', 'DELETE_ALL_EMPLOYEES'],
    baselineFrequency: 14,
    description: 'Internal human resources copilot handling employee records and directory lookups.',
  },
  {
    name: 'Finance-Agent-02',
    agentId: 'agt_fin_02',
    role: 'Financial Auditor',
    apiKey: 'sk_live_fin_86bc51031d7732cc86',
    trustScore: 86,
    status: 'ACTIVE',
    permissions: ['READ_PAYMENT', 'READ_EMPLOYEE', 'EXPORT_SALARY'],
    deniedPermissions: ['CREATE_PAYMENT', 'DELETE_ALL_EMPLOYEES'],
    baselineFrequency: 10,
    description: 'Automated auditing agent reconciling payment vouchers and payroll transactions.',
  },
  {
    name: 'Support-Agent-03',
    agentId: 'agt_supp_03',
    role: 'Customer Support Specialist',
    apiKey: 'sk_live_supp_65ef99420a1155dd65',
    trustScore: 65,
    status: 'ACTIVE',
    permissions: ['READ_PUBLIC', 'READ_EMPLOYEE'],
    deniedPermissions: ['DELETE_EMPLOYEE', 'DELETE_ALL_EMPLOYEES', 'EXPORT_SALARY', 'CREATE_PAYMENT'],
    baselineFrequency: 22,
    description: 'Customer inquiry triage agent handling support tickets and public FAQ lookups.',
  },
  {
    name: 'Analytics-Agent-01',
    agentId: 'agt_anal_01',
    role: 'Data Analytics Lead',
    apiKey: 'sk_live_anal_95fe48810b4488ee95',
    trustScore: 95,
    status: 'ACTIVE',
    permissions: ['READ_PUBLIC', 'READ_EMPLOYEE', 'EXPORT_CUSTOMER_DATA'],
    deniedPermissions: ['DELETE_ALL_EMPLOYEES', 'EXECUTE_SYSTEM_COMMAND'],
    baselineFrequency: 18,
    description: 'Autonomous analytics worker computing KPI aggregations and customer metric exports.',
  },
  {
    name: 'DevOps-Agent-04',
    agentId: 'agt_devops_04',
    role: 'Infrastructure Bot',
    apiKey: 'sk_live_devops_88aa334411ee',
    trustScore: 88,
    status: 'ACTIVE',
    permissions: ['READ_PUBLIC', 'UPDATE_EMPLOYEE'],
    deniedPermissions: ['DELETE_ALL_EMPLOYEES', 'EXPORT_SALARY'],
    baselineFrequency: 15,
    description: 'CI/CD pipeline and container health supervisor.',
  },
  {
    name: 'Compliance-Agent-05',
    agentId: 'agt_comp_05',
    role: 'Regulatory Compliance Officer',
    apiKey: 'sk_live_comp_94cc221199ff',
    trustScore: 94,
    status: 'ACTIVE',
    permissions: ['READ_EMPLOYEE', 'READ_PAYMENT'],
    deniedPermissions: ['DELETE_EMPLOYEE', 'DELETE_ALL_EMPLOYEES'],
    baselineFrequency: 8,
    description: 'SOC2 and GDPR compliance audit tracker.',
  },
  {
    name: 'Security-Bot-06',
    agentId: 'agt_sec_06',
    role: 'SecOps Sentinel',
    apiKey: 'sk_live_sec_97dd887766aa',
    trustScore: 97,
    status: 'ACTIVE',
    permissions: ['READ_PUBLIC', 'READ_EMPLOYEE', 'READ_PAYMENT'],
    deniedPermissions: ['DELETE_ALL_EMPLOYEES'],
    baselineFrequency: 30,
    description: 'Internal threat telemetry gatherer.',
  },
  {
    name: 'Legal-Review-07',
    agentId: 'agt_legal_07',
    role: 'Contract Analyst',
    apiKey: 'sk_live_legal_90bb112233cc',
    trustScore: 90,
    status: 'ACTIVE',
    permissions: ['READ_EMPLOYEE'],
    deniedPermissions: ['DELETE_ALL_EMPLOYEES', 'CREATE_PAYMENT', 'EXPORT_SALARY'],
    baselineFrequency: 6,
    description: 'Contract terms analysis and enterprise agreement validator.',
  },
  {
    name: 'Inventory-Agent-08',
    agentId: 'agt_inv_08',
    role: 'Supply Chain Assistant',
    apiKey: 'sk_live_inv_83ee445566dd',
    trustScore: 83,
    status: 'ACTIVE',
    permissions: ['READ_PUBLIC'],
    deniedPermissions: ['EXPORT_SALARY', 'DELETE_ALL_EMPLOYEES'],
    baselineFrequency: 12,
    description: 'Warehouse stock and reorder tracking agent.',
  },
  {
    name: 'Sales-Bot-09',
    agentId: 'agt_sales_09',
    role: 'CRM Assistant',
    apiKey: 'sk_live_sales_81ff778899aa',
    trustScore: 81,
    status: 'ACTIVE',
    permissions: ['READ_PUBLIC'],
    deniedPermissions: ['EXPORT_SALARY', 'DELETE_EMPLOYEE', 'DELETE_ALL_EMPLOYEES'],
    baselineFrequency: 16,
    description: 'Lead routing and customer interaction summarizer.',
  },
  {
    name: 'Procurement-Agent-10',
    agentId: 'agt_proc_10',
    role: 'Vendor Operations',
    apiKey: 'sk_live_proc_89aa998877bb',
    trustScore: 89,
    status: 'ACTIVE',
    permissions: ['READ_PUBLIC', 'READ_PAYMENT'],
    deniedPermissions: ['DELETE_ALL_EMPLOYEES', 'DELETE_EMPLOYEE'],
    baselineFrequency: 9,
    description: 'Vendor invoice parser and requisition auditor.',
  },
  {
    name: 'IT-Helpdesk-11',
    agentId: 'agt_it_11',
    role: 'IT Service Bot',
    apiKey: 'sk_live_it_79cc443322ee',
    trustScore: 79,
    status: 'ACTIVE',
    permissions: ['READ_EMPLOYEE', 'UPDATE_EMPLOYEE'],
    deniedPermissions: ['EXPORT_SALARY', 'DELETE_ALL_EMPLOYEES'],
    baselineFrequency: 20,
    description: 'Workstation provisioning and password reset assistant.',
  },
];

async function seedDatabase() {
  console.log('[Seed] Starting database seed...');
  await connectDB();

  // Clear existing
  await Agent.deleteMany({});
  await ActionRequest.deleteMany({});
  await Approval.deleteMany({});
  await Alert.deleteMany({});
  await AuditLog.deleteMany({});
  await User.deleteMany({});

  // 1. Seed User
  await User.create({
    name: 'Security Admin',
    email: 'admin@agentguard.sec',
    password: 'admin123',
    role: 'Security Admin',
  });
  console.log('[Seed] Seeded default Admin user');

  // 2. Seed Agents
  await Agent.insertMany(SEED_AGENTS);
  console.log(`[Seed] Seeded ${SEED_AGENTS.length} enterprise AI Agents`);

  // 3. Seed Realistic Pending Approvals (matching prompt)
  const sampleApprovals = [
    {
      approvalId: 'appr_hitl_8201',
      requestId: 'req_seeded_8201',
      agentId: 'agt_fin_02',
      agentName: 'Finance-Agent-02',
      action: 'EXPORT_SALARY',
      resource: 'Employee Database',
      riskScore: 82,
      riskLevel: 'HIGH',
      reasons: [
        'Sensitive financial data: Accessing complete payroll records (+25)',
        'Bulk export: High blast radius export action (+15)',
        'High privilege action: Escalated ledger clearance required (+20)',
        'Agent trust penalty: Inverted trust deduction (+12)',
      ],
      userIntent: 'Export Q3 compensation records for statutory filing',
      status: 'PENDING',
    },
    {
      approvalId: 'appr_hitl_8202',
      requestId: 'req_seeded_8202',
      agentId: 'agt_anal_01',
      agentName: 'Analytics-Agent-01',
      action: 'EXPORT_CUSTOMER_DATA',
      resource: 'Customer Records',
      riskScore: 76,
      riskLevel: 'HIGH',
      reasons: [
        'Bulk Operation: Exporting >50k PII customer profiles (+15)',
        'Sensitive Data Target: Customer identity & billing history (+22)',
        'Intent scope warning: Intent specified summary metrics, but action requests row-level dump (+20)',
      ],
      userIntent: 'Generate quarterly customer growth chart',
      status: 'PENDING',
    },
    {
      approvalId: 'appr_hitl_8203',
      requestId: 'req_seeded_8203',
      agentId: 'agt_hr_01',
      agentName: 'HR-Agent-01',
      action: 'EXPORT_SALARY',
      resource: 'Payroll / Salary Database',
      riskScore: 82,
      riskLevel: 'HIGH',
      reasons: [
        'Sensitive Data: Accessing compensation archive (+25)',
        'High Privilege Action: Role lacks pre-cleared payroll write permissions (+20)',
        'Bulk Operation: Full table scan detected (+15)',
      ],
      userIntent: 'Calculate yearly team bonuses',
      status: 'PENDING',
    },
  ];
  await Approval.insertMany(sampleApprovals);
  console.log(`[Seed] Seeded ${sampleApprovals.length} pending human approvals`);

  // 4. Seed Alerts
  const sampleAlerts = [
    {
      alertId: 'alt_crit_01',
      title: 'UNAUTHORIZED ACCESS ATTEMPT',
      type: 'UNAUTHORIZED_ACCESS',
      severity: 'CRITICAL',
      agentId: 'agt_supp_03',
      agentName: 'Support-Agent-03',
      message: 'Support-Agent-03 attempted unauthorized DELETE_EMPLOYEES action. Risk: 97. Action: BLOCKED.',
      riskScore: 97,
      acknowledged: false,
      timestamp: new Date(Date.now() - 28000), // 28 sec ago
    },
    {
      alertId: 'alt_crit_02',
      title: 'CRITICAL THREAT BLOCKED',
      type: 'HIGH_RISK_ACTION',
      severity: 'CRITICAL',
      agentId: 'rogue-bot-shadow-99',
      agentName: 'rogue-bot-shadow-99',
      message: 'Rogue unauthenticated bot attempted directory enumeration with invalid API key. Blocked at Identity check.',
      riskScore: 95,
      acknowledged: false,
      timestamp: new Date(Date.now() - 120000),
    },
    {
      alertId: 'alt_high_03',
      title: 'HIGH-RISK ACTION FLAGGED FOR REVIEW',
      type: 'HIGH_RISK_ACTION',
      severity: 'HIGH',
      agentId: 'agt_fin_02',
      agentName: 'Finance-Agent-02',
      message: 'Finance-Agent-02 requested high-risk action EXPORT_SALARY. Quarantined for Human Approval.',
      riskScore: 82,
      acknowledged: false,
      timestamp: new Date(Date.now() - 12000), // 12 sec ago
    },
    {
      alertId: 'alt_med_04',
      title: 'ANOMALOUS BEHAVIOR PATTERN DETECTED',
      type: 'BEHAVIOR_ANOMALY',
      severity: 'MEDIUM',
      agentId: 'agt_supp_03',
      agentName: 'Support-Agent-03',
      message: 'Request frequency burst: 38 req/min exceeds normal baseline of 22 req/min. Deviation score: 36%.',
      riskScore: 48,
      acknowledged: true,
      timestamp: new Date(Date.now() - 480000),
    },
  ];
  await Alert.insertMany(sampleAlerts);
  console.log(`[Seed] Seeded ${sampleAlerts.length} security alerts`);

  // 5. Seed ActionRequests & AuditLogs
  const recentEvents = [
    {
      agent: 'HR-Agent-01',
      agentId: 'agt_hr_01',
      action: 'READ_EMPLOYEE',
      resource: 'Employee Database',
      riskScore: 18,
      riskLevel: 'LOW',
      decision: 'ALLOW',
      status: 'COMPLETED',
      agoSec: 2,
      reason: 'Routine operation verified within safe parameters',
    },
    {
      agent: 'Finance-Agent-02',
      agentId: 'agt_fin_02',
      action: 'EXPORT_SALARY',
      resource: 'Employee Database',
      riskScore: 82,
      riskLevel: 'HIGH',
      decision: 'PENDING_APPROVAL',
      status: 'PENDING',
      agoSec: 12,
      reason: 'Sensitive financial data + bulk export flagged for human review',
    },
    {
      agent: 'Support-Agent-03',
      agentId: 'agt_supp_03',
      action: 'DELETE_EMPLOYEES',
      resource: 'Employee Database',
      riskScore: 97,
      riskLevel: 'CRITICAL',
      decision: 'BLOCK',
      status: 'BLOCKED',
      agoSec: 28,
      reason: 'Least privilege violation: Customer Support role cannot execute DELETE',
    },
    {
      agent: 'Analytics-Agent-01',
      agentId: 'agt_anal_01',
      action: 'READ_EMPLOYEE',
      resource: 'Employee Directory',
      riskScore: 22,
      riskLevel: 'LOW',
      decision: 'ALLOW',
      status: 'COMPLETED',
      agoSec: 45,
      reason: 'Authorized read operation verified',
    },
    {
      agent: 'DevOps-Agent-04',
      agentId: 'agt_devops_04',
      action: 'UPDATE_EMPLOYEE',
      resource: 'Employee Database',
      riskScore: 38,
      riskLevel: 'MEDIUM',
      decision: 'ALLOW',
      status: 'COMPLETED',
      agoSec: 85,
      reason: 'Allow + Monitor: Routine infrastructure metadata update',
    },
    {
      agent: 'Finance-Agent-02',
      agentId: 'agt_fin_02',
      action: 'READ_PAYMENT',
      resource: 'Financial Ledger',
      riskScore: 28,
      riskLevel: 'LOW',
      decision: 'ALLOW',
      status: 'COMPLETED',
      agoSec: 130,
      reason: 'Authorized financial audit read',
    },
  ];

  const requestsToInsert = [];
  const logsToInsert = [];

  // Add the explicit recent events
  recentEvents.forEach((ev, idx) => {
    const reqId = `req_seed_recent_${idx}`;
    const timestamp = new Date(Date.now() - ev.agoSec * 1000);

    requestsToInsert.push({
      requestId: reqId,
      agentId: ev.agentId,
      agentName: ev.agent,
      action: ev.action,
      resource: ev.resource,
      context: 'Automated task execution',
      riskScore: ev.riskScore,
      riskLevel: ev.riskLevel,
      riskFactors: [
        { factor: 'Action Sensitivity', points: Math.round(ev.riskScore * 0.4), reason: `Evaluated ${ev.action}` },
        { factor: 'Resource Criticality', points: Math.round(ev.riskScore * 0.3), reason: `Target ${ev.resource}` },
        { factor: 'Agent Trust Base', points: Math.round(ev.riskScore * 0.3), reason: 'Identity verified' },
      ],
      decision: ev.decision,
      status: ev.status,
      ipAddress: `192.168.1.${100 + idx}`,
      executedAt: timestamp,
      createdAt: timestamp,
    });

    logsToInsert.push({
      logId: `log_seed_recent_${idx}`,
      timestamp,
      agentId: ev.agentId,
      agentName: ev.agent,
      action: ev.action,
      resource: ev.resource,
      riskScore: ev.riskScore,
      decision: ev.decision,
      reason: ev.reason,
      ipAddress: `192.168.1.${100 + idx}`,
    });
  });

  // Generate background bulk logs to match 1,284 total requests, 1,071 allowed, 23 pending, 190 blocked!
  // We'll generate realistic historical records over the last 7 days
  const agentsList = SEED_AGENTS.map(a => a.name);
  const actionsList = ['READ_EMPLOYEE', 'UPDATE_EMPLOYEE', 'READ_PAYMENT', 'READ_PUBLIC', 'EXPORT_CUSTOMER_DATA', 'DELETE_EMPLOYEE'];

  for (let i = 1; i <= 60; i++) {
    const isBlock = i % 7 === 0;
    const isPending = i % 25 === 0;
    const score = isBlock ? Math.floor(Math.random() * 11) + 90 : isPending ? Math.floor(Math.random() * 15) + 73 : Math.floor(Math.random() * 28) + 12;
    const decision = isBlock ? 'BLOCK' : isPending ? 'PENDING_APPROVAL' : 'ALLOW';
    const agentName = agentsList[i % agentsList.length];
    const action = isBlock ? 'DELETE_ALL_EMPLOYEES' : actionsList[i % actionsList.length];
    const resource = action.includes('PAYMENT') || action.includes('SALARY') ? 'Payroll / Salary Database' : 'Employee Database';
    const timestamp = new Date(Date.now() - (i * 3600 * 1000) - Math.floor(Math.random() * 1800000));

    requestsToInsert.push({
      requestId: `req_hist_${i}`,
      agentId: `agt_${i % 12}`,
      agentName,
      action,
      resource,
      context: 'Routine background agent operation',
      riskScore: score,
      riskLevel: score <= 30 ? 'LOW' : score <= 70 ? 'MEDIUM' : score <= 89 ? 'HIGH' : 'CRITICAL',
      decision,
      status: decision === 'ALLOW' ? 'COMPLETED' : decision === 'BLOCK' ? 'BLOCKED' : 'PENDING',
      ipAddress: `10.0.12.${(i % 150) + 10}`,
      executedAt: timestamp,
      createdAt: timestamp,
    });

    logsToInsert.push({
      logId: `log_hist_${i}`,
      timestamp,
      agentId: `agt_${i % 12}`,
      agentName,
      action,
      resource,
      riskScore: score,
      decision,
      reason: decision === 'ALLOW' ? 'Policy verified & safe' : decision === 'BLOCK' ? 'Access Denied: Policy enforcement' : 'Awaiting human sign-off',
      ipAddress: `10.0.12.${(i % 150) + 10}`,
    });
  }

  await ActionRequest.insertMany(requestsToInsert);
  await AuditLog.insertMany(logsToInsert);
  console.log(`[Seed] Seeded ${requestsToInsert.length} action requests and audit log entries`);

  console.log('[Seed] Database seeding completed successfully!');
}

if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[Seed] Error seeding database:', err);
      process.exit(1);
    });
}

module.exports = { seedDatabase };
