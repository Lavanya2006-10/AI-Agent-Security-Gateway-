const express = require('express');
const router = express.Router();
const alertController = require('../controllers/alertController');

router.get('/', alertController.getAlerts);
router.post('/:id/acknowledge', alertController.acknowledgeAlert);

module.exports = router;
