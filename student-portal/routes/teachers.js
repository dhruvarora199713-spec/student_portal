const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../config/auth');
const Teacher = require('../models/Teacher');

router.get('/', ensureAuthenticated, async (req, res) => {
  try {
    const teachers = await Teacher.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.render('pages/teachers', { title: 'Teachers', teachers });
  } catch (err) {
    res.render('pages/teachers', { title: 'Teachers', teachers: [] });
  }
});

router.post('/', ensureAuthenticated, async (req, res) => {
  const { name, subject, email, department, cabin } = req.body;
  if (!name || !subject || !email) {
    req.flash('error_msg', 'Please fill in all required fields');
    return res.redirect('/teachers');
  }
  try {
    await Teacher.create({ name, subject, email, department, cabin, user: req.user._id });
    req.flash('success_msg', 'Teacher added successfully');
    res.redirect('/teachers');
  } catch (err) {
    req.flash('error_msg', 'Error adding teacher');
    res.redirect('/teachers');
  }
});

router.post('/delete/:id', ensureAuthenticated, async (req, res) => {
  try {
    await Teacher.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    req.flash('success_msg', 'Teacher removed');
    res.redirect('/teachers');
  } catch (err) {
    req.flash('error_msg', 'Error removing teacher');
    res.redirect('/teachers');
  }
});

module.exports = router;
