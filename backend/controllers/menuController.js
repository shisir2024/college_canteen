const MenuItem = require('../models/MenuItem');
const Review = require('../models/Review');
const Order = require('../models/Order');

exports.getMenu = async (req, res) => {
  try {
    res.json(await MenuItem.find());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getItemById = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Menu item not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createMenuItem = async (req, res) => {
  try {
    res.status(201).json(await MenuItem.create(req.body));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteMenuItem = async (req, res) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const menuItemId = req.params.id;
    const userId = req.user._id;

    const allOrders = await Order.find({ userId });
    const hasOrdered = allOrders.some(
      o => o.status === 'completed' && (o.items || []).some(i => i.menuItem === menuItemId)
    );

    if (!hasOrdered)
      return res.status(403).json({ message: 'You can only review items you have previously ordered.' });

    const review = await Review.create({ user: userId, menuItem: menuItemId, rating, comment });

    const reviews = await Review.find({ menuItem: menuItemId });
    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    await MenuItem.findByIdAndUpdate(menuItemId, { rating: avgRating, reviews: reviews.length });

    res.status(201).json(review);
  } catch (error) {
    if (error.code === 11000)
      return res.status(400).json({ message: 'You have already reviewed this item' });
    res.status(500).json({ message: error.message });
  }
};

exports.getItemReviews = async (req, res) => {
  try {
    res.json(await Review.find({ menuItem: req.params.id }));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
