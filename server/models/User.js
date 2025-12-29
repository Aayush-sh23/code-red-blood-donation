
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  mobile: { type: String, required: true, unique: true },
  role: { type: String, enum: ['patient', 'donor', 'hospital'], required: true },
  name: String,
  bloodGroup: String,
  age: Number,
  hospitalName: String,
  contactPerson: String,
  city: String,
  verified: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);