const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const {
  sendEmail,
  welcomeEmailTemplate,
  resetPasswordEmailTemplate,
} = require('../config/email');

// ── Helper: sign JWT ───────────────────────────────────────────
const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });

// ── Helper: build & send token response ───────────────────────
const sendTokenResponse = (user, statusCode, message, res) => {
  const token = signToken(user._id);
  res.status(statusCode).json({
    success: true,
    message,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    },
  });
};

// ──────────────────────────────────────────────────────────────
// @route   POST /api/auth/register
// @desc    Register new user + send welcome email
// @access  Public
// ──────────────────────────────────────────────────────────────
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ success: false, message: 'Please provide name, email, and password.' });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ success: false, message: 'An account with this email already exists.' });

    // Password is hashed in the model's pre-save hook
    const user = await User.create({ name, email, password });

    // Send welcome email (non-blocking — won't fail the request)
    try {
      await sendEmail({
        to: user.email,
        subject: 'Welcome to MERN Auth! 🎉',
        html: welcomeEmailTemplate(user.name),
      });
    } catch (emailErr) {
      console.error('⚠️  Welcome email error:', emailErr.message);
    }

    sendTokenResponse(user, 201, 'Account created! Welcome email sent.', res);
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

// ──────────────────────────────────────────────────────────────
// @route   POST /api/auth/login
// @desc    Login and return JWT
// @access  Public
// ──────────────────────────────────────────────────────────────
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });

    // select:false on password — must explicitly include it
    const user = await User.findOne({ email }).select('+password');
    if (!user)
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });

    const isMatch = await user.matchPassword(password);
    if (!isMatch)
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });

    sendTokenResponse(user, 200, 'Login successful!', res);
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

// ──────────────────────────────────────────────────────────────
// @route   POST /api/auth/forgot-password
// @desc    Send password reset email
// @access  Public
// ──────────────────────────────────────────────────────────────
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    // Same response whether email exists or not (prevents email enumeration)
    if (!user)
      return res.json({ success: true, message: 'If that email is registered, a reset link has been sent.' });

    const resetToken = user.getResetPasswordToken();
    await user.save({ validateBeforeSave: false });

    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    try {
      await sendEmail({
        to: user.email,
        subject: 'Password Reset Request',
        html: resetPasswordEmailTemplate(user.name, resetUrl),
      });
      res.json({ success: true, message: 'Password reset email sent! Check your inbox.' });
    } catch (emailErr) {
      // Email failed — clear the token so user can try again
      user.resetPasswordToken = undefined;
      user.resetPasswordExpire = undefined;
      await user.save({ validateBeforeSave: false });
      res.status(500).json({ success: false, message: 'Email could not be sent. Please try again.' });
    }
  } catch (err) {
    console.error('Forgot password error:', err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

// ──────────────────────────────────────────────────────────────
// @route   PUT /api/auth/reset-password/:token
// @desc    Reset password using email token
// @access  Public
// ──────────────────────────────────────────────────────────────
exports.resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password || password.length < 6)
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });

    // Hash the raw URL token to match what's stored in DB
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() }, // must not be expired
    });

    if (!user)
      return res.status(400).json({ success: false, message: 'Reset link is invalid or has expired.' });

    // Set new password; clear reset fields; pre-save hook will hash it
    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    // Auto-login after successful reset
    sendTokenResponse(user, 200, 'Password reset successful!', res);
  } catch (err) {
    console.error('Reset password error:', err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

// ──────────────────────────────────────────────────────────────
// @route   GET /api/auth/me
// @desc    Get current logged-in user profile
// @access  Private (JWT required)
// ──────────────────────────────────────────────────────────────
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};
