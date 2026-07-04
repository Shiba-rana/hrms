const TableCategory = require("../../models/restaurant/TableCategoryModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create category
const createCategory = asyncHandler(async (req, res) => {
  const category = await TableCategory.create(req.body);
  res
    .status(201)
    .json(new ApiResponse(201, category, "Table category created"));
});

// Get All categories
const getCategories = asyncHandler(async (req, res) => {
  const categories = await TableCategory.find().sort({ name: 1 });
  res.status(200).json(new ApiResponse(200, categories, "Categories fetched"));
});

// Update category
const updateCategory = asyncHandler(async (req, res) => {
  const category = await TableCategory.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true },
  );
  if (!category) throw new ApiError(404, "Category not found");
  res.status(200).json(new ApiResponse(200, category, "Category updated"));
});

// Delete category
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await TableCategory.findByIdAndDelete(req.params.id);
  if (!category) throw new ApiError(404, "Category not found");
  res.status(200).json(new ApiResponse(200, {}, "Category deleted"));
});

module.exports = {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
};
