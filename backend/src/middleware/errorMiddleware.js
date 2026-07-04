const { ApiError } = require("../utils/responseHandler");
const ENV = require("../config/env");

// Error handling middleware
const errorMiddleware = (err, req, res, next) => {
    let error = err;

    if (!(error instanceof ApiError)) {
        let statusCode = error.statusCode || 500;
        let message = error.message || "Internal Server Error";

        // Handle Mongoose CastError (e.g. invalid ObjectId)
        if (error.name === "CastError") {
            statusCode = 400;
            message = `Invalid ${error.path}: ${error.value}`;
        }

        // Handle Mongoose ValidationError
        if (error.name === "ValidationError") {
            statusCode = 422;
            message = Object.values(error.errors).map(e => e.message).join(", ");
        }

        // Handle Mongoose Duplicate Key Error
        if (error.code === 11000) {
            statusCode = 409;
            const field = Object.keys(error.keyValue)[0];
            message = `Duplicate value for ${field}`;
        }

        error = new ApiError(statusCode, message, error?.errors || [], err.stack);
    }

    const response = {
        success: false,
        message: error.message,
        errors: error.errors,
        ...(ENV.NODE_ENV === "development" ? { stack: error.stack } : {}),
    };

    res.status(error.statusCode).json(response);
};

module.exports = errorMiddleware;
