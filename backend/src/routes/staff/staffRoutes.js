const express = require("express");
const router = express.Router();
const { createStaff, getStaff, getStaffById, updateStaff, deleteStaff } = require("../../controllers/staff/StaffController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");
const upload = require("../../middleware/uploadMiddleware");

const adminRoles = ["super_admin", "hotel_admin", "restaurant_admin"];

router.get("/", verifyJWT, authorizeRoles(...adminRoles), getStaff);
router.get("/:id", verifyJWT, authorizeRoles(...adminRoles), getStaffById);
router.post("/", verifyJWT, authorizeRoles(...adminRoles), upload.fields([{ name: "profileImage", maxCount: 1 }, { name: "idProof", maxCount: 1 }]), createStaff);
router.put("/:id", verifyJWT, authorizeRoles(...adminRoles), upload.fields([{ name: "profileImage", maxCount: 1 }, { name: "idProof", maxCount: 1 }]), updateStaff);
router.delete("/:id", verifyJWT, authorizeRoles(...adminRoles), deleteStaff);

module.exports = router;
