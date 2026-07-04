const mongoose = require("mongoose");

const tableSchema = new mongoose.Schema(
    {
        tableNumber: {
            type: String,
            required: [true, "Table number is required"],
            unique: true,
            trim: true
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "TableCategoryModel",
            required: [true, "Table category is required"]
        },
        seatingCapacity: {
            type: Number,
            required: [true, "Seating capacity is required"]
        },
        floorArea: {
            type: String,
            required: [true, "Floor/Area is required"]
        },
        status: {
            type: String,
            enum: ['Available', 'Booked', 'Occupied', 'Maintenance'],
            default: 'Available'
        },
        description: {
            type: String
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("TableModel", tableSchema);
