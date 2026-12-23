const { readDb } = require('../config/db');

exports.getCustomers = (req, res) => {
  const db = readDb();
  const customers = db.users
    .filter((u) => u.role !== 'admin')
    .map((u) => {
      const userOrders = db.orders.filter(
        (o) => o.userId === u.id || (o.customerEmail && o.customerEmail.toLowerCase() === u.email.toLowerCase())
      );
      const totalSpent = userOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
      return {
        id: u.id,
        name: u.name,
        email: u.email,
        phone: u.phone || '-',
        address: u.address || '-',
        ordersCount: userOrders.length,
        totalSpent,
        createdAt: u.createdAt
      };
    });

  res.json(customers);
};

exports.getDashboardStats = (req, res) => {
  const db = readDb();
  const totalRevenue = db.orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + Number(o.total || 0), 0);
  const unreadNotifications = (db.notifications || []).filter((n) => !n.read).length;

  res.json({
    totalRevenue,
    totalOrders: db.orders.length,
    totalProducts: db.products.length,
    totalCustomers: db.users.filter((u) => u.role !== 'admin').length,
    unreadNotifications,
    recentOrders: db.orders.slice(0, 6)
  });
};
