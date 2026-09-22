const alertService = require('../services/alertService');

const getAlerts = async (req, res) => {
  try {
    const { severity } = req.query;
    const alerts = await alertService.getAlerts({ severity });
    return res.json(alerts);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const acknowledgeAlert = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await alertService.acknowledgeAlert(id);
    return res.json({ success: true, alert: updated });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

module.exports = {
  getAlerts,
  acknowledgeAlert,
};
