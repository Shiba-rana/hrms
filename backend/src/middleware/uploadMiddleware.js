const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { ApiError } = require('../utils/responseHandler');

// Ensure directories exist
const createDirIfNotExists = (dir) => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
};

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath = 'src/uploads/temporary/';

        // Determine upload path based on fieldname or route
        if (file.fieldname === 'idProof' || file.fieldname === 'idProofUpload') {
            uploadPath = 'src/uploads/idproofs/';
        } else if (file.fieldname === 'profileImage') {
            uploadPath = 'src/uploads/profiles/';
        } else if (req.baseUrl.includes('rooms')) {
            uploadPath = 'src/uploads/rooms/';
        } else if (req.baseUrl.includes('food')) {
            uploadPath = 'src/uploads/foods/';
        } else if (req.baseUrl.includes('gallery')) {
            uploadPath = 'src/uploads/gallery/';
        } else if (req.baseUrl.includes('banners') || req.baseUrl.includes('cms')) {
            uploadPath = 'src/uploads/banners/';
        }

        createDirIfNotExists(uploadPath);
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

// Allowed MIME types
const allowedMimeTypes = [
    'image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml',
    'application/pdf',
    'video/mp4', 'video/webm', 'video/quicktime'
];

const fileFilter = (req, file, cb) => {
    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new ApiError(400, 'Unsupported file type. Allowed: images, PDF, MP4, WebM'), false);
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    },
    fileFilter: fileFilter
});

module.exports = upload;
