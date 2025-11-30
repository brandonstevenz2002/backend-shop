const service = require('../services/product.service');
const { handleController } = require('../utils/error');

const listCtrl = handleController(async (req, res) => {
  const products = await service.findAll();
  res.json(products);
});

const getCtrl = handleController(async (req, res) => {
  const product = await service.findOne(req.params.id);
  res.json(product);
});

module.exports = { listCtrl, getCtrl };
