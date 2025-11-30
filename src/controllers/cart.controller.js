const service = require('../services/cart.service');
const { handleController } = require('../utils/error');

const getCartCtrl = handleController(async (req, res) => {
  const data = await service.getCart(req.user.id);
  res.json(data);
});

const setItemCtrl = handleController(async (req, res) => {
  const { productId, quantity } = req.body;
  const data = await service.setItem(req.user.id, Number(productId), Number(quantity));
  res.json(data);
});

const removeItemCtrl = handleController(async (req, res) => {
  const { productId } = req.params;
  const data = await service.removeItemFromCart(req.user.id, Number(productId));
  res.json(data);
});

module.exports = { getCartCtrl, setItemCtrl, removeItemCtrl };
