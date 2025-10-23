const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// --- User Registration ---
router.post('/register', async (req, res) => {
  try {
    // CORRECTED SYNTAX: using '=' for destructuring
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    // --- LOGIC: The first user to register becomes Admin ---
    const isFirstAccount = (await User.countDocuments({})) === 0;
    const role = isFirstAccount ? 'Admin' : 'Member';
    
    // The role is assigned here by the server, ignoring any role sent in req.body
    const user = new User({ email, password, role });
    await user.save();

    res.status(201).json({ message: 'User registered successfully!' });

  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// --- User Login ---
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const payload = {
      userId: user._id,
      email: user.email,
      role: user.role
    };

    const token = jwt.sign(payload, 'yourSecretKey', { expiresIn: '1h' });

    res.json({
      message: 'Logged in successfully!',
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during login.' });
  }
});

module.exports = router;

