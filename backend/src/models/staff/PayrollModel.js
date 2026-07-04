const mongoose = require('mongoose');

const payrollSchema = new mongoose.Schema({
    staff: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'StaffModel',
        required: [true, "Staff ID is required"]
    },
    basicSalary: {
        type: Number,
        required: [true, "Basic salary is required"]
    },
    bonus: {
        type: Number,
        default: 0
    },
    deduction: {
        type: Number,
        default: 0
    },
    netSalary: {
        type: Number,
        required: [true, "Net salary is required"]
    },
    paymentMonth: {
        type: String, // e.g., "August 2026"
        required: [true, "Payment month is required"]
    },
    paymentDate: {
        type: Date
    },
    status: {
        type: String,
        enum: ['Pending', 'Paid'],
        default: 'Pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('PayrollModel', payrollSchema);
