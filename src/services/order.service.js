const { getOrCreateCart, getCartItems } = require('../models/cart.model');
const { createOrder, addOrderItem, getOrdersByUser } = require('../models/order.model');
const { pool } = require('../config/db');
const { AppError } = require('../utils/error');

async function checkout(userId) {
  const cart = await getOrCreateCart(userId);
  const items = await getCartItems(cart.id);
  if (!items.length) throw new AppError('El carrito está vacío', 400);

  const total = items.reduce((sum, it) => sum + Number(it.price) * it.quantity, 0);

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [orderResult] = await conn.execute(
      'INSERT INTO orders (user_id, total, status) VALUES (?, ?, "PENDING")',
      [userId, total]
    );
    const orderId = orderResult.insertId;

    for (const it of items) {
      await conn.execute(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, it.product_id, it.quantity, it.price]
      );
      // Reduce stock
      await conn.execute(
        'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
        [it.quantity, it.product_id, it.quantity]
      );
    }

    // Vaciar carrito
    await conn.execute('DELETE FROM cart_items WHERE cart_id = ?', [cart.id]);

    await conn.commit();
    return { orderId, total, status: 'PENDING' };
  } catch (e) {
    await conn.rollback();
    throw new AppError('No se pudo crear el pedido', 500);
  } finally {
    conn.release();
  }
}

async function myOrders(userId) {
  return await getOrdersByUser(userId);
}

module.exports = { checkout, myOrders };
