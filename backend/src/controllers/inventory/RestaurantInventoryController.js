const RestaurantInventory = require("../../models/inventory/RestaurantInventoryModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create inventory item
const createItem = asyncHandler(async (req, res) => {
  const item = await RestaurantInventory.create(req.body);
  res.status(201).json(new ApiResponse(201, item, "Item added"));
});

// Get all inventory items
const getItems = asyncHandler(async (req, res) => {
  const { category, status, search, page = 1, limit = 20 } = req.query;
  const query = {};
  if (category) query.category = category;
  if (status) query.status = status;
  if (search) query.itemName = { $regex: search, $options: "i" };

  const skip = (page - 1) * limit;
  const items = await RestaurantInventory.find(query)
    .sort({ itemName: 1 })
    .skip(parseInt(skip))
    .limit(parseInt(limit));

  const total = await RestaurantInventory.countDocuments(query);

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
      "Items fetched",
    ),
  );
});

// Update inventory item
const updateItem = asyncHandler(async (req, res) => {
  const item = await RestaurantInventory.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true },
  );
  if (!item) throw new ApiError(404, "Item not found");
  res.status(200).json(new ApiResponse(200, item, "Item updated"));
});

// Delete inventory item
const deleteItem = asyncHandler(async (req, res) => {
  const item = await RestaurantInventory.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, "Item not found");
  res.status(200).json(new ApiResponse(200, {}, "Item deleted"));
});

module.exports = {
  createItem,
  getItems,
  updateItem,
  deleteItem,
};
