const express = require('express');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/login', authController.login);
router.get('/profile', authController.getProfile);
router.post('/signup', authController.signup);
router.post('/signuplog', authController.userLogin);

module.exports = router;
