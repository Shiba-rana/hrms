const express = require("express");
const router = express.Router();
const { createItem, getItems, updateItem, deleteItem } = require("../../controllers/inventory/RestaurantInventoryController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

router.post("/", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), createItem);
router.get("/", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), getItems);
router.put("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), updateItem);
router.delete("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), deleteItem);

module.exports = router;
