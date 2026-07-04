const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const ENV = require("../../config/env");

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, "Full name is required"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [6, "Password must be at least 6 characters"],
        },
        role: {
            type: String,
            enum: ["customer", "hotel_admin", "restaurant_admin", "super_admin"],
            default: "customer",
        },
        phoneNumber: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true,
            match: [/^\d{10}$/, "Phone number must be exactly 10 digits"]
        },
        address: {
            type: String,
            trim: true,
        },
        profileImage: {
            type: String, // URL or path
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        refreshToken: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

// Hash password before saving
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

// Compare password
userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password);
};

// Generate Access Token
userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        { _id: this._id, email: this.email, role: this.role },
        ENV.ACCESS_TOKEN_SECRET,
        { expiresIn: ENV.ACCESS_TOKEN_EXPIRY }
    );
};

// Generate Refresh Token
userSchema.methods.generateRefreshToken = function () {
    return jwt.sign(
        { _id: this._id },
        ENV.REFRESH_TOKEN_SECRET,
        { expiresIn: ENV.REFRESH_TOKEN_EXPIRY }
    );
};

const deleteFile = require("../../utils/deleteFile");

userSchema.post("findOneAndDelete", async function (doc) {
    if (doc && doc.profileImage) {
        deleteFile(doc.profileImage);
    }
});

const User = mongoose.model("User", userSchema);
module.exports = User;
