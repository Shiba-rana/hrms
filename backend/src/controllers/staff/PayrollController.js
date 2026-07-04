const Payroll = require("../../models/staff/PayrollModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Create payroll
const createPayroll = asyncHandler(async (req, res) => {
  const payroll = await Payroll.create(req.body);
  res.status(201).json(new ApiResponse(201, payroll, "Payroll created"));
});

// Get all payroll records
const getPayrolls = asyncHandler(async (req, res) => {
  const { staff, status, paymentMonth } = req.query;
  const query = {};
  if (staff) query.staff = staff;
  if (status) query.status = status;
  if (paymentMonth) query.paymentMonth = paymentMonth;

  const records = await Payroll.find(query)
    .populate("staff", "fullName department salary")
    .sort({ createdAt: -1 });

  res.status(200).json(new ApiResponse(200, records, "Payrolls fetched"));
});

// Update payroll
const updatePayroll = asyncHandler(async (req, res) => {
  const payroll = await Payroll.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!payroll) throw new ApiError(404, "Payroll not found");
  res.status(200).json(new ApiResponse(200, payroll, "Payroll updated"));
});

// Delete payroll
const deletePayroll = asyncHandler(async (req, res) => {
  const payroll = await Payroll.findByIdAndDelete(req.params.id);
  if (!payroll) throw new ApiError(404, "Payroll not found");
  res.status(200).json(new ApiResponse(200, {}, "Payroll deleted"));
});

module.exports = {
  createPayroll,
  getPayrolls,
  updatePayroll,
  deletePayroll,
};
