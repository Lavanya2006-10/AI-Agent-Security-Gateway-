/**
 * Service 8: Action Execution Service
 * - Sandboxed enterprise dispatcher
 * - Only dispatches to Enterprise Systems (APIs, Databases, Microservices) if explicitly ALLOWED or APPROVED
 * - Immediately enforces ACCESS DENIED for BLOCKED or REJECTED requests
 */
class ActionExecutionService {
  async executeAction({ action, resource, decision, agentName, blockReason }) {
    const startTime = Date.now();

    if (decision === 'BLOCK' || decision === 'REJECTED') {
      return {
        step: 8,
        name: 'Action Execution Service',
        status: 'FAILED',
        executed: false,
        latencyMs: Date.now() - startTime,
        systemTarget: 'ACCESS_DENIED',
        result: {
          error: 'ACCESS DENIED BY SECURITY GATEWAY',
          code: 403,
          reason: blockReason || 'Security policy enforcement blocked downstream execution',
          protectionApplied: true,
        },
        detail: `Blocked: Dispatch to '${resource}' halted. Zero downstream calls made.`,
      };
    }

    if (decision === 'PENDING_APPROVAL') {
      return {
        step: 8,
        name: 'Action Execution Service',
        status: 'WARNING',
        executed: false,
        latencyMs: Date.now() - startTime,
        systemTarget: 'APPROVAL_HOLD_QUEUE',
        result: {
          status: 'QUEUED_FOR_HUMAN_APPROVAL',
          code: 202,
          message: 'Execution quarantined pending administrative SecOps review',
        },
        detail: 'Quarantined: Awaiting human authorization before enterprise dispatch.',
      };
    }

    // Decision is ALLOW or APPROVED -> Safe execution
    const mockExecutionData = this.generateEnterpriseMockResult(action, resource);

    return {
      step: 8,
      name: 'Action Execution Service',
      status: 'PASSED',
      executed: true,
      latencyMs: Date.now() - startTime + 14,
      systemTarget: `Enterprise System: [${resource}]`,
      result: mockExecutionData,
      detail: `Success: Dispatch to '${resource}' verified & executed securely.`,
    };
  }

  generateEnterpriseMockResult(action, resource) {
    if (action.includes('READ_EMPLOYEE')) {
      return {
        status: 200,
        recordsReturned: 25,
        fieldsRetrieved: ['id', 'name', 'department', 'title', 'hire_date'],
        dataset: 'EMPLOYEE_DIRECTORY_SECURE_READ',
      };
    }
    if (action.includes('UPDATE_EMPLOYEE')) {
      return {
        status: 200,
        recordsUpdated: 1,
        auditHash: 'sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
      };
    }
    if (action.includes('EXPORT_SALARY')) {
      return {
        status: 200,
        recordsExported: 450,
        watermark: 'CONFIDENTIAL-APPROVED-BY-SECOPS',
        checksum: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      };
    }
    return {
      status: 200,
      operation: action,
      target: resource,
      executionTimestamp: new Date().toISOString(),
      authorizedChannel: 'AI_GATEWAY_TLS_1.3',
    };
  }
}

module.exports = new ActionExecutionService();
