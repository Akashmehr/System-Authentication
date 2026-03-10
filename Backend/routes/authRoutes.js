const express = require('express');
const router  = express.Router();

const {
  register,
  login,
  forgotPassword,
  resetPassword,
  getMe,
} = require('../controllers/authController');

const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/register',          register);
router.post('/login',             login);
router.post('/forgot-password',   forgotPassword);
router.put( '/reset-password/:token', resetPassword);

// Protected route (JWT required)
router.get('/me', protect, getMe);

module.exports = router;
