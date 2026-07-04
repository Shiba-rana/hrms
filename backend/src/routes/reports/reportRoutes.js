const express = require("express");
const router = express.Router();
const { getDashboardStats, getMonthlyRevenue, getBookingStats, getActivityLogs } = require("../../controllers/reports/ReportController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

const adminRoles = ["super_admin", "hotel_admin", "restaurant_admin"];

router.get("/dashboard", verifyJWT, authorizeRoles(...adminRoles), getDashboardStats);
router.get("/monthly-revenue", verifyJWT, authorizeRoles(...adminRoles), getMonthlyRevenue);
router.get("/booking-stats", verifyJWT, authorizeRoles(...adminRoles), getBookingStats);
router.get("/activity-logs", verifyJWT, authorizeRoles("super_admin"), getActivityLogs);

module.exports = router;
