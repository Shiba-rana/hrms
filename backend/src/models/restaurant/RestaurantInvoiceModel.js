const mongoose = require("mongoose");
const generateInvoiceNumber = require("../../utils/generateInvoiceNumber");

const restaurantInvoiceSchema = new mongoose.Schema(
    {
        billNumber: {
            type: String,
            unique: true
        },
        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "KitchenOrderModel"
        },
        customerName: {
            type: String
        },
        customerMobile: {
            type: String,
            match: [/^\d{10}$/, "Mobile number must be exactly 10 digits"]
        },
        table: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "TableModel"
        },
        room: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "RoomModel"
        },
        items: [
            {
                name: String,
                quantity: Number,
                price: Number,
                amount: Number
            }
        ],
        subtotal: {
            type: Number,
            required: true
        },
        gstAmount: {
            type: Number,
            default: 0
        },
        serviceCharge: {
            type: Number,
            default: 0
        },
        discountAmount: {
            type: Number,
            default: 0
        },
        totalAmount: {
            type: Number,
            required: true
        },
        isSplitBill: {
            type: Boolean,
            default: false
        },
        paymentMode: {
            type: String,
            enum: ['Cash', 'Card', 'UPI'],
            required: true
        },
        paymentStatus: {
            type: String,
            enum: ['Pending', 'Paid'],
            default: 'Pending'
        }
    },
    { timestamps: true }
);

restaurantInvoiceSchema.pre('save', async function() {
    if (!this.billNumber) {
        this.billNumber = await generateInvoiceNumber('RESTAURANT');
    }
});

module.exports = mongoose.model("RestaurantInvoiceModel", restaurantInvoiceSchema);
