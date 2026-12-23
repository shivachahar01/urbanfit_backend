const { readDb, writeDb } = require('../config/db');

const UserModel = {
  findAll() {
    return readDb().users;
  },
  findByEmail(email) {
    return readDb().users.find((u) => u.email.toLowerCase() === String(email).toLowerCase()) || null;
  },
  findById(id) {
    return readDb().users.find((u) => u.id === id) || null;
  },
  create(user) {
    const db = readDb();
    db.users.push(user);
    writeDb(db);
    return user;
  },
  update(id, updates) {
    const db = readDb();
    const idx = db.users.findIndex((u) => u.id === id);
    if (idx === -1) return null;
    db.users[idx] = { ...db.users[idx], ...updates, id };
    writeDb(db);
    return db.users[idx];
  }
};

module.exports = UserModel;
