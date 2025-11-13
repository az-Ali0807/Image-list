const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const UploadService = require('../service/upload.svc');
const ImageController = require('../controller/image.Ctrl');


router.post('/upload', UploadService.uploadFile, (req, res) => {
  if (!req.file) {
    return res.status(400).send({ message: 'No file uploaded' });
  }

  // Send response with file info
  res.status(200).send({
    message: 'File uploaded successfully!',
    file: req.file, // File details (e.g., path, name)
  });
});
router.get('/get', ImageController.getImage);
router.post('/add', UploadService.uploadFile, ImageController.addImage );

module.exports= router;