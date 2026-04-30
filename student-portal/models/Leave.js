const mongoose = require('mongoose');

const LeaveSchema = new mongoose.Schema({
  fromDate: { type: Date, required: true },
  toDate: { type: Date, required: true },
  reason: { type: String, required: true, trim: true },
  leaveType: { type: String, enum: ['Medical', 'Personal', 'Family', 'Other'], default: 'Personal' },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Leave', LeaveSchema);
