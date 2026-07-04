const CheckInCheckOut = require("../../models/hotel/CheckInCheckOutModel");
const Room = require("../../models/hotel/RoomModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create check-in
const createCheckIn = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.idProof = req.file.path;

  const record = await CheckInCheckOut.create(data);
  res.status(201).json(new ApiResponse(201, record, "Check-in created"));
});

// GET - All records
const getRecords = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const query = {};
  if (status) query.checkOutStatus = status;

  const records = await CheckInCheckOut.find(query)
    .populate("booking", "bookingId customerName")
    .populate("room", "roomNumber")
    .sort({ createdAt: -1 });

  res.status(200).json(new ApiResponse(200, records, "Records fetched"));
});

// GET - Single record
const getRecordById = asyncHandler(async (req, res) => {
  const record = await CheckInCheckOut.findById(req.params.id)
    .populate("booking")
    .populate("room");
  if (!record) throw new ApiError(404, "Record not found");
  res.status(200).json(new ApiResponse(200, record, "Record fetched"));
});

// Check-out
const checkOut = asyncHandler(async (req, res) => {
  const record = await CheckInCheckOut.findById(req.params.id);
  if (!record) throw new ApiError(404, "Record not found");

  record.checkOutDateTime = new Date();
  record.checkOutStatus = "Checked-Out";
  await record.save();

  // Set room back to available
  await Room.findByIdAndUpdate(record.room, { status: "Available" });

  res
    .status(200)
    .json(new ApiResponse(200, record, "Checked out successfully"));
});

module.exports = { createCheckIn, getRecords, getRecordById, checkOut };
