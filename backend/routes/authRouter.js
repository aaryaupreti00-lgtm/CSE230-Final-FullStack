const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../model/user');

const router = express.Router();

// Signup
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body || {};
  if (!username || !email || !password || String(password).length < 6) {
    return res.status(400).json({ message: 'Fill all fields. Password needs 6+ characters.' });
  }
  const exists = await User.findOne({
    $or: [{ username: String(username).trim() }, { email: String(email).trim().toLowerCase() }]
  });
  if (exists) return res.status(409).json({ message: 'Username or email already used' });

  await User.create({ username: String(username), email: String(email), password: String(password) });
  res.status(201).json({ message: 'Account created' });
});

// Login with username or email
router.post('/login', async (req, res) => {
  const { identifier, password } = req.body || {};
  if (!identifier || !password) {
    return res.status(400).json({ message: 'Enter your details' });
  }
  const id = String(identifier).trim();
  const user = await User.findOne({ $or: [{ username: id }, { email: id.toLowerCase() }] });
  if (!user || !(await user.comparePassword(String(password)))) {
    return res.status(401).json({ message: 'Wrong username or password' });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

module.exports = router;
