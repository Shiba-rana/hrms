const express = require("express");
const router = express.Router();
const { createOrder, getOrders, getOrderById, updateOrderStatus, deleteOrder } = require("../../controllers/restaurant/KitchenOrderController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

router.post("/", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), createOrder);
router.get("/", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), getOrders);
router.get("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), getOrderById);
router.put("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), updateOrderStatus);
router.delete("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), deleteOrder);

module.exports = router;
