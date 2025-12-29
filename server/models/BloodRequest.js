const mongoose = require('mongoose');

const bloodRequestSchema = new mongoose.Schema({
  hospitalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true },
  bloodGroup: String,
  quantity: Number,
  urgency: String,
  location: {
    lat: Number,
    lng: Number
  },
  status: { type: String, default: 'pending' },
  acceptedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Donor' }
}, { timestamps: true });

module.exports = mongoose.model('BloodRequest', bloodRequestSchema);