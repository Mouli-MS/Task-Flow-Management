const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all agents (protected, for admin)
router.get('/', auth, async (req, res) => {
  try {
    const agents = await User.find({ role: 'agent' }).select('-password');
    res.json(agents);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add agent (protected)
router.post('/', auth, async (req, res) => {
  const { name, email, mobile, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const user = new User({ name, email, mobile, password, role: 'agent' });
    await user.save();
    res.status(201).json({ message: 'Agent added successfully', agent: { id: user._id, name, email, mobile } });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
