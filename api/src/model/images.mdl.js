const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  filename: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: false
  }
});

const Image = mongoose.model('Image', userSchema);

module.exports = Image;