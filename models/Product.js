const { readDb, writeDb } = require('../config/db');

const ProductModel = {
  findAll() {
    return readDb().products;
  },
  findById(id) {
    return readDb().products.find((p) => p.id === id) || null;
  },
  create(product) {
    const db = readDb();
    db.products.unshift(product);
    writeDb(db);
    return product;
  },
  update(id, updates) {
    const db = readDb();
    const idx = db.products.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    db.products[idx] = { ...db.products[idx], ...updates, id };
    writeDb(db);
    return db.products[idx];
  },
  remove(id) {
    const db = readDb();
    const idx = db.products.findIndex((p) => p.id === id);
    if (idx === -1) return false;
    db.products.splice(idx, 1);
    writeDb(db);
    return true;
  }
};

module.exports = ProductModel;
