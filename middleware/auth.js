import jwt from 'jsonwebtoken';
import users from '../data/users.js';

export const authenticateJWT = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token is required' });
  }

  try {
    const token = header.slice(7);
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = users.find(user => user.id === payload.id);
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }

  if (!req.user) {
    return res.status(404).json({ message: 'User not found' });
  }

  next();
};

export const authorizeRole = role => (req, res, next) => {
  if (req.user.role !== role) {
    return res.status(403).json({ message: 'Access denied' });
  }

  next();
};
