const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, optionalAuth, adminOnly } = require('../middleware/authMiddleware');

router.post('/', optionalAuth, orderController.createOrder);
router.get('/my', protect, orderController.getMyOrders);
router.put('/my/:id/cancel', protect, orderController.cancelMyOrder);
router.get('/', protect, adminOnly, orderController.getAllOrders);
router.put('/:id/status', protect, adminOnly, orderController.updateOrderStatus);

// Admin Notification Corner endpoints
router.get('/notifications/all', protect, adminOnly, orderController.getNotifications);
router.get('/notifications/stream', protect, adminOnly, orderController.streamNotifications);
router.put('/notifications/read-all', protect, adminOnly, orderController.markAllNotificationsRead);
router.put('/notifications/:id/read', protect, adminOnly, orderController.markNotificationRead);

module.exports = router;
