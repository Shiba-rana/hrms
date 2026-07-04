const express = require("express");
const router = express.Router();
const { createInvoice, getInvoices, getInvoiceById } = require("../../controllers/hotel/HotelInvoiceController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");

router.post("/", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), createInvoice);
router.get("/", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), getInvoices);
router.get("/:id", verifyJWT, authorizeRoles("super_admin", "hotel_admin"), getInvoiceById);

module.exports = router;
