const Schedule = require('../models/Schedule');

exports.createOrUpdateSchedule = async (req, res) => {
    try {
        const { adminId, className, blockedCategories, startTime, endTime } = req.body;
        
        const schedule = await Schedule.findOneAndUpdate(
            { className },
            { adminId, blockedCategories, startTime, endTime, status: 'Stop' },
            { new: true, upsert: true }
        );

        res.status(200).json({ success: true, message: 'Class schedule set up successfully', data: schedule });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

exports.updateControlStatus = async (req, res) => {
    try {
        const { className, status } = req.body; // Expects 'Start', 'Pause', or 'Stop'
        const schedule = await Schedule.findOneAndUpdate({ className }, { status }, { new: true });
        
        if (!schedule) return res.status(404).json({ success: false, error: 'Schedule not found for this class' });

        // NOTE: Member 5 will hook up FCM push logic here to alert devices instantly!
        res.status(200).json({ success: true, message: `System status shifted to: ${status}`, data: schedule });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

exports.evaluateDeviceRestrictions = async (req, res) => {
    try {
        const { className } = req.query;
        const activeSchedule = await Schedule.findOne({ className });

        if (!activeSchedule || activeSchedule.status !== 'Start') {
            return res.status(200).json({ lockDevice: false, blockedCategories: [] });
        }

        // Precise server-side 24-hour window matching
        const now = new Date();
        const currentTime = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });

        if (currentTime >= activeSchedule.startTime && currentTime <= activeSchedule.endTime) {
            return res.status(200).json({ lockDevice: true, blockedCategories: activeSchedule.blockedCategories });
        }

        res.status(200).json({ lockDevice: false, blockedCategories: [] });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};