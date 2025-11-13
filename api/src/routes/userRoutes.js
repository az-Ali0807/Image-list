const express = require('express');
const router = express.Router();

// Dummy in-memory users array (replace with actual database logic)
const users = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Smith' },
];

// GET request to fetch all users
router.get('/', (req, res) => {
  res.json(users);
});

// POST request to create a new user
router.post('/', (req, res) => {
  const { name } = req.body;
  const newUser = { id: users.length + 1, name };
  users.push(newUser);
  res.status(201).json(newUser);
});

module.exports = router;