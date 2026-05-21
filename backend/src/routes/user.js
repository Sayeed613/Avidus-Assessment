const express = require('express');
const router = express.Router();
const userController = require('../controllers/user');
const logController = require('../controllers/activityLog');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);
router.get('/logs', logController.getMyLogs);

module.exports = router;
