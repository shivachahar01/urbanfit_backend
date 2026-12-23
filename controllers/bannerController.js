const BannerModel = require('../models/Banner');

exports.getBanner = (req, res) => {
  res.json(BannerModel.get());
};

exports.updateBanner = (req, res) => {
  const allowedFields = [
    'badge',
    'title',
    'subtitle',
    'ctaText',
    'ctaLink',
    'image',
    'announcementText',
    'spotlightLeftTitle',
    'spotlightLeftSubtitle',
    'spotlightLeftImage',
    'spotlightLeftLink',
    'spotlightRightTitle',
    'spotlightRightSubtitle',
    'spotlightRightImage',
    'spotlightRightLink'
  ];

  const updates = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = String(req.body[field]).trim();
    }
  }

  const updated = BannerModel.update(updates);
  res.json(updated);
};
