const mongoose = require("mongoose");
const generateBookingId = require("../../utils/generateBookingId");

const roomBookingSchema = new mongoose.Schema(
    {
        bookingId: { type: String, unique: true },
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Customer reference is required"]
        },
        customerName: { type: String, required: [true, "Customer name is required"] },
        mobileNumber: {
            type: String,
            required: [true, "Mobile number is required"],
            match: [/^\d{10}$/, "Mobile number must be exactly 10 digits"]
        },
        email: { type: String, required: [true, "Email is required"] },
        room: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "RoomModel",
            required: [true, "Room reference is required"]
        },
        checkInDate: { type: Date, required: [true, "Check-in date is required"] },
        checkOutDate: { type: Date, required: [true, "Check-out date is required"] },
        numberOfAdults: { type: Number, default: 1 },
        numberOfChildren: { type: Number, default: 0 },
        numberOfGuests: { type: Number, required: [true, "Number of guests is required"] },
        idProofType: { type: String },
        idProofNumber: { type: String },
        idProofUpload: { type: String },
        specialRequest: { type: String },
        totalAmount: { type: Number, required: [true, "Total amount is required"] },
        paymentStatus: { type: String, enum: ["Pending", "Paid"], default: "Pending" },
        bookingStatus: { type: String, enum: ["Pending", "Confirm", "Cancelled"], default: "Pending" }
    },
    { timestamps: true }
);

roomBookingSchema.pre("save", async function () {
    if (!this.bookingId) {
        let isUnique = false;
        while (!isUnique) {
            const newId = await generateBookingId("ROOM");
            const exists = await mongoose.model("RoomBookingModel").findOne({ bookingId: newId });
            if (!exists) {
                this.bookingId = newId;
                isUnique = true;
            }
        }
    }
});

const deleteFile = require("../../utils/deleteFile");

roomBookingSchema.post("findOneAndDelete", async function (doc) {
    if (doc && doc.idProofUpload) {
        deleteFile(doc.idProofUpload);
    }
});

module.exports = mongoose.model("RoomBookingModel", roomBookingSchema);
