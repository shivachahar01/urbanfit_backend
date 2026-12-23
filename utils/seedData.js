const { readDb } = require('../config/db');

/**
 * Ensures the JSON database is initialized on server startup.
 */
function initializeDatabase() {
  const db = readDb();
  console.log(
    `[DB] Loaded store data: ${db.products.length} products, ${db.orders.length} orders, ${db.users.length} users.`
  );
  return db;
}

module.exports = { initializeDatabase };
