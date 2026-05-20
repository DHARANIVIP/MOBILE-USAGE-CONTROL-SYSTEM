const mongoose = require('mongoose');

const ScheduleSchema = new mongoose.Schema({
    adminId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    className: { type: String, required: true, trim: true }, // Targeted classroom/batch
    blockedCategories: [{ type: String, enum: ['Social Media', 'Entertainment', 'Games', 'Educational'] }], // App categorization
    startTime: { type: String, required: true }, // Format: "HH:MM" (e.g., "09:00")
    endTime: { type: String, required: true },   // Format: "HH:MM" (e.g., "16:00")
    status: { type: String, enum: ['Start', 'Pause', 'Stop'], default: 'Stop' } // Active command switches
}, { timestamps: true });

// Optimized database indexing for high-frequency geofence/polling lookups
ScheduleSchema.index({ className: 1, status: 1 });

module.exports = mongoose.model('Schedule', ScheduleSchema);