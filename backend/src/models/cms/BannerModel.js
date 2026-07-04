const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        subtitle: {
            type: String,
            trim: true
        },
        image: {
            type: String, // URL/path
            required: true
        },
        page: {
            type: String,
            enum: ['Home', 'About', 'Services', 'Contact'],
            default: 'Home'
        },
        link: {
            type: String
        },
        status: {
            type: String,
            enum: ['Active', 'Inactive'],
            default: 'Active'
        }
    },
    { timestamps: true }
);

const deleteFile = require("../../utils/deleteFile");

bannerSchema.post("findOneAndDelete", async function (doc) {
    if (doc && doc.image) {
        deleteFile(doc.image);
    }
});

module.exports = mongoose.model("BannerModel", bannerSchema);
