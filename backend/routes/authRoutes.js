// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// Login
router.post('/signin', login);

// Signup
router.post('/signup', register);

module.exports = router;
  
