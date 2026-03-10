const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

// Sync user profile (called after signup)
router.post('/sync', authController.syncUser);

// Get authenticated user's profile
router.get('/profile', auth, authController.getUserDetails);

module.exports = router;
