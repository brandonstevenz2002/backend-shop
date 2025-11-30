const { pool } = require('../config/db');

async function listProducts() {
  const [rows] = await pool.execute('SELECT * FROM products ORDER BY created_at DESC');
  return rows;
}

async function getProductById(id) {
  const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);
  return rows[0] || null;
}

module.exports = { listProducts, getProductById };
