const mongoose = require("mongoose");

const hotelInventorySchema = new mongoose.Schema(
    {
        itemName: {
            type: String,
            required: [true, "Item name is required"],
            trim: true
        },
        category: {
            type: String,
            enum: ['Room Supplies', 'Cleaning Supplies', 'Bathroom Items', 'Laundry Items', 'Maintenance Items'],
            required: [true, "Category is required"]
        },
        quantity: {
            type: Number,
            required: [true, "Quantity is required"],
            min: 0
        },
        supplierName: {
            type: String,
            trim: true
        },
        purchaseDate: {
            type: Date,
            default: Date.now
        },
        price: {
            type: Number,
            required: [true, "Price is required"],
            min: 0
        },
        status: {
            type: String,
            enum: ['Available', 'Low Stock', 'Out of Stock'],
            default: 'Available'
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("HotelInventoryModel", hotelInventorySchema);
