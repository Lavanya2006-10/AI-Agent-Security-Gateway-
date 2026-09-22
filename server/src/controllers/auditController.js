const auditService = require('../services/auditService');

const getAuditLogs = async (req, res) => {
  try {
    const { page = 1, limit = 25, agent, riskLevel, decision, search } = req.query;
    const result = await auditService.getLogs(
      { agent, riskLevel, decision, search },
      { page, limit }
    );
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAuditLogs,
};
