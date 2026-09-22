const gatewayPipeline = require('../services/gatewayPipeline');
const { ActionRequest } = require('../models');

/**
 * Gateway Request Controller
 * Handles incoming agent action requests and dry-run risk estimations
 */
const handleGatewayRequest = async (req, res) => {
  try {
    const { agentId, apiKey, action, resource, context } = req.body;

    if (!action || !resource) {
      return res.status(400).json({
        error: 'Missing required parameters: action and resource are mandatory',
      });
    }

    const ipAddress = req.ip || req.headers['x-forwarded-for'] || '192.168.1.104';

    const result = await gatewayPipeline.processRequest({
      agentId,
      apiKey,
      action,
      resource,
      context,
      ipAddress,
    });

    return res.status(200).json(result);
  } catch (error) {
    console.error('[GatewayController] Request processing error:', error);
    return res.status(500).json({
      error: 'Security Gateway Pipeline Exception',
      message: error.message,
    });
  }
};

const handleRiskScoreCheck = async (req, res) => {
  try {
    const { agentId, apiKey, action, resource, context } = req.body;
    // Perform simulated evaluation
    const result = await gatewayPipeline.processRequest({
      agentId,
      apiKey,
      action,
      resource,
      context,
      ipAddress: '127.0.0.1 (Dry Run Evaluator)',
    });

    return res.status(200).json({
      riskScore: result.riskScore,
      riskLevel: result.riskLevel,
      riskFactors: result.riskFactors,
      decision: result.decision,
      intentMatch: result.intentMatch,
      behaviorDeviation: result.behaviorDeviation,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const getRequestsList = async (req, res) => {
  try {
    const { limit = 30, page = 1, agentId, decision } = req.query;
    const filter = {};
    if (agentId) filter.agentId = agentId;
    if (decision && decision !== 'ALL') filter.decision = decision;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const requests = await ActionRequest.find(filter, { executedAt: -1 }, parseInt(limit), skip);
    const total = await ActionRequest.countDocuments(filter);

    return res.json({ requests, total, page: parseInt(page) });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const getRequestById = async (req, res) => {
  try {
    const request = await ActionRequest.findOne({ requestId: req.params.id }) || await ActionRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ error: 'Request not found' });
    return res.json(request);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  handleGatewayRequest,
  handleRiskScoreCheck,
  getRequestsList,
  getRequestById,
};
