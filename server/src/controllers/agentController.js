const { v4: uuidv4 } = require('uuid');
const { Agent, ActionRequest } = require('../models');
const killSwitchService = require('../services/killSwitchService');

const getAgents = async (req, res) => {
  try {
    const agents = await Agent.find({}, { trustScore: -1 });
    return res.json(agents);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const getAgentById = async (req, res) => {
  try {
    const { id } = req.params;
    const agent = (await Agent.findOne({ agentId: id })) || (await Agent.findById(id));
    if (!agent) return res.status(404).json({ error: 'Agent not found' });

    // Fetch recent requests and risk history for this agent
    const recentRequests = await ActionRequest.find(
      { agentId: agent.agentId },
      { executedAt: -1 },
      15
    );

    // Compute average risk score
    const riskScores = recentRequests.map(r => r.riskScore);
    const avgRisk = riskScores.length > 0
      ? Math.round(riskScores.reduce((a, b) => a + b, 0) / riskScores.length)
      : 20;

    return res.json({
      ...agent,
      recentRequests,
      avgRiskScore: avgRisk,
      totalRequestsCount: recentRequests.length,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const createAgent = async (req, res) => {
  try {
    const { name, role, permissions = [], deniedPermissions = [], trustScore = 85, description } = req.body;
    if (!name || !role) {
      return res.status(400).json({ error: 'Name and Role are required' });
    }

    const cleanId = name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const agentId = `${cleanId}-${Math.floor(Math.random() * 100)}`;
    const apiKey = `sk_live_${uuidv4().replace(/-/g, '')}`;

    const newAgent = await Agent.create({
      name,
      agentId,
      role,
      apiKey,
      trustScore: Number(trustScore) || 85,
      status: 'ACTIVE',
      permissions,
      deniedPermissions,
      description: description || `Autonomous enterprise agent for ${role}`,
    });

    return res.status(201).json(newAgent);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const disableAgent = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const result = await killSwitchService.triggerKillSwitch(id, reason);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const enableAgent = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await killSwitchService.restoreAgent(id);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const updateAgent = async (req, res) => {
  try {
    const { id } = req.params;
    const agent = (await Agent.findOne({ agentId: id })) || (await Agent.findById(id));
    if (!agent) return res.status(404).json({ error: 'Agent not found' });

    const updated = await Agent.findByIdAndUpdate(agent._id, req.body);
    return res.json(updated);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAgents,
  getAgentById,
  createAgent,
  disableAgent,
  enableAgent,
  updateAgent,
};
