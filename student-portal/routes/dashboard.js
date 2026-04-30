const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../config/auth');
const Subject = require('../models/Subject');
const Attendance = require('../models/Attendance');
const Leave = require('../models/Leave');

router.get('/', ensureAuthenticated, async (req, res) => {
  try {
    const userId = req.user._id;

    const subjects = await Subject.find({ user: userId });
    const attendances = await Attendance.find({ user: userId });
    const leaves = await Leave.find({ user: userId }).sort({ appliedAt: -1 }).limit(5);

    // Calculate average attendance
    let avgAttendance = 0;
    if (attendances.length > 0) {
      const sum = attendances.reduce((acc, a) => acc + (a.percentage || 0), 0);
      avgAttendance = (sum / attendances.length).toFixed(1);
    }

    // Leave stats
    const pendingLeaves = await Leave.countDocuments({ user: userId, status: 'Pending' });
    const approvedLeaves = await Leave.countDocuments({ user: userId, status: 'Approved' });

    res.render('pages/dashboard', {
      title: 'Dashboard',
      subjectCount: subjects.length,
      avgAttendance,
      pendingLeaves,
      approvedLeaves,
      recentLeaves: leaves,
      attendances: attendances.slice(0, 5)
    });
  } catch (err) {
    console.error(err);
    res.render('pages/dashboard', { title: 'Dashboard', subjectCount: 0, avgAttendance: 0, pendingLeaves: 0, approvedLeaves: 0, recentLeaves: [], attendances: [] });
  }
});

module.exports = router;
