
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Path to the upload directory
const uploadDir = 'src/uploads/';

// Ensure the 'uploads/' folder exists, if not, create it
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true }); // Create the directory if it doesn't exist
}

// Set up Multer storage engine
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // Use the 'uploads/' directory as the destination
  },
  filename: (req, file, cb) => {
    // Use a timestamp for unique file names
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

// Initialize Multer with the storage config
const upload = multer({ storage: storage });

// Create and export the UploadService object
const UploadService = {
  uploadFile: upload.single('file'), // Handle single file upload with field name 'file'
};

module.exports = UploadService;