const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settingsController');

router.get('/', settingsController.getConfig);
router.post('/', settingsController.updateConfig);
router.post('/webhook/test', settingsController.testWebhook);
router.post('/test-webhook', settingsController.testWebhook);
router.post('/mock-webhook', settingsController.testWebhook);

module.exports = router;
