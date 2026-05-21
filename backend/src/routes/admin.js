const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin');
const auth = require('../middleware/auth');
const requireRole = require('../middleware/role');

router.use(auth);
router.use(requireRole('admin'));

router.get('/users', adminController.getUsers);
router.put('/users/:id/status', adminController.toggleUserStatus);
router.delete('/users/:id', adminController.deleteUser);
router.get('/tasks', adminController.getAllTasks);
router.delete('/tasks/:id', adminController.deleteAnyTask);
router.get('/logs', adminController.getLogs);
router.get('/stats', adminController.getStats);

module.exports = router;
