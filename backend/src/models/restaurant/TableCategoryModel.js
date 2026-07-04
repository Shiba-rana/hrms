const mongoose = require("mongoose");

const tableCategorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Table category name is required"],
            unique: true,
            trim: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("TableCategoryModel", tableCategorySchema);
