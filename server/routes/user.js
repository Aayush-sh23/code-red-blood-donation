const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

router.put('/profile', auth, async (req, res) => {
  const updates = req.body;
  try {
    const user = await User.findById(req.user.id);
    Object.keys(updates).forEach(key => {
      user[key] = updates[key];
    });
    await user.save();
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;