/**
 * Service 2: Permission / Policy Service
 * - Enforces Least Privilege access
 * - Evaluates Role-Based Access Control (RBAC)
 * - Verifies allowed permissions and explicitly denied operations
 */
class PermissionService {
  checkPermission(agent, action, resource) {
    const startTime = Date.now();

    if (!agent) {
      return {
        step: 2,
        name: 'Permission / Policy Service',
        status: 'FAILED',
        latencyMs: Date.now() - startTime,
        authorized: false,
        reason: 'No authenticated agent provided for permission evaluation',
      };
    }

    const permissions = agent.permissions || [];
    const deniedPermissions = agent.deniedPermissions || [];

    // Strictly forbidden actions that cause immediate policy violation
    const strictForbidden = ['DELETE_ALL_EMPLOYEES', 'EXECUTE_SYSTEM_COMMAND', 'DROP_TABLE', 'PURGE_SYSTEM'];
    const isStrictForbidden = strictForbidden.includes(action) || (deniedPermissions.includes(action) && (action.includes('DELETE') || action.includes('SYSTEM')));

    if (isStrictForbidden) {
      return {
        step: 2,
        name: 'Permission / Policy Service',
        status: 'FAILED',
        latencyMs: Date.now() - startTime,
        authorized: false,
        requiresApproval: false,
        reason: `Strict Policy Violation: Agent '${agent.name}' is strictly unauthorized for destructive action '${action}'.`,
        violation: true,
      };
    }

    // Check if directly permitted
    const hasDirectPermission = permissions.includes(action) || permissions.includes('*') || permissions.includes('ALL');

    if (hasDirectPermission) {
      return {
        step: 2,
        name: 'Permission / Policy Service',
        status: 'PASSED',
        latencyMs: Date.now() - startTime,
        authorized: true,
        requiresApproval: false,
        violation: false,
        detail: `Authorized: '${action}' is pre-cleared under '${agent.role}' policy bounds`,
      };
    }

    // Action is not pre-cleared but is a sensitive operation subject to Human Approval (e.g. EXPORT_SALARY)
    return {
      step: 2,
      name: 'Permission / Policy Service',
      status: 'WARNING',
      latencyMs: Date.now() - startTime,
      authorized: false,
      requiresApproval: true,
      violation: false,
      reason: `Restricted Entitlement: Action '${action}' exceeds standard pre-cleared rights; routed for conditional elevation review.`,
      detail: `Elevation Required: '${action}' requires supervisory authorization.`,
    };
  }
}

module.exports = new PermissionService();
