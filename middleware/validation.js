const Joi = require('joi');

// User registration validation schema
const userRegistrationSchema = Joi.object({
  fullName: Joi.string()
    .min(3)
    .max(50)
    .pattern(/^[a-zA-Z\s]+$/)
    .required()
    .messages({
      'string.pattern.base': 'Full name can only contain letters and spaces',
      'string.min': 'Full name must be at least 3 characters',
      'string.max': 'Full name cannot exceed 50 characters',
      'any.required': 'Full name is required'
    }),
  
  username: Joi.string()
    .min(5)
    .max(20)
    .pattern(/^[a-zA-Z0-9_]+$/)
    .required()
    .messages({
      'string.pattern.base': 'Username can only contain letters, numbers, and underscores',
      'string.min': 'Username must be at least 5 characters',
      'string.max': 'Username cannot exceed 20 characters',
      'any.required': 'Username is required'
    }),
  
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please enter a valid email address',
      'any.required': 'Email is required'
    }),
  
  password: Joi.string()
    .min(6)
    .pattern(/^(?=.*[0-9])(?=.*[!@#$%^&*])/)
    .required()
    .messages({
      'string.pattern.base': 'Password must contain at least one number and one special character',
      'string.min': 'Password must be at least 6 characters',
      'any.required': 'Password is required'
    }),
  
  phoneNumber: Joi.string()
    .pattern(/^\d{10}$/)
    .required()
    .messages({
      'string.pattern.base': 'Phone number must be exactly 10 digits',
      'any.required': 'Phone number is required'
    }),
  
  dateOfBirth: Joi.date()
    .max('now')
    .required()
    .custom((value, helpers) => {
      const today = new Date();
      const birthDate = new Date(value);
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      let calculatedAge = age;
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
      }
      
      if (calculatedAge < 18) {
        return helpers.error('custom.ageLimit');
      }
      
      return value;
    })
    .messages({
      'date.max': 'Date of birth cannot be in the future',
      'custom.ageLimit': 'User must be at least 18 years old',
      'any.required': 'Date of birth is required'
    }),
  
  gender: Joi.string()
    .valid('male', 'female', 'other')
    .required()
    .messages({
      'any.only': 'Gender must be male, female, or other',
      'any.required': 'Gender is required'
    }),
  
  address: Joi.string()
    .max(200)
    .allow('')
    .messages({
      'string.max': 'Address cannot exceed 200 characters'
    }),
  
  status: Joi.string()
    .valid('active', 'inactive')
    .default('active')
    .messages({
      'any.only': 'Status must be active or inactive'
    })
});

// User update validation schema (all fields optional except id)
const userUpdateSchema = Joi.object({
  fullName: Joi.string()
    .min(3)
    .max(50)
    .pattern(/^[a-zA-Z\s]+$/),
  
  username: Joi.string()
    .min(5)
    .max(20)
    .pattern(/^[a-zA-Z0-9_]+$/),
  
  email: Joi.string()
    .email(),
  
  phoneNumber: Joi.string()
    .pattern(/^\d{10}$/),
  
  dateOfBirth: Joi.date()
    .max('now')
    .custom((value, helpers) => {
      const today = new Date();
      const birthDate = new Date(value);
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      let calculatedAge = age;
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
      }
      
      if (calculatedAge < 18) {
        return helpers.error('custom.ageLimit');
      }
      
      return value;
    }),
  
  gender: Joi.string()
    .valid('male', 'female', 'other'),
  
  address: Joi.string()
    .max(200)
    .allow(''),
  
  status: Joi.string()
    .valid('active', 'inactive')
});

// Status update validation schema
const statusUpdateSchema = Joi.object({
  status: Joi.string()
    .valid('active', 'inactive')
    .required()
    .messages({
      'any.only': 'Status must be active or inactive',
      'any.required': 'Status is required'
    })
});

// Validation middleware
const validateUserRegistration = (req, res, next) => {
  const { error } = userRegistrationSchema.validate(req.body, { abortEarly: false });
  
  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path[0],
      message: detail.message
    }));
    
    return res.status(400).json({
      message: 'Validation failed',
      errors
    });
  }
  
  next();
};

const validateUserUpdate = (req, res, next) => {
  const { error } = userUpdateSchema.validate(req.body, { abortEarly: false });
  
  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path[0],
      message: detail.message
    }));
    
    return res.status(400).json({
      message: 'Validation failed',
      errors
    });
  }
  
  next();
};

const validateStatusUpdate = (req, res, next) => {
  const { error } = statusUpdateSchema.validate(req.body);
  
  if (error) {
    return res.status(400).json({
      message: 'Validation failed',
      error: error.details[0].message
    });
  }
  
  next();
};

module.exports = {
  validateUserRegistration,
  validateUserUpdate,
  validateStatusUpdate
};