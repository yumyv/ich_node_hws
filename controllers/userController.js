import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../db/models/user.js';

const normalizeEmail = email => typeof email === 'string' ? email.trim().toLowerCase() : '';

const validPassword = password =>
  typeof password === 'string' && password.length >= 6 && Buffer.byteLength(password) <= 72;

export const register = async (req, res) => {
  const { username, email, password } = req.body || {};
  const cleanEmail = normalizeEmail(email);

  if (typeof username !== 'string' || !username.trim() || !cleanEmail || !validPassword(password)) {
    return res.status(400).send('Enter username, email and a password of at least 6 characters (max 72 bytes)');
  }

  const existingUser = await User.findOne({ where: { email: cleanEmail } });
  if (existingUser) {
    return res.status(409).send('Email already registered');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username: username.trim(), email: cleanEmail, passwordHash });

  res.status(201).json({ id: user.id, username: user.username, email: user.email });
};

export const login = async (req, res, next) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ where: { email: normalizeEmail(email) } });

  if (!user || !validPassword(password) || !(await user.checkPassword(password))) {
    return res.status(401).send('Wrong email or password');
  }

  req.user = user;
  req.token = jwt.sign(
    { userId: user.id, mustChangePassword: user.mustChangePassword },
    process.env.JWT_SECRET,
    { expiresIn: user.mustChangePassword ? '10m' : process.env.JWT_EXPIRES_IN }
  );
  next();
};

export const loginSuccess = (req, res) => {
  res.json({ message: 'Login successful', token: req.token });
};

export const passwordPage = (req, res) => {
  res.send('Please change your password');
};

export const changePassword = async (req, res) => {
  const { newPassword, password } = req.body || {};
  const user = req.user;

  if (!validPassword(newPassword)) {
    return res.status(400).send('Use at least 6 characters and at most 72 bytes');
  }

  if (!user.mustChangePassword && (!validPassword(password) || !(await user.checkPassword(password)))) {
    return res.status(403).send('Enter your current password');
  }

  if (await user.checkPassword(newPassword)) {
    return res.status(400).send('Choose a different password');
  }

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  user.mustChangePassword = false;
  await user.save();
  res.send('Password changed. Please log in again');
};

export const changeEmail = async (req, res) => {
  const email = normalizeEmail(req.body.newEmail);
  if (!email) {
    return res.status(400).send('New email is required');
  }

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    return res.status(409).send('Email already registered');
  }

  await req.user.update({ email });
  res.send('Email changed');
};

export const deleteAccount = async (req, res) => {
  await req.user.destroy();
  res.send('Account deleted');
};

export const adminPage = (req, res) => {
  res.send('Welcome, admin!');
};
