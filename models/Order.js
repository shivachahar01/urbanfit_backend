const { readDb, writeDb } = require('../config/db');

const OrderModel = {
  findAll() {
    return readDb().orders;
  },
  findByUser(userId) {
    return readDb().orders.filter((o) => o.userId === userId);
  },
  findById(id) {
    return readDb().orders.find((o) => o.id === id) || null;
  },
  createWithNotification(order, notification) {
    const db = readDb();
    db.orders.unshift(order);
    db.notifications.unshift(notification);
    writeDb(db);
    return { order, notification };
  },
  updateStatus(id, status) {
    const db = readDb();
    const order = db.orders.find((o) => o.id === id);
    if (!order) return null;
    const now = new Date().toISOString();
    const history = Array.isArray(order.statusHistory) ? order.statusHistory : [];
    const previousStatus =
      order.status === 'Pending' ? 'Processing' : order.status || 'Processing';
    if (!history.length) {
      history.push({
        status: previousStatus,
        changedAt: order.createdAt || now
      });
    }
    if (history[history.length - 1].status !== status) {
      history.push({ status, changedAt: now });
    }
    order.status = status;
    order.statusHistory = history;
    order.updatedAt = now;
    const notif = db.notifications.find((n) => n.orderId === id);
    if (notif) notif.status = status;
    writeDb(db);
    return order;
  }
};

module.exports = OrderModel;
