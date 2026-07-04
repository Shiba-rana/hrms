const express = require("express");
const router = express.Router();
const { createFoodItem, getFoodItems, getFoodItemById, updateFoodItem, deleteFoodItem } = require("../../controllers/restaurant/FoodItemController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.get("/", getFoodItems);
router.get("/:id", getFoodItemById);
router.post("/", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), upload.single("image"), createFoodItem);
router.put("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), upload.single("image"), updateFoodItem);
router.delete("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), deleteFoodItem);

module.exports = router;
