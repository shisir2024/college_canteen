const User = require('../models/User');
const Order = require('../models/Order');

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.role === 'admin') return res.status(400).json({ message: 'Cannot delete admin' });
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getReports = async (req, res) => {
  try {
    const allOrders = await Order.find({});

    const totalOrders = allOrders.length;
    const totalRevenue = allOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

    const statusMap = {};
    allOrders.forEach(o => { statusMap[o.status] = (statusMap[o.status] || 0) + 1; });
    const ordersByStatus = Object.entries(statusMap).map(([_id, count]) => ({ _id, count }));

    const dayMap = {};
    allOrders.forEach(o => {
      const day = o.createdAt.toISOString().split('T')[0];
      if (!dayMap[day]) dayMap[day] = { revenue: 0, count: 0 };
      dayMap[day].revenue += o.totalAmount || 0;
      dayMap[day].count += 1;
    });
    const dailyRevenue = Object.entries(dayMap).map(([_id, v]) => ({ _id, ...v })).sort((a, b) => a._id.localeCompare(b._id));

    const itemMap = {};
    allOrders.filter(o => o.status !== 'cancelled').forEach(o => {
      (o.items || []).forEach(item => {
        if (!itemMap[item.name]) itemMap[item.name] = { totalSold: 0, revenue: 0 };
        itemMap[item.name].totalSold += item.quantity || 0;
        itemMap[item.name].revenue += (item.price || 0) * (item.quantity || 0);
      });
    });
    const topItems = Object.entries(itemMap)
      .map(([name, v]) => ({ name, ...v }))
      .sort((a, b) => b.totalSold - a.totalSold)
      .slice(0, 5);

    res.json({ totalOrders, totalRevenue, ordersByStatus, dailyRevenue, topItems });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
