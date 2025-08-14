// controllers/taskController.js
const Task = require('../models/Task');

exports.createTask = async (req, res) => {
  try {
    const payload = { ...req.body, createdBy: req.user._id };
    const task = await Task.create(payload);
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Liste de tâches avec:
 * - pagination offset (page, limit)
 * - tri dynamique (sortBy, order)
 * - filtres: status, priority, assignee
 * - recherche texte sur titre/description (q)
 */
exports.getTasks = async (req, res) => {
  try {
    // pagination
    const page = Math.max(parseInt(req.query.page || '1'), 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit || '10'), 1), 100);
    const skip = (page - 1) * limit;

    // sorting
    const sortBy = req.query.sortBy || 'createdAt';
    const order = req.query.order === 'asc' ? 1 : -1;
    const sort = { [sortBy]: order, _id: -1 };

    // filters
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.assignee) filter.assignee = req.query.assignee;
    if (req.query.createdBy === 'me') filter.createdBy = req.user._id; // optional

    // text search
    if (req.query.q) {
      filter.$or = [
        { titre: { $regex: req.query.q, $options: 'i' } },
        { description: { $regex: req.query.q, $options: 'i' } }
      ];
    }

    const total = await Task.countDocuments(filter);
    const tasks = await Task.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .populate('assignee', 'nom poste')
      .populate('createdBy', 'nom email')
      .lean();

    res.json({ page, limit, total, totalPages: Math.ceil(total / limit), data: tasks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignee', 'nom poste').populate('createdBy', 'nom email');
    if (!task) return res.status(404).json({ message: 'Tâche non trouvée' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const t = await Task.findById(req.params.id);
    if (!t) return res.status(404).json({ message: 'Tâche non trouvée' });

    // optional: check ownership or role
    // if(t.createdBy.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });

    Object.assign(t, req.body);
    await t.save();
    res.json(t);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const t = await Task.findByIdAndDelete(req.params.id);
    if (!t) return res.status(404).json({ message: 'Tâche non trouvée' });
    res.json({ message: 'Tâche supprimée' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
