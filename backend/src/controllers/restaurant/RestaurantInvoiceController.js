const RestaurantInvoice = require("../../models/restaurant/RestaurantInvoiceModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create invoice/bill
const createInvoice = asyncHandler(async (req, res) => {
  const invoice = await RestaurantInvoice.create(req.body);
  res.status(201).json(new ApiResponse(201, invoice, "Bill created"));
});

// Get All invoices
const getInvoices = asyncHandler(async (req, res) => {
  const { paymentStatus } = req.query;
  const query = {};
  if (paymentStatus) query.paymentStatus = paymentStatus;

  const invoices = await RestaurantInvoice.find(query)
    .populate("order", "kotNumber orderType")
    .populate("table", "tableNumber")
    .populate("room", "roomNumber")
    .sort({ createdAt: -1 });

  res.status(200).json(new ApiResponse(200, invoices, "Bills fetched"));
});

// Get Single invoice
const getInvoiceById = asyncHandler(async (req, res) => {
  const invoice = await RestaurantInvoice.findById(req.params.id)
    .populate("order")
    .populate("table")
    .populate("room");
  if (!invoice) throw new ApiError(404, "Bill not found");
  res.status(200).json(new ApiResponse(200, invoice, "Bill fetched"));
});

// Update invoice
const updateInvoice = asyncHandler(async (req, res) => {
  const invoice = await RestaurantInvoice.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true },
  );
  if (!invoice) throw new ApiError(404, "Bill not found");
  res.status(200).json(new ApiResponse(200, invoice, "Bill updated"));
});

module.exports = { createInvoice, getInvoices, getInvoiceById, updateInvoice };
