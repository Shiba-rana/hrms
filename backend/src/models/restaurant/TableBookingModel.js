const mongoose = require("mongoose");
const generateBookingId = require("../../utils/generateBookingId");

const tableBookingSchema = new mongoose.Schema(
    {
        bookingId: {
            type: String,
            unique: true
        },
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "UserModel"
        },
        customerName: {
            type: String,
            required: [true, "Customer name is required"]
        },
        mobileNumber: {
            type: String,
            required: [true, "Mobile number is required"],
            match: [/^\d{10}$/, "Mobile number must be exactly 10 digits"]
        },
        email: {
            type: String
        },
        bookingDate: {
            type: Date,
            required: [true, "Booking date is required"]
        },
        bookingTime: {
            type: String,
            required: [true, "Booking time is required"]
        },
        numberOfGuests: {
            type: Number,
            required: [true, "Number of guests is required"]
        },
        table: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "TableModel"
        },
        occasion: {
            type: String
        },
        specialRequest: {
            type: String
        },
        paymentStatus: {
            type: String,
            enum: ['pending', 'paid'],
            default: 'pending'
        },
        bookingStatus: {
            type: String,
            enum: ['pending', 'confirm', 'cancel'],
            default: 'pending'
        }
    },
    { timestamps: true }
);

tableBookingSchema.pre('save', async function() {
    if (!this.bookingId) {
        this.bookingId = await generateBookingId('TABLE');
    }
});

module.exports = mongoose.model("TableBookingModel", tableBookingSchema);
