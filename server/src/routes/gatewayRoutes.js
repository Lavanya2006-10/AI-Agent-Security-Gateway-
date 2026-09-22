const express = require('express');
const router = express.Router();
const gatewayController = require('../controllers/gatewayController');

router.post('/request', gatewayController.handleGatewayRequest);
router.post('/risk-score', gatewayController.handleRiskScoreCheck);

module.exports = router;
