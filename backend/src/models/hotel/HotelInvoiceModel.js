const mongoose = require("mongoose");
const generateInvoiceNumber = require("../../utils/generateInvoiceNumber");

const hotelInvoiceSchema = new mongoose.Schema(
    {
        invoiceNumber: {
            type: String,
            unique: true
        },
        stayRecord: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "CheckInCheckOutModel",
            required: [true, "Check-in record is required"]
        },
        roomCharges: {
            type: Number,
            default: 0
        },
        foodCharges: {
            type: Number,
            default: 0
        },
        serviceCharges: {
            type: Number,
            default: 0
        },
        extraCharges: {
            type: Number,
            default: 0
        },
        taxAmount: {
            type: Number,
            default: 0
        },
        advancePaid: {
            type: Number,
            default: 0 // Will include deposit amount from check-in
        },
        finalPayableAmount: {
            type: Number,
            required: true
        },
        paymentMode: {
            type: String,
            enum: ["Cash", "Credit Card", "Debit Card", "UPI", "Bank Transfer", "Other"],
            required: [true, "Payment mode is required"]
        }
    },
    { timestamps: true }
);

hotelInvoiceSchema.pre('save', async function(next) {
    if (!this.invoiceNumber) {
        this.invoiceNumber = await generateInvoiceNumber('HOTEL');
    }
    next();
});

module.exports = mongoose.model("HotelInvoiceModel", hotelInvoiceSchema);
