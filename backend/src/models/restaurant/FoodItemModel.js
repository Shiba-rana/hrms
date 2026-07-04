const mongoose = require("mongoose");

const foodItemSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Food name is required"],
            trim: true
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "FoodCategoryModel",
            required: [true, "Food category is required"]
        },
        subCategory: {
            type: String,
            enum: ['Indian', 'Chinese', 'Continental', 'Tandoor'],
            required: [true, "Sub-category is required"]
        },
        foodType: {
            type: String,
            enum: ['Veg', 'Non-Veg', 'Egg', 'Vegan'],
            required: [true, "Food type is required"]
        },
        image: {
            type: String // URL or path
        },
        description: {
            type: String
        },
        price: {
            type: Number,
            required: [true, "Price is required"]
        },
        discountPrice: {
            type: Number
        },
        isAvailable: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

const deleteFile = require("../../utils/deleteFile");

foodItemSchema.post("findOneAndDelete", async function (doc) {
    if (doc && doc.image) {
        deleteFile(doc.image);
    }
});

module.exports = mongoose.model("FoodItemModel", foodItemSchema);
