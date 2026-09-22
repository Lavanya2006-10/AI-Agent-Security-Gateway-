// Security Gateway Constants & Configuration Rules

const RISK_LEVELS = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL',
};

const DECISIONS = {
  ALLOW: 'ALLOW',
  PENDING_APPROVAL: 'PENDING_APPROVAL',
  BLOCK: 'BLOCK',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
};

const RISK_THRESHOLDS = {
  LOW_MAX: 30,       // 0 - 30: Automatically ALLOW
  MEDIUM_MAX: 70,    // 31 - 70: ALLOW + MONITOR
  HIGH_MAX: 89,      // 71 - 89: HUMAN APPROVAL REQUIRED
  CRITICAL_MIN: 90,  // 90 - 100: BLOCK
};

const ACTION_SENSITIVITY = {
  READ_PUBLIC: 5,
  READ_EMPLOYEE: 10,
  UPDATE_EMPLOYEE: 25,
  READ_PAYMENT: 25,
  EXPORT_CUSTOMER_DATA: 40,
  EXPORT_SALARY: 45,
  CREATE_PAYMENT: 50,
  DELETE_EMPLOYEE: 55,
  DELETE_ALL_EMPLOYEES: 85,
  EXECUTE_SYSTEM_COMMAND: 90,
};

const RESOURCE_SENSITIVITY = {
  'Public Knowledge Base': 5,
  'Employee Directory': 15,
  'Employee Database': 25,
  'Customer Records': 30,
  'Payroll / Salary Database': 40,
  'Financial Ledger': 45,
  'System Configuration': 50,
};

const SEVERITY_COLORS = {
  LOW: '#10B981',      // Emerald Green
  MEDIUM: '#F59E0B',   // Amber / Orange
  HIGH: '#8B5CF6',     // Violet / Purple (Approval)
  CRITICAL: '#EF4444', // Rose Red (Block)
  INFO: '#3B82F6',     // Cyan / Blue
};

module.exports = {
  RISK_LEVELS,
  DECISIONS,
  RISK_THRESHOLDS,
  ACTION_SENSITIVITY,
  RESOURCE_SENSITIVITY,
  SEVERITY_COLORS,
};
