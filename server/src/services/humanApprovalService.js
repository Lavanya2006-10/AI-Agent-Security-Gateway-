const { v4: uuidv4 } = require('uuid');
const { Approval, ActionRequest } = require('../models');

/**
 * Service 7: Human Approval Service
 * - Handles Human-In-The-Loop (HITL) authorization for 71-89 risk requests
 * - Routes pending requests to SecOps administrator queue
 * - Executes approval or rejection actions
 */
class HumanApprovalService {
  async createApprovalTicket({
    requestId,
    agentId,
    agentName,
    action,
    resource,
    riskScore,
    riskLevel,
    riskFactors = [],
    userIntent = '',
  }) {
    const reasons = riskFactors.map(f => `${f.factor}: ${f.reason} (+${f.points})`);

    const ticket = await Approval.create({
      approvalId: `appr_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      requestId,
      agentId,
      agentName,
      action,
      resource,
      riskScore,
      riskLevel,
      reasons,
      userIntent,
      status: 'PENDING',
    });

    return ticket;
  }

  async approveTicket(approvalId, reviewerName = 'Security Admin', notes = '') {
    const ticket = await Approval.findOne({ approvalId });
    if (!ticket) {
      throw new Error(`Approval ticket ${approvalId} not found`);
    }

    if (ticket.status !== 'PENDING') {
      throw new Error(`Approval ticket is already ${ticket.status}`);
    }

    const updated = await Approval.findByIdAndUpdate(ticket._id, {
      status: 'APPROVED',
      reviewedBy: reviewerName,
      reviewedAt: new Date(),
      reviewNotes: notes || 'Approved by Security Admin via gateway console.',
    });

    // Also update associated ActionRequest
    await ActionRequest.updateOne(
      { requestId: ticket.requestId },
      { status: 'APPROVED', decision: 'ALLOW' }
    );

    return updated;
  }

  async rejectTicket(approvalId, reviewerName = 'Security Admin', reason = '') {
    const ticket = await Approval.findOne({ approvalId });
    if (!ticket) {
      throw new Error(`Approval ticket ${approvalId} not found`);
    }

    if (ticket.status !== 'PENDING') {
      throw new Error(`Approval ticket is already ${ticket.status}`);
    }

    const updated = await Approval.findByIdAndUpdate(ticket._id, {
      status: 'REJECTED',
      reviewedBy: reviewerName,
      reviewedAt: new Date(),
      reviewNotes: reason || 'Rejected by Security Admin due to elevated enterprise risk.',
    });

    // Also update associated ActionRequest
    await ActionRequest.updateOne(
      { requestId: ticket.requestId },
      { status: 'REJECTED', decision: 'BLOCK' }
    );

    return updated;
  }
}

module.exports = new HumanApprovalService();
