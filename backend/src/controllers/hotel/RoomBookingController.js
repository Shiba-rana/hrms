const RoomBooking = require("../../models/hotel/RoomBookingModel");
const Room = require("../../models/hotel/RoomModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create room booking (Customer)
const createBooking = asyncHandler(async (req, res) => {
  const {
    customerName,
    mobileNumber,
    email,
    room,
    checkInDate,
    checkOutDate,
    numberOfGuests,
    numberOfAdults,
    numberOfChildren,
    totalAmount,
    idProofType,
    idProofNumber,
    specialRequest,
  } = req.body;

  const roomDoc = await Room.findById(room);
  if (!roomDoc) throw new ApiError(404, "Room not found");
  if (roomDoc.status !== "Available")
    throw new ApiError(400, "Room is not available");

  // Validate dates
  if (new Date(checkInDate) >= new Date(checkOutDate)) {
    throw new ApiError(400, "Check-out date must be after check-in date");
  }

  const bookingData = {
    customer: req.user._id,
    customerName,
    mobileNumber,
    email,
    room,
    checkInDate,
    checkOutDate,
    numberOfGuests,
    numberOfAdults,
    numberOfChildren,
    totalAmount,
    idProofType,
    idProofNumber,
    specialRequest,
  };

  if (req.file) bookingData.idProofUpload = req.file.path;

  const booking = await RoomBooking.create(bookingData);
  res.status(201).json(new ApiResponse(201, booking, "Room booking submitted"));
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
  const bookings = await RoomBooking.find(query)
    .populate("room", "roomNumber roomType price")
    .sort({ createdAt: -1 })
    .skip(parseInt(skip))
    .limit(parseInt(limit));

  const total = await RoomBooking.countDocuments(query);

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
      "Bookings fetched",
    ),
  );
});

// Get Single booking
const getBookingById = asyncHandler(async (req, res) => {
  const booking = await RoomBooking.findById(req.params.id)
    .populate("room", "roomNumber roomType price images")
    .populate("customer", "fullName email phoneNumber");
  if (!booking) throw new ApiError(404, "Booking not found");
  res.status(200).json(new ApiResponse(200, booking, "Booking fetched"));
});

// Update booking status (Admin)
const updateBookingStatus = asyncHandler(async (req, res) => {
  let bookingStatus = req.body.bookingStatus || req.body.status;
  
  if (bookingStatus && typeof bookingStatus === 'string') {
    // Normalize status (e.g. pending -> Pending, confirm/confirmed -> Confirm, cancelled/canceled -> Cancelled)
    const normalized = bookingStatus.trim().toLowerCase();
    if (normalized === 'pending') bookingStatus = 'Pending';
    else if (normalized === 'confirm' || normalized === 'confirmed') bookingStatus = 'Confirm';
    else if (normalized === 'cancelled' || normalized === 'canceled' || normalized === 'cancel') bookingStatus = 'Cancelled';
  }

  if (!["Pending", "Confirm", "Cancelled"].includes(bookingStatus)) {
    throw new ApiError(
      400,
      "Invalid booking status. Must be: Pending, Confirm, or Cancelled",
    );
  }

  const booking = await RoomBooking.findById(req.params.id);
  if (!booking) throw new ApiError(404, "Booking not found");

  booking.bookingStatus = bookingStatus;
  await booking.save();

  // Update room availability
  if (bookingStatus === "Confirm") {
    await Room.findByIdAndUpdate(booking.room, { status: "Unavailable" });
  } else if (bookingStatus === "Cancelled") {
    await Room.findByIdAndUpdate(booking.room, { status: "Available" });
  }

  res
    .status(200)
    .json(new ApiResponse(200, booking, `Booking ${bookingStatus}`));
});

// Update payment status
const updatePaymentStatus = asyncHandler(async (req, res) => {
  let paymentStatus = req.body.paymentStatus || req.body.status;

  if (paymentStatus && typeof paymentStatus === 'string') {
    const normalized = paymentStatus.trim().toLowerCase();
    if (normalized === 'pending') paymentStatus = 'Pending';
    else if (normalized === 'paid') paymentStatus = 'Paid';
  }

  if (!["Pending", "Paid"].includes(paymentStatus)) {
    throw new ApiError(400, "Invalid payment status. Must be: Pending or Paid");
  }

  const booking = await RoomBooking.findByIdAndUpdate(
    req.params.id,
    { paymentStatus },
    { new: true },
  );
  if (!booking) throw new ApiError(404, "Booking not found");
  res.status(200).json(new ApiResponse(200, booking, "Payment status updated"));
});

module.exports = {
  createBooking,
  getBookings,
  getBookingById,
  updateBookingStatus,
  updatePaymentStatus,
};
