const service = require('../services/order.service');
const { handleController } = require('../utils/error');

const checkoutCtrl = handleController(async (req, res) => {
  const data = await service.checkout(req.user.id);
  res.status(201).json(data);
});

const myOrdersCtrl = handleController(async (req, res) => {
  const data = await service.myOrders(req.user.id);
  res.json(data);
});

module.exports = { checkoutCtrl, myOrdersCtrl };
