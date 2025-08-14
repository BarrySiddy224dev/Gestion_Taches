// middlewares/authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
  // 1. read header
  const authHeader = req.header('Authorization');
  if (!authHeader) return res.status(401).json({ message: 'Authorization header required' });

  // 2. check format "Bearer token"
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ message: 'Invalid Authorization format' });
  }
  const token = parts[1];

  try {
    // 3. verify token
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // 4. attach user to request (fetch minimal details)
    const user = await User.findById(payload.id).select('-motdepasse');
    if (!user) return res.status(401).json({ message: 'User not found' });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
