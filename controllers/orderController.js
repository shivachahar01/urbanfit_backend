const { readDb, writeDb } = require('../config/db');
const OrderModel = require('../models/Order');

// Connected Server-Sent Events clients for real-time Admin Notification Corner
const sseClients = new Set();

function broadcastNotification(notification) {
  const payload = `data: ${JSON.stringify(notification)}\n\n`;
  for (const client of sseClients) {
    try {
      client.write(payload);
    } catch (_) {
      sseClients.delete(client);
    }

  }
}

function broadcastOrderUpdate(order) {
  const payload = `data: ${JSON.stringify({
    type: 'ORDER_UPDATED',
    orderId: order.id,
    status: order.status,
    updatedAt: order.updatedAt
  })}\n\n`;

  for (const client of sseClients) {
    try {
      client.write(payload);
    } catch (_) {
      sseClients.delete(client);
    }
  }
}

exports.streamNotifications = (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  res.write(`data: ${JSON.stringify({ type: 'CONNECTED' })}\n\n`);
  sseClients.add(res);

  const keepAlive = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch (_) {
      clearInterval(keepAlive);
      sseClients.delete(res);
    }
  }, 25000);

  req.on('close', () => {
    clearInterval(keepAlive);
    sseClients.delete(res);
  });
};

exports.createOrder = (req, res) => {
  const {
    customerName,
    customerEmail,
    customerPhone,
    shippingAddress,
    paymentMethod,
    items
  } = req.body;

  if (!customerName || !customerPhone || !shippingAddress || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      message: 'Customer name, phone, shipping address, and at least one item are required.'
    });
  }

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );
  const shippingFee = subtotal >= 1499 ? 0 : 99;
  const total = subtotal + shippingFee;
  const orderNumber = `ORD-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-3)}`;

  const order = {
    id: orderNumber,
    userId: req.user ? req.user.id : 'guest',
    customerName: String(customerName).trim(),
    customerEmail: customerEmail ? String(customerEmail).trim() : '',
    customerPhone: String(customerPhone).trim(),
    shippingAddress:
      typeof shippingAddress === 'string'
        ? { street: shippingAddress, city: '', state: '', zip: '', country: 'India' }
        : shippingAddress,
    paymentMethod: paymentMethod || 'Cash on Delivery',
    items: items.map((i) => ({
      productId: i.productId,
      name: i.name,
      image: i.image || '',
      price: Number(i.price),
      size: i.size || 'M',
      color: i.color || 'Default',
      quantity: Number(i.quantity || 1)
    })),
    subtotal,
    shippingFee,
    total,
    status: 'Processing',
    statusHistory: [
      {
        status: 'Processing',
        changedAt: new Date().toISOString()
      }
    ],
    estimatedDeliveryAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString()
  };

  const formattedAddress =
    typeof shippingAddress === 'string'
      ? shippingAddress
      : [
          shippingAddress.street,
          shippingAddress.city,
          shippingAddress.state,
          shippingAddress.zip,
          shippingAddress.country
        ]
          .filter(Boolean)
          .join(', ');

  const itemsSummary = order.items
    .map((i) => `${i.quantity}x ${i.name} (${i.size}, ${i.color})`)
    .join(', ');

  const notification = {
    id: `notif_${Date.now()}`,
    type: 'NEW_ORDER',
    orderId: order.id,
    customerName: order.customerName,
    customerEmail: order.customerEmail,
    customerPhone: order.customerPhone,
    shippingAddress: formattedAddress,
    paymentMethod: order.paymentMethod,
    itemsSummary,
    items: order.items,
    total: order.total,
    status: order.status,
    read: false,
    createdAt: order.createdAt
  };

  OrderModel.createWithNotification(order, notification);
  broadcastNotification(notification);

  res.status(201).json(order);
};

exports.getMyOrders = (req, res) => {
  const orders = OrderModel.findByUser(req.user.id);
  res.json(orders);
};

exports.cancelMyOrder = (req, res) => {
  const order = OrderModel.findById(req.params.id);
  if (!order || order.userId !== req.user.id) {
    return res.status(404).json({ message: 'Order not found.' });
  }

  const currentStatus =
    order.status === 'Pending' ? 'Processing' : order.status;
  if (currentStatus !== 'Processing') {
    return res.status(400).json({
      message: 'Only processing orders can be cancelled.'
    });
  }

  const updated = OrderModel.updateStatus(order.id, 'Cancelled');
  broadcastOrderUpdate(updated);
  res.json(updated);
};

exports.getAllOrders = (req, res) => {
  res.json(OrderModel.findAll());
};

exports.updateOrderStatus = (req, res) => {
  const { status } = req.body;
  const validStatuses = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid order status.' });
  }
  const current = OrderModel.findById(req.params.id);
  if (!current) {
    return res.status(404).json({ message: 'Order not found.' });
  }

  const currentStatus = current.status === 'Pending' ? 'Processing' : current.status;
  const allowedTransitions = {
    Processing: ['Shipped', 'Cancelled'],
    Shipped: ['Delivered'],
    Delivered: [],
    Cancelled: ['Processing', 'Shipped']
  };

  if (
    currentStatus !== status &&
    !allowedTransitions[currentStatus]?.includes(status)
  ) {
    return res.status(400).json({
      message: `Cannot change order status from ${currentStatus} to ${status}.`
    });
  }

  const updated = OrderModel.updateStatus(req.params.id, status);
  if (!updated) {
    return res.status(404).json({ message: 'Order not found.' });
  }
  broadcastOrderUpdate(updated);
  res.json(updated);
};

exports.getNotifications = (req, res) => {
  const db = readDb();
  const notifications = db.notifications || [];
  const unreadCount = notifications.filter((n) => !n.read).length;
  res.json({ notifications, unreadCount });
};

exports.markNotificationRead = (req, res) => {
  const db = readDb();
  const notif = (db.notifications || []).find((n) => n.id === req.params.id);
  if (!notif) {
    return res.status(404).json({ message: 'Notification not found.' });
  }
  notif.read = true;
  writeDb(db);
  res.json(notif);
};

exports.markAllNotificationsRead = (req, res) => {
  const db = readDb();
  db.notifications = (db.notifications || []).map((n) => ({ ...n, read: true }));
  writeDb(db);
  res.json({ message: 'All notifications marked as read.' });
};
