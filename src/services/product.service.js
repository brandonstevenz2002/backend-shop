const { listProducts, getProductById } = require('../models/product.model');
const { AppError } = require('../utils/error');

async function findAll() {
  return await listProducts();
}

async function findOne(id) {
  const product = await getProductById(id);
  if (!product) throw new AppError('Producto no encontrado', 404);
  return product;
}

module.exports = { findAll, findOne };
