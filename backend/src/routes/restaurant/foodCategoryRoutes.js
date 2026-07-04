const express = require("express");
const router = express.Router();
const { createCategory, getCategories, updateCategory, deleteCategory } = require("../../controllers/restaurant/FoodCategoryController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.get("/", getCategories);
router.post("/", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), upload.single("image"), createCategory);
router.put("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), upload.single("image"), updateCategory);
router.delete("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), deleteCategory);

module.exports = router;
