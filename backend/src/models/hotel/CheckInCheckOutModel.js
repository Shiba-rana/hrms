const mongoose = require("mongoose");

const checkInCheckOutSchema = new mongoose.Schema(
    {
        booking: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "RoomBookingModel",
            required: [true, "Booking ID is required"]
        },
        room: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "RoomModel",
            required: [true, "Room is required"]
        },
        guestVerificationStatus: {
            type: String,
            enum: ["Pending", "Verified", "Failed"],
            default: "Pending"
        },
        idProof: {
            type: String,
            required: [true, "ID proof is required"]
        },
        checkInDateTime: {
            type: Date,
            default: Date.now
        },
        depositAmount: {
            type: Number,
            default: 0
        },
        checkOutDateTime: {
            type: Date
        },
        checkOutStatus: {
            type: String,
            enum: ["Checked-In", "Checked-Out"],
            default: "Checked-In"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("CheckInCheckOutModel", checkInCheckOutSchema);
