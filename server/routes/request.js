
const express = require('express');
const router = express.Router();
const BloodRequest = require('../models/BloodRequest');
const Donor = require('../models/Donor');
const auth = require('../middleware/auth');
const calculateDistance = require('../utils/calculateDistance');

router.post('/create', auth, async (req, res) => {
  const { bloodGroup, quantity, urgency, location } = req.body;
  const request = new BloodRequest({ hospitalId: req.user.id, bloodGroup, quantity, urgency, location });
  await request.save();

  const donors = await Donor.find({ bloodGroup, available: true });
  const io = req.app.get('io');
  const onlineUsers = req.app.get('onlineUsers');

  donors.forEach(async (d) => {
    const distance = calculateDistance(location, d.location);
    if (distance <= 20 && (Date.now() - d.lastDonationDate) / (1000 * 60 * 60 * 24) >= 90) {
      const socketId = onlineUsers.get(d.userId.toString());
      if (socketId) io.to(socketId).emit('newEmergency', { request, distance });
    }
  });

  res.json(request);
});

router.get('/active', auth, async (req, res) => {
  const requests = await BloodRequest.find({ hospitalId: req.user.id });
  res.json(requests);
});

module.exports = router;