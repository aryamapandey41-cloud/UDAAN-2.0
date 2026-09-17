import { body, validationResult } from 'express-validator';

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({ field: err.path, message: err.msg })),
    });
  }
  next();
};

export const validateSignup = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username is required')
    .isLength({ min: 3 })
    .withMessage('Username must be at least 3 characters long'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 4 })
    .withMessage('Password must be at least 4 characters long'),
  handleValidationErrors,
];

export const validateLogin = [
  body('username').trim().notEmpty().withMessage('Username is required'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors,
];

export const validateQuery = [
  body('question').trim().notEmpty().withMessage('Question is required'),
  body('language').optional().isString(),
  handleValidationErrors,
];

export const validateEligibility = [
  body('income').trim().notEmpty().withMessage('Family annual income is required'),
  body().custom((value, { req }) => {
    if ((!req.body.girlAge || !String(req.body.girlAge).trim()) && (!req.body.girl_age || !String(req.body.girl_age).trim())) {
      throw new Error("Girl's age is required");
    }
    if ((!req.body.educationLevel || !String(req.body.educationLevel).trim()) && (!req.body.education_level || !String(req.body.education_level).trim())) {
      throw new Error("Education level is required");
    }
    return true;
  }),
  body('language').optional().isString(),
  handleValidationErrors,
];
