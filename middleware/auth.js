import jwt from 'jsonwebtoken';
import User from '../db/models/user.js';

export const auth = async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).send('Token is required');
  }

  let payload;
  try {
    payload = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).send('Invalid or expired token');
  }

  req.userId = payload.userId;
  req.user = await User.findByPk(req.userId);

  if (!req.user || payload.mustChangePassword !== req.user.mustChangePassword) {
    return res.status(401).send('Please log in again');
  }
  next();
};

export const checkPasswordChange = (req, res, next) => {
  if (!req.user.mustChangePassword) return next();

  if (req.token) {
    return res.status(303).location('/change-password').json({
      message: 'Please change your password',
      token: req.token,
    });
  }

  res.status(403).send('Change your password first');
};

export const checkPassword = async (req, res, next) => {
  const { password } = req.body || {};

  if (typeof password !== 'string' || Buffer.byteLength(password) > 72 ||
      !(await req.user.checkPassword(password))) {
    return res.status(403).send('Incorrect password');
  }
  next();
};

export const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).send('Access denied');
  }
  next();
};
