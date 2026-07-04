const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: [true, "Staff name is required"],
        trim: true
    },
    mobileNumber: {
        type: String,
        required: [true, "Mobile number is required"],
        trim: true,
        match: [/^\d{10}$/, "Mobile number must be exactly 10 digits"]
    },
    email: {
        type: String,
        trim: true,
        lowercase: true,
        unique: true,
        sparse: true
    },
    address: {
        type: String,
        trim: true
    },
    workLocation: {
        type: String,
        enum: ['hotel', 'restaurant', 'both'],
        required: [true, "Work location is required"]
    },
    department: {
        type: String,
        required: [true, "Department is required"],
        trim: true
        // e.g., Reception, Room Service, Chef, Waiter, Manager
    },
    designation: {
        type: String,
        required: [true, "Designation is required"],
        trim: true
    },
    joiningDate: {
        type: Date,
        required: [true, "Joining date is required"],
        default: Date.now
    },
    salary: {
        type: Number,
        required: [true, "Salary is required"],
        min: [0, "Salary cannot be negative"]
    },
    shiftTime: {
        type: String, // e.g., "09:00 AM - 05:00 PM"
        required: [true, "Shift time is required"]
    },
    idProof: {
        type: String, // URL/path to file
    },
    profileImage: {
        type: String, // URL/path to file
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive'],
        default: 'Active'
    }
}, { timestamps: true });

const deleteFile = require("../../utils/deleteFile");

staffSchema.post("findOneAndDelete", async function (doc) {
    if (doc) {
        if (doc.idProof) deleteFile(doc.idProof);
        if (doc.profileImage) deleteFile(doc.profileImage);
    }
});

module.exports = mongoose.model('StaffModel', staffSchema);
