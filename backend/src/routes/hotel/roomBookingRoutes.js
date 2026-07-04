const express = require("express");
const router = express.Router();
const { createBooking, getBookings, getBookingById, updateBookingStatus, updatePaymentStatus } = require("../../controllers/hotel/RoomBookingController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.post("/", verifyJWT, upload.single("idProofUpload"), createBooking);
router.get("/", verifyJWT, getBookings);
router.get("/:id", verifyJWT, getBookingById);
router.put("/:id/status", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), updateBookingStatus);
router.put("/:id/payment", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), updatePaymentStatus);

module.exports = router;
