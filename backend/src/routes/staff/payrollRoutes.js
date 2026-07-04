const express = require("express");
const router = express.Router();
const { createPayroll, getPayrolls, updatePayroll, deletePayroll } = require("../../controllers/staff/PayrollController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

const adminRoles = ["super_admin", "hotel_admin", "restaurant_admin"];

router.post("/", verifyJWT, authorizeRoles(...adminRoles), createPayroll);
router.get("/", verifyJWT, authorizeRoles(...adminRoles), getPayrolls);
router.put("/:id", verifyJWT, authorizeRoles(...adminRoles), updatePayroll);
router.delete("/:id", verifyJWT, authorizeRoles(...adminRoles), deletePayroll);

module.exports = router;
