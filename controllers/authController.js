// controllers/authController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const createToken = (userId) => jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '24h' });

exports.register = async (req, res) => {
  try {
    const { nom, email, motdepasse, role } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email déjà utilisé' });

    const user = new User({ nom, email, motdepasse, role });
    await user.save();

    const token = createToken(user._id);
    res.status(201).json({ user: { id: user._id, nom: user.nom, email: user.email, role: user.role }, token });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Duplicate key error' });
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, motdepasse } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Identifiants invalides' });

    const ok = await user.comparePassword(motdepasse);
    if (!ok) return res.status(400).json({ message: 'Identifiants invalides' });

    const token = createToken(user._id);
    res.json({ user: { id: user._id, nom: user.nom, email: user.email }, token });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
