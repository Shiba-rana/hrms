const RoomService = require("../../models/hotel/RoomServiceRequestModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create room service request
const createRequest = asyncHandler(async (req, res) => {
  const request = await RoomService.create(req.body);
  res
    .status(201)
    .json(new ApiResponse(201, request, "Room service request created"));
});

// Get All requests
const getRequests = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const query = {};
  if (status) query.status = status;

  const requests = await RoomService.find(query)
    .populate("room", "roomNumber")
    .populate("assignedStaff", "fullName")
    .sort({ createdAt: -1 });

  res.status(200).json(new ApiResponse(200, requests, "Requests fetched"));
});

// Update request status
const updateRequest = asyncHandler(async (req, res) => {
  const request = await RoomService.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!request) throw new ApiError(404, "Request not found");
  res.status(200).json(new ApiResponse(200, request, "Request updated"));
});

// Delete request
const deleteRequest = asyncHandler(async (req, res) => {
  const request = await RoomService.findByIdAndDelete(req.params.id);
  if (!request) throw new ApiError(404, "Request not found");
  res.status(200).json(new ApiResponse(200, {}, "Request deleted"));
});

module.exports = { 
    createRequest, 
    getRequests, 
    updateRequest, 
    deleteRequest 
};
