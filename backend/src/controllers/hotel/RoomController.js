const Room = require("../../models/hotel/RoomModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create room
const createRoom = asyncHandler(async (req, res) => {
  const {
    roomNumber,
    category,
    roomType,
    floorNumber,
    acType,
    price,
    amenities,
    description,
    status,
  } = req.body;

  const exists = await Room.findOne({ roomNumber });
  if (exists) throw new ApiError(400, "Room number already exists");

  let images = [];
  if (req.files && req.files.length > 0) {
    images = req.files.map((f) => f.path);
  }

  let parsedAmenities = [];
  if (amenities) {
    try {
      parsedAmenities = JSON.parse(amenities);
    } catch {
      parsedAmenities = [];
    }
  }

  const room = await Room.create({
    roomNumber,
    category,
    roomType,
    floorNumber,
    acType,
    price,
    amenities: parsedAmenities,
    description,
    status,
    images,
  });

  res.status(201).json(new ApiResponse(201, room, "Room created"));
});

// Get All rooms (with filters & pagination)
const getRooms = asyncHandler(async (req, res) => {
  const {
    status,
    category,
    roomType,
    acType,
    page = 1,
    limit = 10,
  } = req.query;

  const query = {};
  if (status) query.status = status;
  if (category) query.category = category;
  if (roomType) query.roomType = roomType;
  if (acType) query.acType = acType;

  const skip = (page - 1) * limit;
  const rooms = await Room.find(query)
    .populate("category", "name")
    .sort({ roomNumber: 1 })
    .skip(parseInt(skip))
    .limit(parseInt(limit));

  const total = await Room.countDocuments(query);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        rooms,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / limit),
        },
      },
      "Rooms fetched",
    ),
  );
});

// Get Single room by ID
const getRoomById = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id).populate("category", "name");
  if (!room) throw new ApiError(404, "Room not found");
  res.status(200).json(new ApiResponse(200, room, "Room fetched"));
});

// Update room
const updateRoom = asyncHandler(async (req, res) => {
  const updateData = { ...req.body };

  if (req.files && req.files.length > 0) {
    updateData.images = req.files.map((f) => f.path);
  }
  if (updateData.amenities && typeof updateData.amenities === "string") {
    try {
      updateData.amenities = JSON.parse(updateData.amenities);
    } catch {
      updateData.amenities = [];
    }
  }

  const room = await Room.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  });
  if (!room) throw new ApiError(404, "Room not found");
  res.status(200).json(new ApiResponse(200, room, "Room updated"));
});

// Delete room
const deleteRoom = asyncHandler(async (req, res) => {
  const room = await Room.findOneAndDelete({ _id: req.params.id });
  if (!room) throw new ApiError(404, "Room not found");
  res.status(200).json(new ApiResponse(200, {}, "Room deleted"));
});

// Update room status only
const updateRoomStatus = asyncHandler(async (req, res) => {
  const room = await Room.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true },
  );
  if (!room) throw new ApiError(404, "Room not found");
  res
    .status(200)
    .json(
      new ApiResponse(200, room, `Room status updated to ${req.body.status}`),
    );
});

module.exports = {
  createRoom,
  getRooms,
  getRoomById,
  updateRoom,
  deleteRoom,
  updateRoomStatus,
};
