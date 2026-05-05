const express = require('express');
const { getMenu, getItemById, createMenuItem, updateMenuItem, deleteMenuItem, createReview, getItemReviews } = require('../controllers/menuController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.get('/', getMenu);
router.get('/:id', getItemById);
router.post('/', protect, authorize('admin'), createMenuItem);
router.put('/:id', protect, authorize('admin'), updateMenuItem);
router.delete('/:id', protect, authorize('admin'), deleteMenuItem);
router.post('/:id/reviews', protect, createReview);
router.get('/:id/reviews', getItemReviews);

module.exports = router;

