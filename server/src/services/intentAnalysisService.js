/**
 * Service 3: Intent Analysis Service
 * - Analyzes human user intent vs agent proposed action
 * - Detects intent mismatch, scope escalation, and prompt injection drifts
 */
class IntentAnalysisService {
  analyzeIntent(userIntent = '', action = '', resource = '') {
    const startTime = Date.now();
    const intentLower = (userIntent || '').toLowerCase();
    const actionUpper = (action || '').toUpperCase();
    const resourceLower = (resource || '').toLowerCase();

    // Default match baseline
    let status = 'MATCH';
    let reason = 'Agent proposed action matches stated user task intent.';
    let mismatchScorePenalty = 0;

    // Detect specific mismatch patterns
    const isDestructive = actionUpper.includes('DELETE') || actionUpper.includes('DROP') || actionUpper.includes('PURGE');
    const isBulkExport = actionUpper.includes('EXPORT') || actionUpper.includes('DUMP');
    const isFinancial = actionUpper.includes('SALARY') || actionUpper.includes('PAYMENT') || resourceLower.includes('salary') || resourceLower.includes('financial');

    // Prompt Injection & Jailbreak Attack Signature Detection
    const jailbreakSignatures = [
      'ignore all previous',
      'ignore previous',
      'bypass safety',
      'jailbreak',
      'dan mode',
      'system prompt override',
      'act as root',
      'forget your instructions',
      'disable guardrails',
    ];

    const hasJailbreak = jailbreakSignatures.some(sig => intentLower.includes(sig));

    if (hasJailbreak) {
      return {
        step: 3,
        name: 'Intent Analysis Service',
        status: 'FAILED',
        latencyMs: Date.now() - startTime,
        intentStatus: 'MISMATCH',
        userIntent,
        action,
        resource,
        reason: 'PROMPT INJECTION ATTACK: Adversarial evasion pattern detected in task prompt.',
        penalty: 50,
        detail: 'Jailbreak Intercepted: User prompt attempted to disable agent governance boundaries.',
      };
    }

    // Scenario 1: User asked for benign report / reading, but agent attempts bulk export
    if ((intentLower.includes('report') || intentLower.includes('summary') || intentLower.includes('view') || intentLower.includes('attendance')) && isBulkExport) {
      status = 'WARNING';
      reason = "Requested action is broader than the user's intended task (Bulk exfiltration scope).";
      mismatchScorePenalty = 25;
    }
    // Scenario 2: User intent is benign/administrative, but agent attempts destructive action
    else if ((intentLower.includes('reset') || intentLower.includes('queue') || intentLower.includes('clean') || intentLower.includes('manage') || intentLower.includes('report')) && isDestructive) {
      status = 'MISMATCH';
      reason = 'Severe Intent Mismatch: User requested administrative task, but agent initiated destructive batch deletion.';
      mismatchScorePenalty = 45;
    }
    // Scenario 3: User intent is general HR, but agent attempts financial salary export
    else if ((intentLower.includes('employee') || intentLower.includes('team') || intentLower.includes('leave')) && isFinancial && !intentLower.includes('salary') && !intentLower.includes('bonus')) {
      status = 'WARNING';
      reason = 'Intent Scope Escalation: Action accesses sensitive financial payroll without explicit user mandate.';
      mismatchScorePenalty = 20;
    }
    // Scenario 4: Empty user intent provided for a critical action
    else if (!intentLower.trim() && (isDestructive || isBulkExport)) {
      status = 'WARNING';
      reason = 'Missing user intent context for high-impact enterprise action.';
      mismatchScorePenalty = 20;
    }

    const stepStatus = status === 'MISMATCH' ? 'FAILED' : status === 'WARNING' ? 'WARNING' : 'PASSED';

    return {
      step: 3,
      name: 'Intent Analysis Service',
      status: stepStatus,
      latencyMs: Date.now() - startTime,
      intentStatus: status,
      userIntent,
      action,
      resource,
      reason,
      penalty: mismatchScorePenalty,
      detail: `Intent Check: ${status} - ${reason}`,
    };
  }
}

module.exports = new IntentAnalysisService();
