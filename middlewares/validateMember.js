// middlewares/validateMember.js
const Joi = require('joi');

const schema = Joi.object({
  nom: Joi.string().min(2).required(),
  email: Joi.string().email().optional().allow(null,''),
  phone: Joi.string().optional().allow(null,''),
  poste: Joi.string().optional().allow(null,'')
});

module.exports = (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (error) return res.status(400).json({ errors: error.details.map(d => d.message) });
  req.body = value;
  next();
};
