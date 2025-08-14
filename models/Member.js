// models/Member.js
const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: false },
  phone: { type: String, required: false },
  poste: { type: String, required: false },
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

memberSchema.index({ nom: 'text' }); // recherche par nom
module.exports = mongoose.model('Member', memberSchema);
