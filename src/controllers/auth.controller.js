const { register, login } = require('../services/auth.service');
const { handleController } = require('../utils/error');

const registerCtrl = handleController(async (req, res) => {
  const { name, email, password } = req.body;
  const data = await register({ name, email, password });
  res.status(201).json(data);
});

const loginCtrl = handleController(async (req, res) => {
  const { email, password } = req.body;
  const data = await login({ email, password });
  res.json(data);
});

module.exports = { registerCtrl, loginCtrl };
