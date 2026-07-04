const Banner = require("../../models/cms/BannerModel");
const Gallery = require("../../models/cms/GalleryModel");
const ContactMessage = require("../../models/cms/ContactMessageModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create BANNER
const createBanner = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.image = req.file.path;
  const banner = await Banner.create(data);
  res.status(201).json(new ApiResponse(201, banner, "Banner created"));
});

// Get BANNERS
const getBanners = asyncHandler(async (req, res) => {
  const { page, status } = req.query;
  const query = {};
  if (page) query.page = page;
  if (status) query.status = status;
  const banners = await Banner.find(query).sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, banners, "Banners fetched"));
});

// Update BANNER
const updateBanner = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.image = req.file.path;
  const banner = await Banner.findByIdAndUpdate(req.params.id, data, {
    new: true,
  });
  if (!banner) throw new ApiError(404, "Banner not found");
  res.status(200).json(new ApiResponse(200, banner, "Banner updated"));
});

// Delete BANNER
const deleteBanner = asyncHandler(async (req, res) => {
  const banner = await Banner.findOneAndDelete({ _id: req.params.id });
  if (!banner) throw new ApiError(404, "Banner not found");
  res.status(200).json(new ApiResponse(200, {}, "Banner deleted"));
});

//  Add Gallery item
const addGalleryItem = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.image = req.file.path;
  const item = await Gallery.create(data);
  res.status(201).json(new ApiResponse(201, item, "Gallery item added"));
});

// Get Gallery items
const getGallery = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const query = { status: { $regex: /^active$/i } };
  if (category) query.category = { $regex: new RegExp(`^${category}$`, "i") };
  const items = await Gallery.find(query).sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, items, "Gallery fetched"));
});

// Delete Gallery item
const deleteGalleryItem = asyncHandler(async (req, res) => {
  const item = await Gallery.findOneAndDelete({ _id: req.params.id });
  if (!item) throw new ApiError(404, "Gallery item not found");
  res.status(200).json(new ApiResponse(200, {}, "Gallery item deleted"));
});

// SUBMIT CONTACT MESSAGE
const submitContact = asyncHandler(async (req, res) => {
  const message = await ContactMessage.create(req.body);
  res
    .status(201)
    .json(new ApiResponse(201, message, "Message sent successfully"));
});

// Get contact messages
const getContactMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, messages, "Messages fetched"));
});

// Mark contact message as read
const markMessageRead = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { isRead: true },
    { new: true },
  );
  if (!message) throw new ApiError(404, "Message not found");
  res.status(200).json(new ApiResponse(200, message, "Marked as read"));
});

// Delete contact message
const deleteMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!message) throw new ApiError(404, "Message not found");
  res.status(200).json(new ApiResponse(200, 
    {}, "Message deleted"));
});

module.exports = {
  createBanner,
  getBanners,
  updateBanner,
  deleteBanner,
  addGalleryItem,
  getGallery,
  deleteGalleryItem,
  submitContact,
  getContactMessages,
  markMessageRead,
  deleteMessage,
};
