const { ACTION_SENSITIVITY, RESOURCE_SENSITIVITY } = require('../config/constants');

/**
 * Service 4: Action Analysis Service
 * - Evaluates Action Type & Inherent Privileges
 * - Assesses Target Resource Sensitivity Level
 * - Detects Bulk / Mass Operations
 */
class ActionAnalysisService {
  analyzeAction(action, resource) {
    const startTime = Date.now();

    const actionBaseScore = ACTION_SENSITIVITY[action] !== undefined
      ? ACTION_SENSITIVITY[action]
      : (action.includes('DELETE') ? 60 : action.includes('EXPORT') ? 40 : action.includes('UPDATE') ? 25 : 15);

    const resourceBaseScore = RESOURCE_SENSITIVITY[resource] !== undefined
      ? RESOURCE_SENSITIVITY[resource]
      : (resource.toLowerCase().includes('salary') || resource.toLowerCase().includes('ledger') ? 40 : 20);

    const isBulk = action.includes('EXPORT') || action.includes('ALL') || action.includes('BULK') || action.includes('DUMP');
    const isDestructive = action.includes('DELETE') || action.includes('DROP') || action.includes('PURGE');
    const isHighPrivilege = actionBaseScore >= 40 || resourceBaseScore >= 35;

    let sensitivityRating = 'LOW';
    if (actionBaseScore >= 55 || resourceBaseScore >= 40) sensitivityRating = 'CRITICAL';
    else if (actionBaseScore >= 35 || resourceBaseScore >= 30) sensitivityRating = 'HIGH';
    else if (actionBaseScore >= 20 || resourceBaseScore >= 20) sensitivityRating = 'MEDIUM';

    const stepStatus = isDestructive && isBulk ? 'WARNING' : isHighPrivilege ? 'WARNING' : 'PASSED';

    return {
      step: 4,
      name: 'Action Analysis Service',
      status: stepStatus,
      latencyMs: Date.now() - startTime,
      actionBaseScore,
      resourceBaseScore,
      isBulk,
      isDestructive,
      isHighPrivilege,
      sensitivityRating,
      detail: `Sensitivity: ${sensitivityRating} | Resource: ${resource} (${resourceBaseScore} pts) | Bulk: ${isBulk ? 'YES' : 'NO'}`,
    };
  }
}

module.exports = new ActionAnalysisService();
