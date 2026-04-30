const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  rollNumber: { type: String, required: true, unique: true, uppercase: true, trim: true },
  gender: { type: String, required: true, enum: ['Male', 'Female', 'Other'] },
  year: { type: Number, required: true, min: 1, max: 4 },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
