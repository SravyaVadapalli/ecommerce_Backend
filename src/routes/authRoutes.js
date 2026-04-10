const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getMe,
  updateProfile,
  logout
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const {
  userValidationRules,
  loginValidationRules,
  validateRequest
} = require('../middleware/validation');
const { authLimiter } = require('../middleware/rateLimiter');

router.post('/register', authLimiter, userValidationRules(), validateRequest, register);
router.post('/login', authLimiter, loginValidationRules(), validateRequest, login);
router.get('/me', protect, getMe);
router.put('/updateprofile', protect, updateProfile);
router.get('/logout', protect, logout);

module.exports = router;