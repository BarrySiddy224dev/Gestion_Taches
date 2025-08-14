// middlewares/validateTask.js
const Joi = require('joi');
const schema = Joi.object({
  titre: Joi.string().min(2).required(),
  description: Joi.string().optional().allow(''),
  priority: Joi.string().valid('low','medium','high').optional(),
  status: Joi.string().valid('todo','in_progress','done').optional(),
  assignee: Joi.string().optional().allow(null,''),
  dueDate: Joi.date().optional().allow(null)
});

module.exports = (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (error) return res.status(400).json({ errors: error.details.map(d => d.message) });
  req.body = value;
  next();
};
