const humanApprovalService = require('../services/humanApprovalService');
const { Approval } = require('../models');

const getApprovals = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status && status !== 'ALL') {
      filter.status = status;
    }
    const approvals = await Approval.find(filter, { createdAt: -1 });
    return res.json(approvals);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const approveRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { reviewerName, notes } = req.body;
    const result = await humanApprovalService.approveTicket(id, reviewerName, notes);
    return res.json({ success: true, approval: result });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

const rejectRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { reviewerName, reason } = req.body;
    const result = await humanApprovalService.rejectTicket(id, reviewerName, reason);
    return res.json({ success: true, approval: result });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

module.exports = {
  getApprovals,
  approveRequest,
  rejectRequest,
};
