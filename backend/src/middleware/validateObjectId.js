const mongoose = require("mongoose");
const { ApiError } = require("../utils/responseHandler");

const validateObjectId = (req, res, next) => {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, `Invalid ID: ${id}`);
    }
    next();
};

module.exports = validateObjectId;
