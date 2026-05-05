const express = require('express');
const { createOrder, getUserOrders, getAllOrders, updateOrderStatus, cancelOrder } = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, createOrder);
router.get('/user', protect, getUserOrders);
router.get('/', protect, authorize('staff', 'admin'), getAllOrders);
router.patch('/:id/status', protect, authorize('staff', 'admin'), updateOrderStatus);
router.patch('/:id/cancel', protect, cancelOrder);

module.exports = router;
