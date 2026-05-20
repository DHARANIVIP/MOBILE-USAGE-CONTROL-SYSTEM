const express = require('express');
const router = express.Router();
const { syncDeviceTelemetry, getClassAnalytics } = require('../controllers/usageController');

router.post('/sync', syncDeviceTelemetry);
router.get('/analytics', getClassAnalytics);

module.exports = router;