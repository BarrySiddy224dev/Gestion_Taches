const Joi = require('joi');

const registerSchema = Joi.object({
  nom: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  motdepasse: Joi.string().min(6).required(),
  role: Joi.string().valid('admin', 'user').optional() // facultatif côté client
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  motdepasse: Joi.string().required()
});

module.exports = {
  validateRegister: (req, res, next) => {
    const { error } = registerSchema.validate(req.body, { abortEarly: false });
    if (error) return res.status(400).json({ errors: error.details.map(d => d.message) });

    // Sécurité : si le role n’est pas fourni, mettre 'user' par défaut
    if (!req.body.role) req.body.role = 'user';

    next();
  },
  validateLogin: (req, res, next) => {
    const { error } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    next();
  }
};
