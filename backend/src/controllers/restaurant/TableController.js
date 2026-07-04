const Table = require("../../models/restaurant/TableModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create table
const createTable = asyncHandler(async (req, res) => {
  const exists = await Table.findOne({ tableNumber: req.body.tableNumber });
  if (exists) throw new ApiError(400, "Table number already exists");
  const table = await Table.create(req.body);
  res.status(201).json(new ApiResponse(201, table, "Table created"));
});

// Get All tables (with filters)
const getTables = asyncHandler(async (req, res) => {
  const { status, category } = req.query;
  const query = {};
  if (status) query.status = status;
  if (category) query.category = category;

  const tables = await Table.find(query)
    .populate("category", "name")
    .sort({ tableNumber: 1 });
  res.status(200).json(new ApiResponse(200, tables, "Tables fetched"));
});

// Get table by ID
const getTableById = asyncHandler(async (req, res) => {
  const table = await Table.findById(req.params.id).populate(
    "category",
    "name",
  );
  if (!table) throw new ApiError(404, "Table not found");
  res.status(200).json(new ApiResponse(200, table, "Table fetched"));
});

// Update table
const updateTable = asyncHandler(async (req, res) => {
  const table = await Table.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!table) throw new ApiError(404, "Table not found");
  res.status(200).json(new ApiResponse(200, table, "Table updated"));
});

// Delete table
const deleteTable = asyncHandler(async (req, res) => {
  const table = await Table.findByIdAndDelete(req.params.id);
  if (!table) throw new ApiError(404, "Table not found");
  res.status(200).json(new ApiResponse(200, {}, "Table deleted"));
});

module.exports = {
  createTable,
  getTables,
  getTableById,
  updateTable,
  deleteTable,
};
