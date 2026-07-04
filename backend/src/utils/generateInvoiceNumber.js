const HotelInvoiceModel = require('../models/hotel/HotelInvoiceModel');
const RestaurantInvoiceModel = require('../models/restaurant/RestaurantInvoiceModel');

const generateInvoiceNumber = async (type) => {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    
    let count = 0;
    let prefix = 'H';
    
    if (type === 'HOTEL') {
        count = await HotelInvoiceModel.countDocuments();
        prefix = 'H';
    } else {
        count = await RestaurantInvoiceModel.countDocuments();
        prefix = 'R';
    }

    const randomSuffix = require('crypto').randomBytes(2).toString('hex').toUpperCase();
    const uniqueNum = (count + 1).toString().padStart(4, '0');
    return `INV-${prefix}-${dateStr}-${uniqueNum}-${randomSuffix}`;
};

module.exports = generateInvoiceNumber;
