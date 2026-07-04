const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    staff: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'StaffModel',
        required: [true, "Staff ID is required"]
    },
    date: {
        type: Date,
        required: [true, "Date is required"]
    },
    checkInTime: {
        type: String, // format HH:MM AM/PM or Date object
        required: [true, "Check-in time is required"]
    },
    checkOutTime: {
        type: String,
    },
    totalWorkingHours: {
        type: Number, // in hours, e.g., 8.5
        default: 0
    },
    status: {
        type: String,
        enum: ['Present', 'Absent', 'Half Day'],
        required: [true, "Attendance status is required"]
    }
}, { timestamps: true });

module.exports = mongoose.model('AttendanceModel', attendanceSchema);
