const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/customers', protect, adminOnly, customerController.getCustomers);
router.get('/stats', protect, adminOnly, customerController.getDashboardStats);

module.exports = router;
