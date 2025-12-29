
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const twilio = require('twilio');

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// Send OTP
router.post('/send-otp', async (req, res) => {
  const { mobile, role, extraData } = req.body;

  console.log('Send OTP Request:', req.body); // Debug

  if (!mobile || !role) {
    return res.status(400).json({ success: false, msg: 'Mobile and role required' });
  }

  try {
    let user = await User.findOne({ mobile });

    if (user && user.verified) {
      // Existing verified user - just send OTP
      await client.verify.v2.services(process.env.TWILIO_VERIFY_SID)
        .verifications.create({ to: mobile, channel: 'sms' });
      return res.json({ success: true, existing: true, msg: 'OTP sent for login' });
    }

    // New or unverified user
    if (!user) {
      user = new User({ mobile, role, verified: false });
    }

    // Save extra data if provided (signup)
    if (extraData) {
      Object.assign(user, extraData);
    }

    await user.save();

    // Send OTP
    await client.verify.v2.services(process.env.TWILIO_VERIFY_SID)
      .verifications.create({ to: mobile, channel: 'sms' });

    res.json({ success: true, existing: !!user.verified, msg: 'OTP sent' });
  } catch (err) {
    console.error('Send OTP Error:', err);
    res.status(500).json({ success: false, msg: 'Server error', error: err.message });
  }
});

// Verify OTP
router.post('/verify-otp', async (req, res) => {
  const { mobile, otp } = req.body;

  try {
    const verification = await client.verify.v2.services(process.env.TWILIO_VERIFY_SID)
      .verificationChecks.create({ to: mobile, code: otp });

    if (verification.status === 'approved') {
      const user = await User.findOne({ mobile });
      if (!user) return res.status(404).json({ msg: 'User not found' });

      user.verified = true;
      await user.save();

      const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

      res.json({
        success: true,
        token,
        user: {
          id: user._id,
          role: user.role,
          name: user.name || user.hospitalName,
          mobile: user.mobile,
          // Add more fields as needed
        }
      });
    } else {
      res.status(400).json({ msg: 'Invalid OTP' });
    }
  } catch (err) {
    console.error('Verify OTP Error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;