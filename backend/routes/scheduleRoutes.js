const express = require('express');
const router = express.Router();
const { createOrUpdateSchedule, updateControlStatus, evaluateDeviceRestrictions } = require('../controllers/scheduleController');

router.post('/configure', createOrUpdateSchedule);
router.post('/control', updateControlStatus);
router.get('/evaluate', evaluateDeviceRestrictions);

module.exports = router;