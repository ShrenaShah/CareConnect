const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const upload = require('../config/multer');
const { getProfile, updateProfile, getUserProfileById } = require('../controllers/userController');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, upload.single('avatar'), updateProfile);
router.get('/profile/:id', getUserProfileById);

module.exports = router;
