export const notFound = (req, res, next) => {
    res.status(404).json({
        status: 'error',
        message: `Route ${req.originalUrl} notFound`,
        path: req.originalUrl,
        method: req.method
    })
}

export const errorHandler = (error, req, res, next) => {

    // Mongoose Validation error
    if (error.name === 'ValidationError') {
        const errors = Object.values(error.errors).map((err) => err.message);
        const message = `Validation Error: ${errors.join(', ')}`;
        return res.status(400).json({
            status: 'error',
            message,
            errors
        })
    }

    // Mongoose Cast Error (invalid object id)
    if (error.name === 'CastError') {
        return res.status(400).json({
            status: 'error',
            message: "Invalid ID Format"
        })
    }

    // Duplicate Key Error
    if (error.code === 11000) {
        const field = Object.keys(error.keyValue)[0];
        res.status(400).json({
            status: 'error',
            message: `${field} already exists`
        });
        return;
    }
    
    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        const message = 'Invalid token';
        error = { message, statusCode: 401 };
    }

    if (err.name === 'TokenExpiredError') {
        const message = 'Token expired';
        error = { message, statusCode: 401 };
    }

    // Default Error Response
    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal Server Error';

    return res.status(statusCode).json({
        status: 'error',
        message
    })
}