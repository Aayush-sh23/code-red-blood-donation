const express = require('express');
const router = express.Router();
const Donor = require('../models/Donor');
const auth = require('../middleware/auth');

router.post('/profile', auth, async (req, res) => {
  const { name, age, bloodGroup, location, lastDonationDate } = req.body;
  const donor = new Donor({
    userId: req.user.id,
    name, age, bloodGroup, location, lastDonationDate
  });
  await donor.save();
  res.json({ success: true });
});

router.post('/toggle-availability', auth, async (req, res) => {
  const donor = await Donor.findOne({ userId: req.user.id });
  donor.available = !donor.available;
  await donor.save();
  res.json({ available: donor.available });
});

module.exports = router;