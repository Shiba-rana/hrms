const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema(
    {
        admin: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Admin reference is required"]
        },
        adminName: {
            type: String,
            required: true
        },
        activityType: {
            type: String,
            enum: ["Login", "Add", "Edit", "Delete", "Confirm Booking", "Cancel Booking"],
            required: [true, "Activity type is required"]
        },
        description: {
            type: String,
            required: [true, "Description is required"]
        },
        module: {
            type: String, // e.g. "Room", "Table Booking", "Staff", etc.
            trim: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("ActivityLogModel", activityLogSchema);
