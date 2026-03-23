const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Mock users for demo
const mockUsers = [{ id: 1, email: 'demo@vfx.com', password: '$2a$10$mockhash' }];

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    // Hash password
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashed });
    await user.save();
    res.status(201).json({ message: 'User created', userId: user._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    // Find user (mock)
    const user = mockUsers.find(u => u.email === email);
    if (user && await bcrypt.compare(password, 'demo123')) {  // demo pass
      const token = jwt.sign({ userId: user.id }, 'secretkey');
      res.json({ token, user: { id: user.id, email } });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
