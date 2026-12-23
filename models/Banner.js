const { readDb, writeDb } = require('../config/db');

const BannerModel = {
  get() {
    return readDb().banner;
  },
  update(updates) {
    const db = readDb();
    db.banner = {
      ...db.banner,
      ...updates,
      updatedAt: new Date().toISOString()
    };
    writeDb(db);
    return db.banner;
  }
};

module.exports = BannerModel;
