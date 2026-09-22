const express = require('express');
const router = express.Router();
const agentController = require('../controllers/agentController');

router.get('/', agentController.getAgents);
router.post('/', agentController.createAgent);
router.get('/:id', agentController.getAgentById);
router.put('/:id', agentController.updateAgent);
router.post('/:id/disable', agentController.disableAgent);
router.post('/:id/enable', agentController.enableAgent);

module.exports = router;
