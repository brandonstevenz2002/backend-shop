const { getOrCreateCart, getCartItems, addOrUpdateItem, removeItem } = require('../models/cart.model');
const { getProductById } = require('../models/product.model');
const { AppError } = require('../utils/error');

async function getCart(userId) {
  const cart = await getOrCreateCart(userId);
  const items = await getCartItems(cart.id);
  const total = items.reduce((sum, it) => sum + Number(it.price) * it.quantity, 0);
  return { cartId: cart.id, items, total };
}

async function setItem(userId, productId, quantity) {
  if (quantity <= 0) throw new AppError('Cantidad debe ser mayor a cero', 400);
  const product = await getProductById(productId);
  if (!product) throw new AppError('Producto no existe', 404);
  if (quantity > product.stock) throw new AppError('Stock insuficiente', 400);
  const cart = await getOrCreateCart(userId);
  await addOrUpdateItem(cart.id, productId, quantity);
  return await getCart(userId);
}

async function removeItemFromCart(userId, productId) {
  const cart = await getOrCreateCart(userId);
  await removeItem(cart.id, productId);
  return await getCart(userId);
}

module.exports = { getCart, setItem, removeItemFromCart };
