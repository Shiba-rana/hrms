const Staff = require("../../models/staff/StaffModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create staff
const createStaff = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.files) {
    if (req.files.profileImage)
      data.profileImage = req.files.profileImage[0].path;
    if (req.files.idProof) data.idProof = req.files.idProof[0].path;
  }
  const staff = await Staff.create(data);
  res.status(201).json(new ApiResponse(201, staff, "Staff created"));
});

// Get all staff (with filters & pagination)
const getStaff = asyncHandler(async (req, res) => {
  const {
    workLocation,
    department,
    status,
    search,
    page = 1,
    limit = 20,
  } = req.query;
  const query = {};
  if (workLocation) query.workLocation = workLocation;
  if (department) query.department = department;
  if (status) query.status = status;
  if (search) {
    query.$or = [
      { fullName: { $regex: search, $options: "i" } },
      { mobileNumber: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  const skip = (page - 1) * limit;
  const staff = await Staff.find(query)
    .sort({ fullName: 1 })
    .skip(parseInt(skip))
    .limit(parseInt(limit));

  const total = await Staff.countDocuments(query);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        staff,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / limit),
        },
      },
      "Staff fetched",
    ),
  );
});

// Get single staff
const getStaffById = asyncHandler(async (req, res) => {
  const staff = await Staff.findById(req.params.id);
  if (!staff) throw new ApiError(404, "Staff not found");
  res.status(200).json(new ApiResponse(200, staff, "Staff fetched"));
});

// Update staff
const updateStaff = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.files) {
    if (req.files.profileImage)
      data.profileImage = req.files.profileImage[0].path;
    if (req.files.idProof) data.idProof = req.files.idProof[0].path;
  }
  const staff = await Staff.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true,
  });
  if (!staff) throw new ApiError(404, "Staff not found");
  res.status(200).json(new ApiResponse(200, staff, "Staff updated"));
});

// Delete staff
const deleteStaff = asyncHandler(async (req, res) => {
  const staff = await Staff.findOneAndDelete({ _id: req.params.id });
  if (!staff) throw new ApiError(404, "Staff not found");
  res.status(200).json(new ApiResponse(200, {}, "Staff deleted"));
});

module.exports = {
  createStaff,
  getStaff,
  getStaffById,
  updateStaff,
  deleteStaff,
};
