const UsageLog = require('../models/UsageLog');

exports.syncDeviceTelemetry = async (req, res) => {
    try {
        const { studentId, date, totalScreenTime, appLogs, directViolation } = req.body;

        // Upsert operations allow background processing to sync without creating duplicate date records
        const log = await UsageLog.findOneAndUpdate(
            { studentId, date },
            { 
                $set: { totalScreenTime },
                $push: { appLogs: { $each: appLogs } },
                $inc: { violationAttempts: directViolation ? 1 : 0 }
            },
            { new: true, upsert: true }
        );

        res.status(200).json({ success: true, message: 'Telemetry synchronized safely', data: log });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

exports.getClassAnalytics = async (req, res) => {
    try {
        const { date } = req.query;
        const analytics = await UsageLog.find({ date }).populate('studentId', 'name classSection');
        res.status(200).json({ success: true, data: analytics });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};