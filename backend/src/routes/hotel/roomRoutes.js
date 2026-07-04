const express = require("express");
const router = express.Router();
const { createRoom, getRooms, getRoomById, updateRoom, deleteRoom, updateRoomStatus } = require("../../controllers/hotel/RoomController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.get("/", getRooms);
router.get("/:id", getRoomById);
router.post("/", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), upload.array("images", 5), createRoom);
router.put("/:id", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), upload.array("images", 5), updateRoom);
router.patch("/:id/status", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), updateRoomStatus);
router.delete("/:id", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), deleteRoom);

module.exports = router;
