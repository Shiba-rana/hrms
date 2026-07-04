const mongoose = require('mongoose');
const crypto = require('crypto');

const generateBookingId = async (type = 'ROOM') => {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    
    let prefix = type === 'ROOM' ? 'BK' : 'TB';
    let count = 0;
    
    try {
        if (type === 'ROOM') {
            count = await mongoose.model('RoomBookingModel').countDocuments();
        } else {
            count = await mongoose.model('TableBookingModel').countDocuments();
        }
    } catch (err) {
        count = Math.floor(Math.random() * 1000);
    }
    
    const randomSuffix = crypto.randomBytes(2).toString('hex').toUpperCase();
    const uniqueNum = (count + 1).toString().padStart(4, '0');
    return `${prefix}-${dateStr}-${uniqueNum}-${randomSuffix}`;
};

module.exports = generateBookingId;
