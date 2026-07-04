const express = require("express");
const router = express.Router();
const { createInvoice, getInvoices, getInvoiceById, updateInvoice } = require("../../controllers/restaurant/RestaurantInvoiceController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

router.post("/", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), createInvoice);
router.get("/", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), getInvoices);
router.get("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), getInvoiceById);
router.put("/:id", verifyJWT, authorizeRoles("super_admin", "restaurant_admin"), updateInvoice);

module.exports = router;
