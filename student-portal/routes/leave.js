const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../config/auth');
const Leave = require('../models/Leave');

router.get('/', ensureAuthenticated, async (req, res) => {
  try {
    const leaves = await Leave.find({ user: req.user._id }).sort({ appliedAt: -1 });
    res.render('pages/leave', { title: 'Leave Requests', leaves });
  } catch (err) {
    res.render('pages/leave', { title: 'Leave Requests', leaves: [] });
  }
});

router.post('/', ensureAuthenticated, async (req, res) => {
  const { fromDate, toDate, reason, leaveType } = req.body;
  if (!fromDate || !toDate || !reason) {
    req.flash('error_msg', 'Please fill in all fields');
    return res.redirect('/leave');
  }
  if (new Date(fromDate) > new Date(toDate)) {
    req.flash('error_msg', 'From date cannot be after To date');
    return res.redirect('/leave');
  }
  try {
    await Leave.create({ fromDate, toDate, reason, leaveType: leaveType || 'Personal', user: req.user._id });
    req.flash('success_msg', 'Leave request submitted');
    res.redirect('/leave');
  } catch (err) {
    req.flash('error_msg', 'Error submitting leave');
    res.redirect('/leave');
  }
});

router.post('/delete/:id', ensureAuthenticated, async (req, res) => {
  try {
    const leave = await Leave.findOne({ _id: req.params.id, user: req.user._id });
    if (leave && leave.status === 'Pending') {
      await leave.deleteOne();
      req.flash('success_msg', 'Leave request cancelled');
    } else {
      req.flash('error_msg', 'Cannot cancel a processed leave');
    }
    res.redirect('/leave');
  } catch (err) {
    req.flash('error_msg', 'Error cancelling leave');
    res.redirect('/leave');
  }
});

module.exports = router;
