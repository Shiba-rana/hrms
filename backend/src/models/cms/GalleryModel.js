const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: true
        },
        caption: {
            type: String
        },
        mediaType: {
            type: String,
            enum: ["photo", "video"],
            default: "photo"
        },
        category: {
            type: String,
            enum: ["hotel", "room", "restaurant", "food", "events"],
            default: "hotel"
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active"
        }
    },
    { timestamps: true }
);

const deleteFile = require("../../utils/deleteFile");

gallerySchema.post("findOneAndDelete", async function (doc) {
    if (doc && doc.image) {
        deleteFile(doc.image);
    }
});

module.exports = mongoose.model("GalleryModel", gallerySchema);
