const mongoose = require("mongoose");

const kitchenOrderSchema = new mongoose.Schema(
    {
        kotNumber: {
            type: String,
            unique: true
        },
        orderType: {
            type: String,
            enum: ['Dine-in', 'Room Service'],
            required: [true, "Order type is required"]
        },
        table: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "TableModel"
        },
        room: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "RoomModel"
        },
        customerName: {
            type: String
        },
        customerMobile: {
            type: String,
            match: [/^\d{10}$/, "Mobile number must be exactly 10 digits"]
        },
        items: [
            {
                foodItem: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "FoodItemModel",
                    required: true
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: 1
                },
                specialInstructions: {
                    type: String
                }
            }
        ],
        kitchenSection: {
            type: String
        },
        status: {
            type: String,
            enum: ['Pending', 'Preparing', 'Ready', 'Served', 'Cancelled'],
            default: 'Pending'
        },
        assignedChef: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "StaffModel"
        },
        orderTime: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

kitchenOrderSchema.pre('save', async function() {
    if (!this.kotNumber) {
        const count = await this.constructor.countDocuments();
        this.kotNumber = `KOT-${(count + 1).toString().padStart(6, '0')}`;
    }
});

module.exports = mongoose.model("KitchenOrderModel", kitchenOrderSchema);
