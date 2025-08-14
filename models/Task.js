// models/Task.js
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  titre: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  priority: { type: String, enum: ['low','medium','high'], default: 'medium' },
  status: { type: String, enum: ['todo','in_progress','done'], default: 'todo' },
  assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: false },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  dueDate: { type: Date, required: false }
}, { timestamps: true });

// indexes pour améliorer filtres et tri
taskSchema.index({ status: 1 });
taskSchema.index({ priority: 1 });
taskSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Task', taskSchema);
