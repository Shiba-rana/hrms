const express = require("express");
const router = express.Router();
const {
    createBanner, getBanners, updateBanner, deleteBanner,
    addGalleryItem, getGallery, deleteGalleryItem,
    submitContact, getContactMessages, markMessageRead, deleteMessage
} = require("../../controllers/cms/CmsController");
const { verifyJWT, authorizeRoles } = require("../../middleware/authMiddleware");
const upload = require("../../middleware/uploadMiddleware");

// Banners
router.get("/banners", getBanners);
router.post("/banners", verifyJWT, authorizeRoles("super_admin"), upload.single("image"), createBanner);
router.put("/banners/:id", verifyJWT, authorizeRoles("super_admin"), upload.single("image"), updateBanner);
router.delete("/banners/:id", verifyJWT, authorizeRoles("super_admin"), deleteBanner);

// Gallery
router.get("/gallery", getGallery);
router.post("/gallery", verifyJWT, authorizeRoles("super_admin", "hotel_admin", "restaurant_admin"), upload.single("image"), addGalleryItem);
router.delete("/gallery/:id", verifyJWT, authorizeRoles("super_admin"), deleteGalleryItem);

// Contact Messages (public submit, admin view)
router.post("/contact", submitContact);
router.get("/contact", verifyJWT, authorizeRoles("super_admin"), getContactMessages);
router.put("/contact/:id/read", verifyJWT, authorizeRoles("super_admin"), markMessageRead);
router.delete("/contact/:id", verifyJWT, authorizeRoles("super_admin"), deleteMessage);

module.exports = router;
