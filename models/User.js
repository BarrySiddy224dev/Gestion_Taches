// models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  nom: { type: String, required: true, minlength: 2 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  motdepasse: { type: String, required: true, minlength: 6 },
  role: { type: String, enum: ['admin','user'], default: 'user' }
}, { timestamps: true });

// hash password before save
userSchema.pre('save', async function(next) {
  if (!this.isModified('motdepasse')) return next();
  const salt = await bcrypt.genSalt(10);
  this.motdepasse = await bcrypt.hash(this.motdepasse, salt);
  next();
});

// compare password
userSchema.methods.comparePassword = function(candidate) {
  return bcrypt.compare(candidate, this.motdepasse);
};

module.exports = mongoose.model('User', userSchema);
