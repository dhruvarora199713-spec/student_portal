const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../config/auth');
const Attendance = require('../models/Attendance');

router.get('/', ensureAuthenticated, async (req, res) => {
  try {
    const attendances = await Attendance.find({ user: req.user._id }).sort({ subject: 1 });
    res.render('pages/attendance', { title: 'Attendance', attendances });
  } catch (err) {
    res.render('pages/attendance', { title: 'Attendance', attendances: [] });
  }
});

router.post('/', ensureAuthenticated, async (req, res) => {
  const { subject, subjectCode, totalClasses, attendedClasses } = req.body;
  if (!subject || !totalClasses || attendedClasses === undefined) {
    req.flash('error_msg', 'Please fill in all fields');
    return res.redirect('/attendance');
  }
  if (parseInt(attendedClasses) > parseInt(totalClasses)) {
    req.flash('error_msg', 'Attended classes cannot exceed total classes');
    return res.redirect('/attendance');
  }
  try {
    await Attendance.create({ subject, subjectCode, totalClasses, attendedClasses, user: req.user._id });
    req.flash('success_msg', 'Attendance record added');
    res.redirect('/attendance');
  } catch (err) {
    req.flash('error_msg', 'Error adding record');
    res.redirect('/attendance');
  }
});

router.post('/delete/:id', ensureAuthenticated, async (req, res) => {
  try {
    await Attendance.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    req.flash('success_msg', 'Record deleted');
    res.redirect('/attendance');
  } catch (err) {
    req.flash('error_msg', 'Error deleting record');
    res.redirect('/attendance');
  }
});

module.exports = router;
