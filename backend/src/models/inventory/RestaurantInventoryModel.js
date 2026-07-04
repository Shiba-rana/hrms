const mongoose = require("mongoose");

const restaurantInventorySchema = new mongoose.Schema(
    {
        itemName: {
            type: String,
            required: [true, "Item name is required"],
            trim: true
        },
        category: {
            type: String,
            enum: ['Vegetables', 'Grocery', 'Dairy', 'Beverages', 'Packaging'],
            required: [true, "Category is required"]
        },
        quantity: {
            type: Number,
            required: [true, "Quantity is required"],
            min: 0
        },
        minStockAlert: {
            type: Number,
            required: [true, "Minimum stock alert is required"],
            min: 0
        },
        supplierDetails: {
            type: String,
            trim: true
        },
        purchaseDate: {
            type: Date,
            default: Date.now
        },
        expiryDate: {
            type: Date
        },
        price: {
            type: Number,
            required: [true, "Price is required"],
            min: 0
        },
        status: {
            type: String,
            enum: ['Available', 'Low Stock', 'Expired', 'Out of Stock'],
            default: 'Available'
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("RestaurantInventoryModel", restaurantInventorySchema);
