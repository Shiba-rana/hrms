const express = require("express");
const router = express.Router();
const {
    registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    addUser,
    getProfile,
    updateProfile,
    changePassword,
    getCustomers,
    updateCustomerStatus,
    getAdmins,
    deleteAdmin
} = require("../../controllers/auth/AuthController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");
const { registerValidator, loginValidator } = require("../../validators/authValidator");
const validate = require("../../middleware/validateMiddleware");
const upload = require("../../middleware/uploadMiddleware");

// Public
router.post("/register", registerValidator, validate, registerUser);
router.post("/login", loginValidator, validate, loginUser);
router.post("/refresh-token", refreshAccessToken);

// Authenticated
router.post("/logout", verifyJWT, logoutUser);
router.get("/me", verifyJWT, getProfile);
router.put("/me", verifyJWT, upload.single("profileImage"), updateProfile);
router.put("/change-password", verifyJWT, changePassword);

// Super Admin only
router.post("/add-user", verifyJWT, authorizeRoles("super_admin"), registerValidator, validate, addUser);
router.get("/customers", verifyJWT, authorizeRoles("super_admin", "hotel_admin", "restaurant_admin"), getCustomers);
router.put("/customers/:id/status", verifyJWT, authorizeRoles("super_admin"), updateCustomerStatus);
router.get("/admins", verifyJWT, authorizeRoles("super_admin"), getAdmins);

router.delete("/admins/:id", verifyJWT, authorizeRoles("super_admin"), deleteAdmin);

module.exports = router;
