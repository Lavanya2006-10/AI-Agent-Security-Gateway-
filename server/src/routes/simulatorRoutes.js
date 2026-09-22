const express = require('express');
const router = express.Router();
const simulatorController = require('../controllers/simulatorController');

router.post('/attack', simulatorController.simulateAttack);
router.get('/presets', simulatorController.getAttackPresets);

module.exports = router;
