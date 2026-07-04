const express = require("express");
const router = express.Router();
const { applyLeave, getLeaves, updateLeaveStatus, deleteLeave } = require("../../controllers/staff/LeaveController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

const adminRoles = ["super_admin", "hotel_admin", "restaurant_admin"];

router.post("/", verifyJWT, authorizeRoles(...adminRoles), applyLeave);
router.get("/", verifyJWT, authorizeRoles(...adminRoles), getLeaves);
router.put("/:id/status", verifyJWT, authorizeRoles(...adminRoles), updateLeaveStatus);
router.delete("/:id", verifyJWT, authorizeRoles(...adminRoles), deleteLeave);

module.exports = router;
