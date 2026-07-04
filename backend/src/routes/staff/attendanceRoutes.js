const express = require("express");
const router = express.Router();
const { markAttendance, getAttendance, updateAttendance, deleteAttendance } = require("../../controllers/staff/AttendanceController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

const adminRoles = ["super_admin", "hotel_admin", "restaurant_admin"];

router.post("/", verifyJWT, authorizeRoles(...adminRoles), markAttendance);
router.get("/", verifyJWT, authorizeRoles(...adminRoles), getAttendance);
router.put("/:id", verifyJWT, authorizeRoles(...adminRoles), updateAttendance);
router.delete("/:id", verifyJWT, authorizeRoles(...adminRoles), deleteAttendance);

module.exports = router;
