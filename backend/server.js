const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

// Initialize DB Engine
connectDB();

// Global Defensive Middlewares
app.use(helmet()); // Structural headers guard
app.use(morgan('dev')); // Dev Logging
app.use(cors()); // Permits multi-origin communication in IDX
app.use(express.json()); // Parsing payloads

// Route Management
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/schedules', require('./routes/scheduleRoutes'));
app.use('/api/usage', require('./routes/usageRoutes'));

// Global Fallback Health Check
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: "Online", platform: "Smart Classroom API Gateway" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Advanced Core system deployment running on secure port ${PORT}`));