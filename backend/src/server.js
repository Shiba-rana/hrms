const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");
const mongoose = require("mongoose");
const path = require("path");
const connectDB = require("./config/db");
const errorMiddleware = require("./middleware/errorMiddleware");
const ENV = require("./config/env");

// DNS override for local development issues (fixes MongoDB SRV lookup on some Windows machines)
if (ENV.NODE_ENV !== "production" && ENV.ENABLE_DNS_OVERRIDE) {
    const dns = require("dns");
    if (dns.setDefaultResultOrder) {
        dns.setDefaultResultOrder("ipv4first");
    }
    // Only set Google DNS if specifically requested or as a fallback for SRV
    dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

const app = express();

// Database connection
connectDB();

// Security & Utility Middleware
const allowedOrigins = ENV.CLIENT_URL ? ENV.CLIENT_URL.split(",") : ["http://localhost:5173"];
app.use(
    cors({
        origin: function (origin, callback) {
            if (!origin) return callback(null, true);
            if (allowedOrigins.indexOf(origin) !== -1 || allowedOrigins.includes("*")) {
                return callback(null, true);
            }
            if (ENV.NODE_ENV !== "production" && origin.startsWith("http://localhost:")) {
                return callback(null, true);
            }
            callback(new Error("Not allowed by CORS"));
        },
        credentials: true
    })
);
app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" }
    })
);
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
app.use(cookieParser());
app.use(morgan(ENV.NODE_ENV === "production" ? "combined" : "dev"));

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Rate Limiting
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: ENV.NODE_ENV === "production" ? 20 : 1000,
    message: "Too many requests from this IP, please try again after 15 minutes"
});

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: ENV.NODE_ENV === "production" ? 200 : 10000,
    message: "Too many API requests, please try again later"
});

// Health Check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
    });
});

// === ROUTES ===

// Auth
app.use("/api/auth", authLimiter, require("./routes/auth/authRoutes"));

// Hotel
app.use("/api/hotel/rooms", apiLimiter, require("./routes/hotel/roomRoutes"));
app.use("/api/hotel/room-categories", apiLimiter, require("./routes/hotel/roomCategoryRoutes"));
app.use("/api/hotel/room-bookings", apiLimiter, require("./routes/hotel/roomBookingRoutes"));
app.use("/api/hotel/room-services", apiLimiter, require("./routes/hotel/roomServiceRoutes"));
app.use("/api/hotel/checkin-checkout", apiLimiter, require("./routes/hotel/checkInCheckOutRoutes"));
app.use("/api/hotel/invoices", apiLimiter, require("./routes/hotel/hotelInvoiceRoutes"));

// Restaurant
app.use("/api/restaurant/food-items", apiLimiter, require("./routes/restaurant/foodItemRoutes"));
app.use("/api/restaurant/food-categories", apiLimiter, require("./routes/restaurant/foodCategoryRoutes"));
app.use("/api/restaurant/tables", apiLimiter, require("./routes/restaurant/tableRoutes"));
app.use("/api/restaurant/table-categories", apiLimiter, require("./routes/restaurant/tableCategoryRoutes"));
app.use("/api/restaurant/table-bookings", apiLimiter, require("./routes/restaurant/tableBookingRoutes"));
app.use("/api/restaurant/kitchen-orders", apiLimiter, require("./routes/restaurant/kitchenOrderRoutes"));
app.use("/api/restaurant/invoices", apiLimiter, require("./routes/restaurant/restaurantInvoiceRoutes"));

// Inventory
app.use("/api/inventory/hotel", apiLimiter, require("./routes/inventory/hotelInventoryRoutes"));
app.use("/api/inventory/restaurant", apiLimiter, require("./routes/inventory/restaurantInventoryRoutes"));

// Reports & Dashboard
app.use("/api/reports", apiLimiter, require("./routes/reports/reportRoutes"));

// CMS (Banners, Gallery, Contact)
app.use("/api/cms", apiLimiter, require("./routes/cms/cmsRoutes"));

// Staff
app.use("/api/staff/attendance", apiLimiter, require("./routes/staff/attendanceRoutes"));
app.use("/api/staff/leave", apiLimiter, require("./routes/staff/leaveRoutes"));
app.use("/api/staff/payroll", apiLimiter, require("./routes/staff/payrollRoutes"));
app.use("/api/staff", apiLimiter, require("./routes/staff/staffRoutes"));

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Error Handling
app.use(errorMiddleware);

// Start Server
const PORT = ENV.PORT || 3005;
const server = app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});

// Graceful Shutdown
const gracefulShutdown = (signal) => {
    console.log(`${signal} received. Shutting down gracefully...`);
    server.close(async () => {
        console.log("HTTP server closed.");
        try {
            await mongoose.connection.close(false);
            console.log("MongoDB connection closed.");
            process.exit(0);
        } catch (err) {
            console.error("Error closing MongoDB connection:", err);
            process.exit(1);
        }
    });

    // Force close after 10 seconds
    setTimeout(() => {
        console.error("Forced shutdown after timeout.");
        process.exit(1);
    }, 10000);
};

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

// Handle unhandled rejections
process.on("unhandledRejection", (err) => {
    console.error("UNHANDLED REJECTION:", err.message);
    gracefulShutdown("UNHANDLED_REJECTION");
});
