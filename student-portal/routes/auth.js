const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const passport = require('passport');
const User = require('../models/User');
const { forwardAuthenticated } = require('../config/auth');

// Home redirect
router.get('/', (req, res) => {
  if (req.isAuthenticated()) return res.redirect('/dashboard');
  res.redirect('/login');
});

// Login page
router.get('/login', forwardAuthenticated, (req, res) => {
  res.render('pages/login', { title: 'Login' });
});

// Register page
router.get('/register', forwardAuthenticated, (req, res) => {
  res.render('pages/register', { title: 'Register' });
});

// Register POST
router.post('/register', async (req, res) => {
  const { name, rollNumber, gender, year, password, password2 } = req.body;
  let errors = [];

  if (!name || !rollNumber || !gender || !year || !password || !password2) {
    errors.push({ msg: 'Please fill in all fields' });
  }
  if (password !== password2) errors.push({ msg: 'Passwords do not match' });
  if (password.length < 6) errors.push({ msg: 'Password must be at least 6 characters' });

  if (errors.length > 0) {
    return res.render('pages/register', { title: 'Register', errors, name, rollNumber, gender, year });
  }

  try {
    const existingUser = await User.findOne({ rollNumber: rollNumber.toUpperCase() });
    if (existingUser) {
      errors.push({ msg: 'Roll number already registered' });
      return res.render('pages/register', { title: 'Register', errors, name, rollNumber, gender, year });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({ name, rollNumber: rollNumber.toUpperCase(), gender, year, password: hashedPassword });
    await user.save();

    req.flash('success_msg', 'Registration successful! Please log in.');
    res.redirect('/login');
  } catch (err) {
    console.error(err);
    res.render('pages/register', { title: 'Register', errors: [{ msg: 'Server error' }] });
  }
});

// Login POST
router.post('/login', (req, res, next) => {
  passport.authenticate('local', {
    successRedirect: '/dashboard',
    failureRedirect: '/login',
    failureFlash: true
  })(req, res, next);
});

// Logout
router.get('/logout', (req, res) => {
  req.logout(err => {
    if (err) console.error(err);
    req.flash('success_msg', 'You have been logged out');
    res.redirect('/login');
  });
});

module.exports = router;
