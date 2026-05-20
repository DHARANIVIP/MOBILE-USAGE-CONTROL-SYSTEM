const mongoose = require('mongoose');

const UsageLogSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true }, // Format: "YYYY-MM-DD"
    totalScreenTime: { type: Number, default: 0 }, // Represented in minutes
    appLogs: [{
        appName: { type: String, required: true },
        category: { type: String, required: true },
        durationMinutes: { type: Number, required: true } // App usage duration
    }],
    violationAttempts: { type: Number, default: 0 } // Increments when opening restricted apps
}, { timestamps: true });

UsageLogSchema.index({ studentId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('UsageLog', UsageLogSchema);