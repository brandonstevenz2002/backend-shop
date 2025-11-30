const { pool } = require('../config/db');

async function createOrder(userId, total) {
  const [r] = await pool.execute(
    'INSERT INTO orders (user_id, total, status) VALUES (?, ?, "PENDING")',
    [userId, total]
  );
  return r.insertId;
}

async function addOrderItem(orderId, productId, quantity, price) {
  await pool.execute(
    'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
    [orderId, productId, quantity, price]
  );
}

async function getOrdersByUser(userId) {
  const [rows] = await pool.execute('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [userId]);
  return rows;
}

module.exports = { createOrder, addOrderItem, getOrdersByUser };
