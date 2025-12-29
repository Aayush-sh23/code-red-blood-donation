
const express = require('express');
const router = express.Router();
const Hospital = require('../models/Hospital');
const BloodStock = require('../models/BloodStock');
const auth = require('../middleware/auth');

router.post('/profile', auth, async (req, res) => {
  const { name, contact, location } = req.body;
  let hospital = await Hospital.findOne({ userId: req.user.id });
  if (hospital) return res.status(400).json({ message: 'Profile already exists' });
  hospital = new Hospital({ userId: req.user.id, name, contact, location });
  await hospital.save();
  // Initialize stock
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  for (let group of bloodGroups) {
    await new BloodStock({ hospitalId: req.user.id, bloodGroup: group }).save();
  }
  res.json({ success: true });
});

router.get('/stock', auth, async (req, res) => {
  const stock = await BloodStock.find({ hospitalId: req.user.id });
  res.json(stock);
});

router.put('/stock', auth, async (req, res) => {
  const { bloodGroup, quantity } = req.body;
  const stock = await BloodStock.findOne({ hospitalId: req.user.id, bloodGroup });
  if (!stock) return res.status(404).json({ message: 'Stock not found' });
  stock.quantity = quantity;
  await stock.save();
  res.json(stock);
});

module.exports = router;