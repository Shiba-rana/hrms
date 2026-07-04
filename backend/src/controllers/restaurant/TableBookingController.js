const TableBooking = require("../../models/restaurant/TableBookingModel");
const Table = require("../../models/restaurant/TableModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create table booking (Customer)
const createBooking = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.user) data.customer = req.user._id;

  // Validate booking date is in the future
  if (new Date(data.bookingDate) < new Date().setHours(0, 0, 0, 0)) {
    throw new ApiError(400, "Booking date cannot be in the past");
  }

  const booking = await TableBooking.create(data);
  res
    .status(201)
    .json(new ApiResponse(201, booking, "Table booking submitted"));
});

// Get All bookings (with pagination)
const getBookings = asyncHandler(async (req, res) => {
  const { status, paymentStatus, page = 1, limit = 20 } = req.query;
  const query = {};
  if (status) query.bookingStatus = status;
  if (paymentStatus) query.paymentStatus = paymentStatus;

  if (req.user.role === "customer") {
    query.customer = req.user._id;
  }

  const skip = (page - 1) * limit;
  const bookings = await TableBooking.find(query)
    .populate("table", "tableNumber seatingCapacity")
    .sort({ createdAt: -1 })
    .skip(parseInt(skip))
    .limit(parseInt(limit));

  const total = await TableBooking.countDocuments(query);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        bookings,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / limit),
        },
      },
      "Table bookings fetched",
    ),
  );
});

// Get Single booking
const getBookingById = asyncHandler(async (req, res) => {
  const booking = await TableBooking.findById(req.params.id)
    .populate("table")
    .populate("customer", "fullName email phoneNumber");
  if (!booking) throw new ApiError(404, "Booking not found");
  res.status(200).json(new ApiResponse(200, booking, "Booking fetched"));
});

// Update booking status (Admin)
const updateBookingStatus = asyncHandler(async (req, res) => {
  let bookingStatus = req.body.bookingStatus || req.body.status;

  if (bookingStatus && typeof bookingStatus === 'string') {
    const normalized = bookingStatus.trim().toLowerCase();
    if (normalized === 'pending') bookingStatus = 'pending';
    else if (normalized === 'confirm' || normalized === 'confirmed') bookingStatus = 'confirm';
    else if (normalized === 'cancel' || normalized === 'cancelled' || normalized === 'canceled') bookingStatus = 'cancel';
  }

  if (!["pending", "confirm", "cancel"].includes(bookingStatus)) {
    throw new ApiError(
      400,
      "Invalid booking status. Must be: pending, confirm, or cancel",
    );
  }

  const booking = await TableBooking.findById(req.params.id);
  if (!booking) throw new ApiError(404, "Booking not found");

  booking.bookingStatus = bookingStatus;
  await booking.save();

  // Update table status
  if (bookingStatus === "confirm" && booking.table) {
    await Table.findByIdAndUpdate(booking.table, { status: "Booked" });
  } else if (bookingStatus === "cancel" && booking.table) {
    await Table.findByIdAndUpdate(booking.table, { status: "Available" });
  }

  res
    .status(200)
    .json(new ApiResponse(200, booking, `Booking ${bookingStatus}`));
});

// Assign table to booking
const assignTable = asyncHandler(async (req, res) => {
  const { table } = req.body;
  if (!table) throw new ApiError(400, "Table ID is required");

  const tableDoc = await Table.findById(table);
  if (!tableDoc) throw new ApiError(404, "Table not found");

  const booking = await TableBooking.findByIdAndUpdate(
    req.params.id,
    { table },
    { new: true },
  ).populate("table", "tableNumber seatingCapacity");
  if (!booking) throw new ApiError(404, "Booking not found");
  res.status(200).json(new ApiResponse(200, booking, "Table assigned"));
});

module.exports = {
  createBooking,
  getBookings,
  getBookingById,
  updateBookingStatus,
  assignTable,
};
