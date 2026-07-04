const mongoose = require("mongoose");

const roomServiceRequestSchema = new mongoose.Schema(
    {
        room: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "RoomModel",
            required: [true, "Room is required"]
        },
        requestDetails: {
            type: String,
            required: [true, "Request details are required"],
            trim: true
        },
        requestTime: {
            type: Date,
            default: Date.now
        },
        assignedStaff: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "StaffModel"
        },
        status: {
            type: String,
            enum: ["Pending", "Processing", "Completed"],
            default: "Pending"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("RoomServiceRequestModel", roomServiceRequestSchema);
