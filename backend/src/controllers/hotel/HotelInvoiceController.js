const HotelInvoice = require("../../models/hotel/HotelInvoiceModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create invoice
const createInvoice = asyncHandler(async (req, res) => {
  const invoice = await HotelInvoice.create(req.body);
  res.status(201).json(new ApiResponse(201, invoice, "Invoice created"));
});

// Get All invoices
const getInvoices = asyncHandler(async (req, res) => {
  const invoices = await HotelInvoice.find()
    .populate({
      path: "stayRecord",
      populate: [
        { path: "booking", select: "bookingId customerName" },
        { path: "room", select: "roomNumber" },
      ],
    })
    .sort({ createdAt: -1 });

  res.status(200).json(new ApiResponse(200, invoices, "Invoices fetched"));
});

// Get Single invoice
const getInvoiceById = asyncHandler(async (req, res) => {
  const invoice = await HotelInvoice.findById(req.params.id).populate({
    path: "stayRecord",
    populate: [{ path: "booking" }, { path: "room" }],
  });
  if (!invoice) throw new ApiError(404, "Invoice not found");
  res.status(200).json(new ApiResponse(200, invoice, "Invoice fetched"));
});

module.exports = { 
    createInvoice, 
    getInvoices, 
    getInvoiceById 
};
