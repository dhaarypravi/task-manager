const Joi = require('joi');

// Validation for user registration
const registerValidation = (data) => {
    const schema = Joi.object({
        username: Joi.string()
            .min(3)
            .max(30)
            .required()
            .pattern(/^[a-zA-Z0-9_]+$/)
            .message('Username can only contain letters, numbers and underscores'),
        
        email: Joi.string()
            .email()
            .required()
            .lowercase(),
        
        password: Joi.string()
            .min(6)
            .required(),
        
        role: Joi.string()
            .valid('user', 'admin')
            .default('user')
    });

    return schema.validate(data);
};

// Validation for user login
const loginValidation = (data) => {
    const schema = Joi.object({
        email: Joi.string()
            .email()
            .required(),
        
        password: Joi.string()
            .required()
    });

    return schema.validate(data);
};

module.exports = {
    registerValidation,
    loginValidation
};