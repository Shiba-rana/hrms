const RoomBooking = require("../../models/hotel/RoomBookingModel");
const TableBooking = require("../../models/restaurant/TableBookingModel");
const KitchenOrder = require("../../models/restaurant/KitchenOrderModel");
const HotelInvoice = require("../../models/hotel/HotelInvoiceModel");
const RestaurantInvoice = require("../../models/restaurant/RestaurantInvoiceModel");
const Room = require("../../models/hotel/RoomModel");
const Table = require("../../models/restaurant/TableModel");
const Staff = require("../../models/staff/StaffModel");
const User = require("../../models/auth/UserModel");
const HotelInventory = require("../../models/inventory/HotelInventoryModel");
const RestaurantInventory = require("../../models/inventory/RestaurantInventoryModel");
const ActivityLog = require("../../models/reports/ActivityLogModel");
const { ApiResponse } = require("../../utils/responseHandler");
const asyncHandler = require("../../middleware/asyncHandlerMiddleware");

// Get Super Admin dashboard stats
const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalRooms,
    availableRooms,
    pendingRoomBookings,
    confirmedRoomBookings,
    totalTables,
    pendingTableBookings,
    confirmedTableBookings,
    totalCustomers,
    hotelStaff,
    restaurantStaff,
    hotelInventory,
    restaurantInventory,
    dineInKOT,
    roomServiceKOT,
  ] = await Promise.all([
    Room.countDocuments(),
    Room.countDocuments({ status: "Available" }),
    RoomBooking.countDocuments({ bookingStatus: "Pending" }),
    RoomBooking.countDocuments({ bookingStatus: "Confirm" }),
    Table.countDocuments(),
    TableBooking.countDocuments({ bookingStatus: "pending" }),
    TableBooking.countDocuments({ bookingStatus: "confirm" }),
    User.countDocuments({ role: "customer" }),
    Staff.countDocuments({ workLocation: { $in: ["hotel", "both"] } }),
    Staff.countDocuments({ workLocation: { $in: ["restaurant", "both"] } }),
    HotelInventory.countDocuments(),
    RestaurantInventory.countDocuments(),
    KitchenOrder.countDocuments({ orderType: "Dine-in" }),
    KitchenOrder.countDocuments({ orderType: "Room Service" }),
  ]);

  // Today's revenue
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const hotelRevenue = await HotelInvoice.aggregate([
    { $match: { createdAt: { $gte: today, $lt: tomorrow } } },
    { $group: { _id: null, total: { $sum: "$finalPayableAmount" } } },
  ]);

  const restaurantRevenue = await RestaurantInvoice.aggregate([
    { $match: { createdAt: { $gte: today, $lt: tomorrow } } },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } },
  ]);

  // Recent activities
  const [latestRoomBookings, latestTableBookings, latestCustomers] =
    await Promise.all([
      RoomBooking.find()
        .populate("room", "roomNumber")
        .sort({ createdAt: -1 })
        .limit(5),
      TableBooking.find().sort({ createdAt: -1 }).limit(5),
      User.find({ role: "customer" })
        .select("fullName email createdAt")
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        cards: {
          totalRooms,
          availableRooms,
          bookedRooms: confirmedRoomBookings,
          pendingRoomBookings,
          totalTables,
          pendingTableBookings,
          confirmedTableBookings,
          totalCustomers,
          hotelStaff,
          restaurantStaff,
          totalInventory: hotelInventory + restaurantInventory,
          totalKOT: dineInKOT + roomServiceKOT,
          dineInKOT,
          roomServiceKOT,
          todayHotelRevenue: hotelRevenue[0]?.total || 0,
          todayRestaurantRevenue: restaurantRevenue[0]?.total || 0,
        },
        recentActivities: {
          latestRoomBookings,
          latestTableBookings,
          latestCustomers,
        },
      },
      "Dashboard stats fetched",
    ),
  );
});

// Get Monthly revenue graph data
const getMonthlyRevenue = asyncHandler(async (req, res) => {
  const year = parseInt(req.query.year) || new Date().getFullYear();

  const hotelRevenue = await HotelInvoice.aggregate([
    {
      $match: {
        createdAt: {
          $gte: new Date(year, 0, 1),
          $lt: new Date(year + 1, 0, 1),
        },
      },
    },
    {
      $group: {
        _id: { $month: "$createdAt" },
        total: { $sum: "$finalPayableAmount" },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  const restaurantRevenue = await RestaurantInvoice.aggregate([
    {
      $match: {
        createdAt: {
          $gte: new Date(year, 0, 1),
          $lt: new Date(year + 1, 0, 1),
        },
      },
    },
    {
      $group: {
        _id: { $month: "$createdAt" },
        total: { $sum: "$totalAmount" },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { hotelRevenue, restaurantRevenue, year },
        "Monthly revenue fetched",
      ),
    );
});

// Get Booking graph data
const getBookingStats = asyncHandler(async (req, res) => {
  const year = parseInt(req.query.year) || new Date().getFullYear();

  const roomBookings = await RoomBooking.aggregate([
    {
      $match: {
        createdAt: {
          $gte: new Date(year, 0, 1),
          $lt: new Date(year + 1, 0, 1),
        },
      },
    },
    { $group: { _id: { $month: "$createdAt" }, count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);

  const tableBookings = await TableBooking.aggregate([
    {
      $match: {
        createdAt: {
          $gte: new Date(year, 0, 1),
          $lt: new Date(year + 1, 0, 1),
        },
      },
    },
    { $group: { _id: { $month: "$createdAt" }, count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);

  // Calculate start and end of the current week (Monday to Sunday)
  const today = new Date();
  const day = today.getDay();
  const diff = today.getDate() - day + (day === 0 ? -6 : 1);
  const startOfWeek = new Date(today.setDate(diff));
  startOfWeek.setHours(0, 0, 0, 0);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(endOfWeek.getDate() + 7);

  const roomBookingsWeekly = await RoomBooking.aggregate([
    {
      $match: {
        createdAt: {
          $gte: startOfWeek,
          $lt: endOfWeek,
        },
      },
    },
    { $group: { _id: { $dayOfWeek: "$createdAt" }, count: { $sum: 1 } } },
  ]);

  const tableBookingsWeekly = await TableBooking.aggregate([
    {
      $match: {
        createdAt: {
          $gte: startOfWeek,
          $lt: endOfWeek,
        },
      },
    },
    { $group: { _id: { $dayOfWeek: "$createdAt" }, count: { $sum: 1 } } },
  ]);

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { roomBookings, tableBookings, roomBookingsWeekly, tableBookingsWeekly, year },
        "Booking stats fetched",
      ),
    );
});

// Get Activity logs
const getActivityLogs = asyncHandler(async (req, res) => {
  const { activityType, fromDate, toDate } = req.query;
  const query = {};
  if (activityType) query.activityType = activityType;
  if (fromDate || toDate) {
    query.createdAt = {};
    if (fromDate) query.createdAt.$gte = new Date(fromDate);
    if (toDate) query.createdAt.$lte = new Date(toDate);
  }

  const logs = await ActivityLog.find(query).sort({ createdAt: -1 }).limit(100);
  res.status(200).json(new ApiResponse(200, logs, "Activity logs fetched"));
});

module.exports = {
  getDashboardStats,
  getMonthlyRevenue,
  getBookingStats,
  getActivityLogs,
};
