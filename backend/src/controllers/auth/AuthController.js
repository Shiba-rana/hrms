const User = require("../../models/auth/UserModel");
const { ApiError, ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");
const jwt = require("jsonwebtoken");
const ENV = require("../../config/env");

// Helper: Generate tokens
const generateTokens = async (userId) => {
  const user = await User.findById(userId);

  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();
  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });
  return { accessToken, refreshToken };
};

// Cookie options
const cookieOptions = {
  httpOnly: true,
  secure: ENV.NODE_ENV === "production",
  sameSite: "strict",
};

// register user
const registerUser = asyncHandler(async (req, res) => {
  const { fullName, email, password, phoneNumber } = req.body;

  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, "User with this email already exists");

  const user = await User.create({
    fullName,
    email,
    password,
    phoneNumber,
    role: "customer",
  });
  const created = await User.findById(user._id).select(
    "-password -refreshToken",
  );

  res
    .status(201)
    .json(new ApiResponse(201, created, "Registered successfully"));
});

// login user
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    throw new ApiError(400, "Email and password are required");

  const user = await User.findOne({ email });
  if (!user) throw new ApiError(404, "User not found");
  if (!user.isActive)
    throw new ApiError(403, "Account is deactivated. Contact support.");

  const valid = await user.isPasswordCorrect(password);
  if (!valid) throw new ApiError(401, "Invalid credentials");

  const { accessToken, refreshToken } = await generateTokens(user._id);
  const loggedIn = await User.findById(user._id).select(
    "-password -refreshToken",
  );

  res
    .status(200)
    .cookie("accessToken", accessToken, cookieOptions)
    .cookie("refreshToken", refreshToken, cookieOptions)
    .json(
      new ApiResponse(
        200,
        { user: loggedIn, accessToken, refreshToken },
        "Login successful",
      ),
    );
});

// logout user
const logoutUser = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { $unset: { refreshToken: 1 } });

  res
    .status(200)
    .clearCookie("accessToken", cookieOptions)
    .clearCookie("refreshToken", cookieOptions)
    .json(new ApiResponse(200, {}, "Logged out"));
});

// refresh access token
const refreshAccessToken = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken || req.body.refreshToken;
  if (!token) throw new ApiError(401, "Unauthorized");

  try {
    const decoded = jwt.verify(token, ENV.REFRESH_TOKEN_SECRET);
    const user = await User.findById(decoded._id);
    if (!user || token !== user.refreshToken)
      throw new ApiError(401, "Invalid refresh token");

    const { accessToken, refreshToken } = await generateTokens(user._id);

    res
      .status(200)
      .cookie("accessToken", accessToken, cookieOptions)
      .cookie("refreshToken", refreshToken, cookieOptions)
      .json(
        new ApiResponse(200, { accessToken, refreshToken }, "Token refreshed"),
      );
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid refresh token");
  }
});

// add-admin (Super Admin creates admin accounts)
const addUser = asyncHandler(async (req, res) => {
  const { fullName, email, password, role, phoneNumber } = req.body;

  if (!fullName || !email || !password || !role) {
    throw new ApiError(400, "All fields are required");
  }

  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, "User with this email already exists");

  const user = await User.create({
    fullName,
    email,
    password,
    role,
    phoneNumber,
  });
  const created = await User.findById(user._id).select(
    "-password -refreshToken",
  );

  res
    .status(201)
    .json(new ApiResponse(201, created, `${role} created successfully`));
});

// get profile
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select(
    "-password -refreshToken",
  );
  if (!user) throw new ApiError(404, "User not found");
  res.status(200).json(new ApiResponse(200, user, "Profile fetched"));
});

// update profile
const updateProfile = asyncHandler(async (req, res) => {
  const { fullName, phoneNumber, address } = req.body;
  const updateData = {};
  if (fullName) updateData.fullName = fullName;
  if (phoneNumber) updateData.phoneNumber = phoneNumber;
  if (address) updateData.address = address;
  if (req.file) updateData.profileImage = req.file.path;

  const user = await User.findByIdAndUpdate(req.user._id, updateData, {
    new: true,
    runValidators: true,
  }).select("-password -refreshToken");

  res.status(200).json(new ApiResponse(200, user, "Profile updated"));
});

// change-password
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    throw new ApiError(400, "Current password and new password are required");
  }
  if (newPassword.length < 6) {
    throw new ApiError(400, "New password must be at least 6 characters");
  }

  const user = await User.findById(req.user._id);
  const isValid = await user.isPasswordCorrect(currentPassword);
  if (!isValid) throw new ApiError(401, "Current password is incorrect");

  user.password = newPassword;
  await user.save();

  res
    .status(200)
    .json(new ApiResponse(200, {}, "Password changed successfully"));
});

// get customers (with pagination)
const getCustomers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const query = { role: "customer" };

  if (search) {
    query.$or = [
      { fullName: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phoneNumber: { $regex: search, $options: "i" } },
    ];
  }

  const skip = (page - 1) * limit;
  const customers = await User.find(query)
    .select("-password -refreshToken")
    .sort({ createdAt: -1 })
    .skip(parseInt(skip))
    .limit(parseInt(limit));

  const total = await User.countDocuments(query);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        customers,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / limit),
        },
      },
      "Customers fetched",
    ),
  );
});

// update customer status
const updateCustomerStatus = asyncHandler(async (req, res) => {
  const { isActive } = req.body;
  if (typeof isActive !== "boolean")
    throw new ApiError(400, "isActive must be a boolean");

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isActive },
    { new: true },
  ).select("-password -refreshToken");
  if (!user) throw new ApiError(404, "Customer not found");
  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        user,
        `Customer ${isActive ? "activated" : "blocked"}`,
      ),
    );
});

// GET admins
const getAdmins = asyncHandler(async (req, res) => {
  const admins = await User.find({
    role: { $in: ["hotel_admin", "restaurant_admin", "super_admin"] },
  })
    .select("-password -refreshToken")
    .sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, admins, "Admins fetched"));
});

// DELETE admin
const deleteAdmin = asyncHandler(async (req, res) => {
  const admin = await User.findById(req.params.id);
  if (!admin) throw new ApiError(404, "Admin not found");
  if (admin.role === "super_admin") throw new ApiError(403, "Super Admin cannot be deleted");

  await User.findByIdAndDelete(req.params.id);
  res.status(200).json(new ApiResponse(200, {}, "Admin deleted successfully"));
});

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  addUser,
  getProfile,
  updateProfile,
  changePassword,
  getCustomers,
  updateCustomerStatus,
  getAdmins,
  deleteAdmin,
};
