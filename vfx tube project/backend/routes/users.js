const express = require('express');
const router = express.Router();

// Get user profile
router.get('/profile', (req, res) => {
  res.json({ user: { id: 1, email: 'demo@vfx.com', lists: [] } });
});

// Get history (mock)
router.get('/history', (req, res) => {
  res.json({ history: [
    { id: '1', title: 'Episode 1', timestamp: new Date().toISOString() }
  ] });
});

module.exports = router;
