const express  = require('express');
const router   = express.Router();
const bcrypt   = require('bcryptjs');
const db       = require('../database/db');

// ── LOGIN ────────────────────────────────────────────────────────────────────
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Check if username and password were provided
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required'
    });
  }

  // Find user in database
  const user = db.prepare(
    'SELECT * FROM users WHERE username = ?'
  ).get(username);

  // If user not found
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid username or password'
    });
  }

  // Check password
  const validPassword = bcrypt.compareSync(password, user.password_hash);
  if (!validPassword) {
    return res.status(401).json({
      success: false,
      message: 'Invalid username or password'
    });
  }

  // Save user to session
  req.session.user = {
    user_id:  user.user_id,
    username: user.username,
    role:     user.role
  };

  // Send success response
  res.json({
    success: true,
    user: {
      user_id:  user.user_id,
      username: user.username,
      role:     user.role
    }
  });
});

// ── LOGOUT ───────────────────────────────────────────────────────────────────
router.post('/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true, message: 'Logged out successfully' });
});

// ── GET CURRENT USER ─────────────────────────────────────────────────────────
router.get('/me', (req, res) => {
  if (req.session.user) {
    res.json({ success: true, user: req.session.user });
  } else {
    res.status(401).json({ success: false, message: 'Not logged in' });
  }
});

module.exports = router;