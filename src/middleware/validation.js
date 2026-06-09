import Joi from 'joi';

const validateSchema = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };
};

const registerSchema = Joi.object({
  name: Joi.string().required().trim(),
  email: Joi.string().email().required().trim(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('admin', 'member').default('member'),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required().trim(),
  password: Joi.string().required(),
});

const projectSchema = Joi.object({
  name: Joi.string().required().trim(),
  description: Joi.string().trim().allow(''),
  members: Joi.array().items(Joi.string()),
});

const taskSchema = Joi.object({
  title: Joi.string().required().trim(),
  description: Joi.string().trim().allow(''),
  project: Joi.string().allow(''), // Made optional since projectId can come from URL params
  assignedTo: Joi.array().items(Joi.string()).allow(''),
  status: Joi.string().valid('todo', 'in_progress', 'done').default('todo'),
  priority: Joi.string().valid('low', 'medium', 'high').default('medium'),
  dueDate: Joi.date().allow(''),
});

const updateTaskSchema = Joi.object({
  title: Joi.string().trim(),
  description: Joi.string().trim().allow(''),
  assignedTo: Joi.array().items(Joi.string()).allow(''),
  status: Joi.string().valid('todo', 'in_progress', 'done'),
  priority: Joi.string().valid('low', 'medium', 'high'),
  dueDate: Joi.date().allow(''),
});

export {
  validateSchema,
  registerSchema,
  loginSchema,
  projectSchema,
  taskSchema,
  updateTaskSchema,
};
