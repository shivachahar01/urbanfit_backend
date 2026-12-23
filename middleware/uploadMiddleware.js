const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadImagesDir = path.join(__dirname, '..', '..', 'frontend', 'assets', 'images', 'uploads');
const uploadBannersDir = path.join(__dirname, '..', '..', 'frontend', 'assets', 'banners');

[uploadImagesDir, uploadBannersDir].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const storage = multer.diskStorage({
  destination(req, file, cb) {
    const target = req.query.type === 'banner' ? uploadBannersDir : uploadImagesDir;
    cb(null, target);
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname || '.jpg').toLowerCase() || '.jpg';
    const base = path
      .basename(file.originalname || 'image', ext)
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 40);
    cb(null, `${base}-${Date.now()}${ext}`);
  }
});

function fileFilter(req, file, cb) {
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only image files (JPG, PNG, WEBP, GIF, SVG) are allowed.'));
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

module.exports = { upload };
