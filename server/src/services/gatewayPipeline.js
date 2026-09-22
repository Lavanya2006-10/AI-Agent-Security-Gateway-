const { v4: uuidv4 } = require('uuid');
const identityService = require('./identityService');
const permissionService = require('./permissionService');
const intentAnalysisService = require('./intentAnalysisService');
const actionAnalysisService = require('./actionAnalysisService');
const behaviorAnalysisService = require('./behaviorAnalysisService');
const riskEngine = require('./riskEngine');
const humanApprovalService = require('./humanApprovalService');
const actionExecutionService = require('./actionExecutionService');
const auditService = require('./auditService');
const alertService = require('./alertService');
const { ActionRequest } = require('../models');

/**
 * AI Agent Security Gateway: Master Pipeline
 * Orchestrates all 11 security microservices sequentially
 */
class GatewayPipeline {
  async processRequest({
    agentId,
    apiKey,
    action,
    resource,
    context = '',
    ipAddress = '192.168.1.104',
  }) {
    const pipelineStartTime = Date.now();
    const requestId = `req_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    const pipelineSteps = [];

    // Step 1: Identity Service
    const identityResult = await identityService.authenticateAgent({ agentId, apiKey });
    pipelineSteps.push(identityResult);
    const agent = identityResult.agent;

    // Step 2: Permission / Policy Service
    let permissionResult;
    if (identityResult.authenticated && agent) {
      permissionResult = permissionService.checkPermission(agent, action, resource);
    } else {
      permissionResult = {
        step: 2,
        name: 'Permission / Policy Service',
        status: 'FAILED',
        latencyMs: 1,
        authorized: false,
        reason: identityResult.reason || 'Unauthenticated agent cannot be evaluated for authorization',
        violation: true,
      };
    }
    pipelineSteps.push(permissionResult);

    // Step 3: Intent Analysis Service
    const intentResult = intentAnalysisService.analyzeIntent(context, action, resource);
    pipelineSteps.push(intentResult);

    // Step 4: Action Analysis Service
    const actionResult = actionAnalysisService.analyzeAction(action, resource);
    pipelineSteps.push(actionResult);

    // Step 5: Behavioral Analysis Service
    const behaviorResult = await behaviorAnalysisService.analyzeBehavior(
      agent,
      action,
      !permissionResult.authorized
    );
    pipelineSteps.push(behaviorResult);

    // Step 6: Risk Engine
    const riskResult = riskEngine.calculateRisk({
      agent,
      action,
      resource,
      identityResult,
      permissionResult,
      intentResult,
      actionResult,
      behaviorResult,
      context,
    });
    pipelineSteps.push(riskResult);

    const { riskScore, riskLevel, riskFactors, decision, blockReason } = riskResult;

    // Step 7: Human Approval Service (if 71 - 89)
    let approvalTicket = null;
    if (decision === 'PENDING_APPROVAL') {
      approvalTicket = await humanApprovalService.createApprovalTicket({
        requestId,
        agentId: agent ? agent.agentId : 'unknown',
        agentName: agent ? agent.name : 'Unknown Agent',
        action,
        resource,
        riskScore,
        riskLevel,
        riskFactors,
        userIntent: context,
      });

      pipelineSteps.push({
        step: 7,
        name: 'Human Approval Service',
        status: 'WARNING',
        latencyMs: 8,
        ticketId: approvalTicket.approvalId,
        detail: `Queued for Human Authorization: Ticket #${approvalTicket.approvalId}`,
      });
    } else {
      pipelineSteps.push({
        step: 7,
        name: 'Human Approval Service',
        status: 'PASSED',
        latencyMs: 2,
        detail: decision === 'ALLOW' ? 'Auto-Bypass: Risk score qualifies for automated execution' : 'Skipped: Request blocked by security policy',
      });
    }

    // Step 8: Action Execution Service
    const executionResult = await actionExecutionService.executeAction({
      action,
      resource,
      decision,
      agentName: agent ? agent.name : 'Unknown',
      blockReason,
    });
    pipelineSteps.push(executionResult);

    // Step 9: Audit & Logging Service
    const auditResult = await auditService.logEvent({
      agentId: agent ? agent.agentId : 'unknown',
      agentName: agent ? agent.name : 'Unknown Agent',
      action,
      resource,
      riskScore,
      decision,
      reason: blockReason || (decision === 'PENDING_APPROVAL' ? 'Awaiting Human Approval' : 'Policy Verified & Safe'),
      ipAddress,
      payload: {
        requestId,
        context,
        riskFactors,
        intentMatch: intentResult.intentStatus,
      },
    });
    pipelineSteps.push(auditResult);

    // Step 10: Alert Service (Asynchronous check)
    const alert = await alertService.triggerAlertIfRequired({
      decision,
      riskScore,
      agent,
      action,
      resource,
      reason: blockReason || (intentResult.penalty > 0 ? intentResult.reason : ''),
      isAnomaly: behaviorResult.isAnomaly,
      permissionViolated: !permissionResult.authorized,
    });

    // Store complete ActionRequest transaction record
    const requestRecord = await ActionRequest.create({
      requestId,
      agentId: agent ? agent.agentId : (agentId || 'unknown'),
      agentName: agent ? agent.name : 'Unidentified Agent',
      action,
      resource,
      context,
      riskScore,
      riskLevel,
      riskFactors,
      intentMatch: {
        status: intentResult.intentStatus,
        reason: intentResult.reason,
      },
      behaviorDeviation: {
        normalFreq: behaviorResult.normalBehaviorScore,
        currentFreq: behaviorResult.currentFreq,
        deviationScore: behaviorResult.deviationScore,
        isAnomaly: behaviorResult.isAnomaly,
      },
      pipelineSteps,
      decision,
      status: decision === 'PENDING_APPROVAL' ? 'PENDING' : decision === 'BLOCK' ? 'BLOCKED' : 'COMPLETED',
      ipAddress,
      executedAt: new Date(),
    });

    const totalPipelineLatency = Date.now() - pipelineStartTime;

    return {
      success: decision !== 'BLOCK',
      requestId,
      decision,
      riskScore,
      riskLevel,
      riskFactors,
      intentMatch: {
        status: intentResult.intentStatus,
        reason: intentResult.reason,
      },
      behaviorDeviation: {
        normalBehavior: `${behaviorResult.normalBehaviorScore}%`,
        deviationScore: `${behaviorResult.deviationScore}%`,
        isAnomaly: behaviorResult.isAnomaly,
      },
      pipelineSteps,
      approvalTicket: approvalTicket ? { id: approvalTicket.approvalId, status: approvalTicket.status } : null,
      executionResult: executionResult.result,
      totalLatencyMs: totalPipelineLatency,
      alertGenerated: !!alert,
      record: requestRecord,
    };
  }
}

module.exports = new GatewayPipeline();
