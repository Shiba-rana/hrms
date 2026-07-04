const mongoose = require("mongoose");

const foodCategorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Food category name is required"],
            unique: true,
            trim: true
        },
        image: {
            type: String // URL or path
        },
        status: {
            type: String,
            enum: ['Active', 'Inactive'],
            default: 'Active'
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("FoodCategoryModel", foodCategorySchema);
