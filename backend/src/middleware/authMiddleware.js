const jwt = require("jsonwebtoken");
const User = require("../models/auth/UserModel");
const { ApiError } = require("../utils/responseHandler");
const asyncHandler = require("./asyncHandlerMiddleware");
const ENV = require("../config/env");

// Verify JWT token
const verifyJWT = asyncHandler(async (req, _, next) => {
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");

    if (!token) throw new ApiError(401, "Unauthorized request");

    try {
        const decoded = jwt.verify(token, ENV.ACCESS_TOKEN_SECRET);
        const user = await User.findById(decoded._id).select("-password -refreshToken");
        if (!user) throw new ApiError(401, "Invalid Access Token");

        req.user = user;
        next();
    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid access token");
    }
});

// Role-based authorization
const authorizeRoles = (...roles) => {
    return (req, _, next) => {
        if (!roles.includes(req.user.role)) {
            throw new ApiError(403, `Role: ${req.user.role} is not allowed to access this resource`);
        }
        next();
    };
};

module.exports = { verifyJWT, authorizeRoles };
