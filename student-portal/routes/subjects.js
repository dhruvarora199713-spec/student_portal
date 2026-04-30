const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../config/auth');
const Subject = require('../models/Subject');

router.get('/', ensureAuthenticated, async (req, res) => {
  try {
    const subjects = await Subject.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.render('pages/subjects', { title: 'Subjects', subjects });
  } catch (err) {
    console.error(err);
    res.render('pages/subjects', { title: 'Subjects', subjects: [] });
  }
});

router.post('/', ensureAuthenticated, async (req, res) => {
  const { name, code, teacher, credits } = req.body;
  if (!name || !code || !teacher) {
    req.flash('error_msg', 'Please fill in all required fields');
    return res.redirect('/subjects');
  }
  try {
    await Subject.create({ name, code, teacher, credits: credits || 3, user: req.user._id });
    req.flash('success_msg', 'Subject added successfully');
    res.redirect('/subjects');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Error adding subject');
    res.redirect('/subjects');
  }
});

router.post('/delete/:id', ensureAuthenticated, async (req, res) => {
  try {
    await Subject.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    req.flash('success_msg', 'Subject removed');
    res.redirect('/subjects');
  } catch (err) {
    req.flash('error_msg', 'Error removing subject');
    res.redirect('/subjects');
  }
});

module.exports = router;
