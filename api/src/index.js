const express = require('express');
const mongoose = require('mongoose');
const path = require ('path');
const fs = require('fs');
const cors = require('cors');

const routes = require('./routes/index');

const app = express();

mongoose.connect('mongodb://localhost:27017/mydb')
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });


// Middleware to parse JSON request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

// app.use(cors({
//   origin: 'http://localhost:5173', // your React app URL
//   methods: ['GET', 'POST', 'PUT', 'DELETE'],
//   credentials: true
// }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/test', express.static(path.join(__dirname, 'test')));

// Default route
app.use('/', routes);

// Start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});