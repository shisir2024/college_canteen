const Order = require('../models/Order');
const Notification = require('../models/Notification');
const User = require('../models/User');

async function populateUser(order) {
  if (!order) return null;
  const user = await User.findById(order.userId);
  return { ...order, userId: user ? { _id: user._id, name: user.name, email: user.email } : order.userId };
}

exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create({
      userId: req.user._id,
      items: req.body.items,
      totalAmount: req.body.totalAmount,
      paymentMethod: req.body.paymentMethod || 'cash',
      paymentStatus: req.body.paymentStatus || 'pending'
    });

    const populated = await populateUser(order);
    req.app.get('io').emit('newOrder', populated);
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const all = await Order.find({ userId: req.user._id });
    const total = all.length;
    const orders = all.slice((page - 1) * limit, page * limit);

    res.json({ orders, totalPages: Math.ceil(total / limit), currentPage: page });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const { status } = req.query;

    const filter = {};
    if (status && status !== 'all') filter.status = status;

    const all = await Order.find(filter);
    const total = all.length;
    const orders = await Promise.all(
      all.slice((page - 1) * limit, page * limit).map(populateUser)
    );

    res.json({ orders, totalPages: Math.ceil(total / limit), currentPage: page });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const update = { status: req.body.status };
    if (req.body.status === 'preparing') update.preparationStartTime = new Date();

    const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });

    await Notification.create({
      userId: order.userId,
      message: `Your order #${order._id.slice(-6)} status updated to: ${req.body.status}`,
      type: 'order_update',
      orderId: order._id
    });

    const populated = await populateUser(order);
    req.app.get('io').emit('orderStatusUpdate', populated);
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.userId !== req.user._id)
      return res.status(403).json({ message: 'Not authorized' });
    if (order.status !== 'pending')
      return res.status(400).json({ message: 'Only pending orders can be cancelled' });

    order.status = 'cancelled';
    await order.save();
    req.app.get('io').emit('orderStatusUpdate', order);
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
