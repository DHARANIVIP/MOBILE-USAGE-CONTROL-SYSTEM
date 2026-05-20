const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, role, classSection } = req.body;
        const userExists = await User.findOne({ email });

        if (userExists) return res.status(400).json({ success: false, error: 'User already exists' });

        const user = await User.create({ name, email, password, role, classSection });
        res.status(201).json({
            success: true,
            token: generateToken(user._id),
            data: { id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { email, password, fcmToken } = req.body;
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            if (fcmToken) {
                user.fcmToken = fcmToken;
                await user.save();
            }
            res.json({
                success: true,
                token: generateToken(user._id),
                data: { id: user._id, name: user.name, email: user.email, role: user.role, classSection: user.classSection }
            });
        } else {
            res.status(401).json({ success: false, error: 'Invalid credentials' });
        }
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};