const Leave = require("../../models/staff/LeaveModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Apply leave
const applyLeave = asyncHandler(async (req, res) => {
  const leave = await Leave.create(req.body);
  res.status(201).json(new ApiResponse(201, leave, "Leave applied"));
});

// Get All leaves
const getLeaves = asyncHandler(async (req, res) => {
  const { staff, status } = req.query;
  const query = {};
  if (staff) query.staff = staff;
  if (status) query.status = status;

  const leaves = await Leave.find(query)
    .populate("staff", "fullName department")
    .populate("approvedBy", "fullName")
    .sort({ createdAt: -1 });

  res.status(200).json(new ApiResponse(200, leaves, "Leaves fetched"));
});

// Update leave status (approve/reject)
const updateLeaveStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const leave = await Leave.findByIdAndUpdate(
    req.params.id,
    { status, approvedBy: req.user._id },
    { new: true, runValidators: true },
  );
  if (!leave) throw new ApiError(404, "Leave not found");
  res.status(200).json(new ApiResponse(200, leave, `Leave ${status}`));
});

// Delete leave
const deleteLeave = asyncHandler(async (req, res) => {
  const leave = await Leave.findByIdAndDelete(req.params.id);
  if (!leave) throw new ApiError(404, "Leave not found");
  res.status(200).json(new ApiResponse(200, {}, "Leave deleted"));
});

module.exports = { 
    applyLeave, 
    getLeaves, 
    updateLeaveStatus, 
    deleteLeave };
