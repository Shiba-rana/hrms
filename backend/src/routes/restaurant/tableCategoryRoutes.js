const express = require("express");
const router = express.Router();
const { createCategory, getCategories, updateCategory, deleteCategory } = require("../../controllers/restaurant/TableCategoryController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

router.get("/", getCategories);
router.post("/", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), createCategory);
router.put("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), updateCategory);
router.delete("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), deleteCategory);

module.exports = router;
