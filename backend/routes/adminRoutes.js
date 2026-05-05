const express = require('express');
const { getUsers, deleteUser, getReports } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.get('/users', protect, authorize('admin'), getUsers);
router.delete('/users/:id', protect, authorize('admin'), deleteUser);
router.get('/reports', protect, authorize('admin'), getReports);

module.exports = router;
