const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
    staff: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'StaffModel',
        required: [true, "Staff ID is required"]
    },
    fromDate: {
        type: Date,
        required: [true, "Leave from date is required"]
    },
    toDate: {
        type: Date,
        required: [true, "Leave to date is required"]
    },
    reason: {
        type: String,
        required: [true, "Leave reason is required"],
        trim: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending'
    },
    approvedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UserModel', // Refers to Admin/SuperAdmin
    }
}, { timestamps: true });

module.exports = mongoose.model('LeaveModel', leaveSchema);
