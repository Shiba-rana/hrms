const express = require("express");
const router = express.Router();
const { createRequest, getRequests, updateRequest, deleteRequest } = require("../../controllers/hotel/RoomServiceController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

router.post("/", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), createRequest);
router.get("/", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), getRequests);
router.put("/:id", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), updateRequest);
router.delete("/:id", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), deleteRequest);

module.exports = router;
