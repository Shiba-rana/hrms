const { validationResult } = require("express-validator");
const { ApiError } = require("../utils/responseHandler");

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
        return next();
    }
    
    const extractedErrors = [];
    errors.array().map(err => extractedErrors.push(err.msg));

    throw new ApiError(422, extractedErrors.join(", "));
};

module.exports = validate;
