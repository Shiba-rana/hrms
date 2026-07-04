const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
    {
        roomNumber: {
            type: String,
            required: [true, "Room number is required"],
            unique: true,
            trim: true
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "RoomCategoryModel",
            required: [true, "Room category is required"]
        },
        roomType: {
            type: String,
            enum: ['Single', 'Double', 'King'],
            required: [true, "Room type is required"]
        },
        floorNumber: {
            type: String,
            required: [true, "Floor number is required"]
        },
        acType: {
            type: String,
            enum: ['AC', 'Non-AC'],
            required: [true, "AC type is required"]
        },
        price: {
            type: Number,
            required: [true, "Room price is required"]
        },
        amenities: [{
            type: String
        }],
        description: {
            type: String
        },
        images: [{
            type: String // URLs or paths
        }],
        status: {
            type: String,
            enum: ["Available", "Unavailable", "Maintenance"],
            default: "Available",
        }
    },
    { timestamps: true }
);

const deleteFile = require("../../utils/deleteFile");

roomSchema.post("findOneAndDelete", async function (doc) {
    if (doc && doc.images && doc.images.length > 0) {
        doc.images.forEach(image => deleteFile(image));
    }
});

module.exports = mongoose.model("RoomModel", roomSchema);
