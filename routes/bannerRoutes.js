const express = require('express');
const router = express.Router();
const bannerController = require('../controllers/bannerController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', bannerController.getBanner);
router.put('/', protect, adminOnly, bannerController.updateBanner);

module.exports = router;
