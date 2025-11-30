const { pool } = require('../config/db');

async function getOrCreateCart(userId) {
  const [rows] = await pool.execute('SELECT * FROM carts WHERE user_id = ?', [userId]);
  if (rows.length) return rows[0];
  const [r] = await pool.execute('INSERT INTO carts (user_id) VALUES (?)', [userId]);
  return { id: r.insertId, user_id: userId };
}

async function getCartItems(cartId) {
  const [rows] = await pool.execute(
    `SELECT ci.id, ci.quantity, p.id AS product_id, p.name, p.price
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.cart_id = ?`,
    [cartId]
  );
  return rows;
}

async function addOrUpdateItem(cartId, productId, quantity) {
  const [existing] = await pool.execute(
    'SELECT * FROM cart_items WHERE cart_id = ? AND product_id = ?',
    [cartId, productId]
  );
  if (existing.length) {
    await pool.execute(
      'UPDATE cart_items SET quantity = ? WHERE id = ?',
      [quantity, existing[0].id]
    );
    return existing[0].id;
  } else {
    const [r] = await pool.execute(
      'INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?)',
      [cartId, productId, quantity]
    );
    return r.insertId;
  }
}

async function removeItem(cartId, productId) {
  await pool.execute(
    'DELETE FROM cart_items WHERE cart_id = ? AND product_id = ?',
    [cartId, productId]
  );
}

module.exports = { getOrCreateCart, getCartItems, addOrUpdateItem, removeItem };
