const KitchenOrder = require("../../models/restaurant/KitchenOrderModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create KOT
const createOrder = asyncHandler(async (req, res) => {
  const order = await KitchenOrder.create(req.body);
  res.status(201).json(new ApiResponse(201, order, "Kitchen order created"));
});

// Get All orders
const getOrders = asyncHandler(async (req, res) => {
  const { status, orderType } = req.query;
  const query = {};
  if (status) query.status = status;
  if (orderType) query.orderType = orderType;

  const orders = await KitchenOrder.find(query)
    .populate("table", "tableNumber")
    .populate("room", "roomNumber")
    .populate("items.foodItem", "name price")
    .populate("assignedChef", "fullName")
    .sort({ createdAt: -1 });

  res.status(200).json(new ApiResponse(200, orders, "Orders fetched"));
});

// Get Single order
const getOrderById = asyncHandler(async (req, res) => {
  const order = await KitchenOrder.findById(req.params.id)
    .populate("table", "tableNumber")
    .populate("room", "roomNumber")
    .populate("items.foodItem", "name price image")
    .populate("assignedChef", "fullName");
  if (!order) throw new ApiError(404, "Order not found");
  res.status(200).json(new ApiResponse(200, order, "Order fetched"));
});

// Update order status
const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await KitchenOrder.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!order) throw new ApiError(404, "Order not found");
  res.status(200).json(new ApiResponse(200, order, "Order updated"));
});

// DELETE
const deleteOrder = asyncHandler(async (req, res) => {
  const order = await KitchenOrder.findByIdAndDelete(req.params.id);
  if (!order) throw new ApiError(404, "Order not found");
  res.status(200).json(new ApiResponse(200, {}, "Order deleted"));
});

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
};
