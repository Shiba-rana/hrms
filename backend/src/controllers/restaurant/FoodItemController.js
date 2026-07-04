const FoodItem = require("../../models/restaurant/FoodItemModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create
const createFoodItem = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.image = req.file.path;
  const item = await FoodItem.create(data);
  res.status(201).json(new ApiResponse(201, item, "Food item created"));
});

// Get All (with filters)
const getFoodItems = asyncHandler(async (req, res) => {
  const { category, subCategory, foodType, page = 1, limit = 20 } = req.query;
  const query = {};
  if (category) query.category = category;
  if (subCategory) query.subCategory = subCategory;
  if (foodType) query.foodType = foodType;

  const skip = (page - 1) * limit;
  const items = await FoodItem.find(query)
    .populate("category", "name")
    .sort({ name: 1 })
    .skip(parseInt(skip))
    .limit(parseInt(limit));

  const total = await FoodItem.countDocuments(query);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        items,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / limit),
        },
      },
      "Food items fetched",
    ),
  );
});

// Get  Single item
const getFoodItemById = asyncHandler(async (req, res) => {
  const item = await FoodItem.findById(req.params.id).populate(
    "category",
    "name",
  );
  if (!item) throw new ApiError(404, "Food item not found");
  res.status(200).json(new ApiResponse(200, item, "Food item fetched"));
});

// Update
const updateFoodItem = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.image = req.file.path;
  const item = await FoodItem.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true,
  });
  if (!item) throw new ApiError(404, "Food item not found");
  res.status(200).json(new ApiResponse(200, item, "Food item updated"));
});

// DELETE
const deleteFoodItem = asyncHandler(async (req, res) => {
  const item = await FoodItem.findOneAndDelete({ _id: req.params.id });
  if (!item) throw new ApiError(404, "Food item not found");
  res.status(200).json(new ApiResponse(200, {}, "Food item deleted"));
});

module.exports = {
  createFoodItem,
  getFoodItems,
  getFoodItemById,
  updateFoodItem,
  deleteFoodItem,
};
