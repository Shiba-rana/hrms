const express = require("express");
const router = express.Router();
const { createCheckIn, getRecords, getRecordById, checkOut } = require("../../controllers/hotel/CheckInCheckOutController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.post("/", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), upload.single("idProof"), createCheckIn);
router.get("/", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), getRecords);
router.get("/:id", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), getRecordById);
router.put("/:id/checkout", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), checkOut);

module.exports = router;
