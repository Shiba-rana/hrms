const fs = require('fs');
const path = require('path');

/**
 * Deletes a file from the filesystem.
 * @param {string} filePath - The path to the file to delete.
 */
const deleteFile = (filePath) => {
    if (!filePath) return;
    
    // Convert relative path to absolute if necessary
    // Assuming filePath is something like 'src/uploads/...'
    const absolutePath = path.resolve(filePath);

    if (fs.existsSync(absolutePath)) {
        try {
            fs.unlinkSync(absolutePath);
            console.log(`Deleted file: ${absolutePath}`);
        } catch (err) {
            console.error(`Error deleting file: ${err.message}`);
        }
    }
};

module.exports = deleteFile;
