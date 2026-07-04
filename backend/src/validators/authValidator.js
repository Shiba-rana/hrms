const { body } = require("express-validator");

const registerValidator = [
    body("fullName").trim().notEmpty().withMessage("Full name is required"),
    body("email").isEmail().withMessage("Invalid email format"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
    body("phoneNumber")
        .trim()
        .notEmpty().withMessage("Phone number is required")
        .isLength({ min: 10, max: 10 }).withMessage("Phone number must be exactly 10 digits")
        .isNumeric().withMessage("Phone number must contain only digits"),
    body("role").optional().isIn(["customer", "hotel_admin", "restaurant_admin", "super_admin"]).withMessage("Invalid role"),
];

const loginValidator = [
    body("email").isEmail().withMessage("Invalid email format"),
    body("password").notEmpty().withMessage("Password is required"),
];

module.exports = {
    registerValidator,
    loginValidator,
};
