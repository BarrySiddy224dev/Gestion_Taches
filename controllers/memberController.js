// controllers/memberController.js
const Member = require('../models/Member');

exports.createMember = async (req, res) => {
  try {
    const payload = { ...req.body, addedBy: req.user._id };
    const member = await Member.create(payload);
    res.status(201).json(member);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMembers = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page || '1'), 1);
    const limit = Math.min(parseInt(req.query.limit || '10'), 100);
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.q) filter.$text = { $search: req.query.q };

    const total = await Member.countDocuments(filter);
    const members = await Member.find(filter).skip(skip).limit(limit).lean();
    res.json({ page, limit, total, totalPages: Math.ceil(total / limit), data: members });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateMember = async (req, res) => {
  try {
    const m = await Member.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!m) return res.status(404).json({ message: 'Membre non trouvé' });
    res.json(m);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteMember = async (req, res) => {
  try {
    const m = await Member.findByIdAndDelete(req.params.id);
    if (!m) return res.status(404).json({ message: 'Membre non trouvé' });
    res.json({ message: 'Membre supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
