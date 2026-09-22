const express = require('express');
const router = express.Router();
const gatewayController = require('../controllers/gatewayController');

router.get('/', gatewayController.getRequestsList);
router.get('/:id', gatewayController.getRequestById);

module.exports = router;
