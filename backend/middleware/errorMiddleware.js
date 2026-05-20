const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;

    console.error(`🛑 System Exception Logged: ${err.stack}`);

    // Mongoose bad ObjectId error format
    if (err.name === 'CastError') {
        const message = `Resource not found with id of ${err.value}`;
        return res.status(404).json({ success: false, error: message });
    }

    // Mongoose duplicate key validation error
    if (err.code === 11000) {
        const message = 'Duplicate field value entered into unique record schema';
        return res.status(400).json({ success: false, error: message });
    }

    res.status(error.statusCode || 500).json({
        success: false,
        error: error.message || 'Internal Server Runtime Disruption'
    });
};

module.exports = errorHandler;