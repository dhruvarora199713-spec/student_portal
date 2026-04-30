const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  subject: { type: String, required: true, trim: true },
  subjectCode: { type: String, trim: true, uppercase: true },
  totalClasses: { type: Number, required: true, min: 0 },
  attendedClasses: { type: Number, required: true, min: 0 },
  percentage: { type: Number },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  updatedAt: { type: Date, default: Date.now }
});

// Auto-calculate percentage before save
AttendanceSchema.pre('save', function(next) {
  if (this.totalClasses > 0) {
    this.percentage = parseFloat(((this.attendedClasses / this.totalClasses) * 100).toFixed(1));
  } else {
    this.percentage = 0;
  }
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Attendance', AttendanceSchema);
