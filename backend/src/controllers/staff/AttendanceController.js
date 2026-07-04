const Attendance = require("../../models/staff/AttendanceModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Mark attendance
const markAttendance = asyncHandler(async (req, res) => {
  const record = await Attendance.create(req.body);
  res.status(201).json(new ApiResponse(201, record, "Attendance marked"));
});

// Get all attendance (with filters)
const getAttendance = asyncHandler(async (req, res) => {
  const { staff, date, status } = req.query;
  const query = {};
  if (staff) query.staff = staff;
  if (status) query.status = status;
  if (date) query.date = new Date(date);

  const records = await Attendance.find(query)
    .populate("staff", "fullName department designation")
    .sort({ date: -1 });

  res.status(200).json(new ApiResponse(200, records, "Attendance fetched"));
});

// Update attendance
const updateAttendance = asyncHandler(async (req, res) => {
  const record = await Attendance.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!record) throw new ApiError(404, "Record not found");
  res.status(200).json(new ApiResponse(200, record, "Attendance updated"));
});

// Delete attendance
const deleteAttendance = asyncHandler(async (req, res) => {
  const record = await Attendance.findByIdAndDelete(req.params.id);
  if (!record) throw new ApiError(404, "Record not found");
  res.status(200).json(new ApiResponse(200, {}, "Attendance deleted"));
});

module.exports = {
  markAttendance,
  getAttendance,
  updateAttendance,
  deleteAttendance,
};
