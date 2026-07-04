const express = require("express");
const router = express.Router();
const { createBooking, getBookings, getBookingById, updateBookingStatus, assignTable } = require("../../controllers/restaurant/TableBookingController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

router.post("/", verifyJWT, createBooking);
router.get("/", verifyJWT, getBookings);
router.get("/:id", verifyJWT, getBookingById);
router.put("/:id/status", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), updateBookingStatus);
router.put("/:id/assign-table", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), assignTable);

module.exports = router;
