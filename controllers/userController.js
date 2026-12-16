import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'node:crypto';
import users from '../data/users.js';

const createToken = id => jwt.sign({ id }, process.env.JWT_SECRET, {
  expiresIn: process.env.JWT_EXPIRES_IN,
  jwtid: randomUUID(),
});

export const login = async (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = users.find(item => item.email === email.trim().toLowerCase());

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Wrong email or password' });
  }

  res.json({ token: createToken(user.id) });
};

export const updateEmail = (req, res) => {
  const { newEmail } = req.body || {};

  if (typeof newEmail !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail.trim())) {
    return res.status(400).json({ message: 'Invalid email' });
  }

  const email = newEmail.trim().toLowerCase();
  const user = req.user;
  const taken = users.some(item => item.email === email && item.id !== user.id);

  if (taken) {
    return res.status(409).json({ message: 'Email already registered' });
  }

  user.email = email;
  res.json({ id: user.id, username: user.username, email: user.email, role: user.role });
};

export const deleteAccount = (req, res) => {
  const index = users.findIndex(user => user.id === req.user.id);

  if (index === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  users.splice(index, 1);
  res.json({ message: 'Account deleted' });
};

export const updateRole = (req, res) => {
  const { userId, role } = req.body || {};

  if (!Number.isInteger(userId) || !['admin', 'user'].includes(role)) {
    return res.status(400).json({ message: 'Provide a numeric userId and role user or admin' });
  }

  const user = users.find(item => item.id === userId);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  user.role = role;
  res.json({ message: 'Role updated', id: user.id, role: user.role });
};

export const refreshToken = (req, res) => {
  res.json({ token: createToken(req.user.id) });
};
