const FoodCategory = require("../../models/restaurant/FoodCategoryModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create
const createCategory = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.image = req.file.path;
  const category = await FoodCategory.create(data);
  res.status(201).json(new ApiResponse(201, category, "Food category created"));
});

// Get All
const getCategories = asyncHandler(async (req, res) => {
  const categories = await FoodCategory.find().sort({ name: 1 });
  res.status(200).json(new ApiResponse(200, categories, "Categories fetched"));
});

// Update
const updateCategory = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.image = req.file.path;
  const category = await FoodCategory.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true,
  });
  if (!category) throw new ApiError(404, "Category not found");
  res.status(200).json(new ApiResponse(200, category, "Category updated"));
});

// DELETE
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await FoodCategory.findOneAndDelete({ _id: req.params.id });
  if (!category) throw new ApiError(404, "Category not found");
  res.status(200).json(new ApiResponse(200, {}, "Category deleted"));
});

module.exports = {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
};
