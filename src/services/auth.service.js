const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { env } = require('../config/env');
const { createUser, findUserByEmail } = require('../models/user.model');
const { AppError } = require('../utils/error');

async function register({ name, email, password }) {
  const existing = await findUserByEmail(email);
  if (existing) throw new AppError('Correo ya registrado', 409);
  const password_hash = await bcrypt.hash(password, 10);
  const user = await createUser({ name, email, password_hash });
  const token = jwt.sign({ id: user.id, email }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
  return { user, token };
}

async function login({ email, password }) {
  const user = await findUserByEmail(email);
  if (!user) throw new AppError('Credenciales inválidas', 401);
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) throw new AppError('Credenciales inválidas', 401);
  const token = jwt.sign({ id: user.id, email }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
  return { user: { id: user.id, name: user.name, email: user.email }, token };
}

module.exports = { register, login };
