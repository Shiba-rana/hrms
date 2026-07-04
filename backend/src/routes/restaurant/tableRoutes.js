const express = require("express");
const router = express.Router();
const { createTable, getTables, getTableById, updateTable, deleteTable } = require("../../controllers/restaurant/TableController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

router.get("/", getTables);
router.get("/:id", getTableById);
router.post("/", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), createTable);
router.put("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), updateTable);
router.delete("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), deleteTable);

module.exports = router;
