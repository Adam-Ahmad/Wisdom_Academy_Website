const { body, param, query, validationResult } = require('express-validator');

// Validation result handler
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

// Export the handler
exports.handleValidationErrors = handleValidationErrors;

// Registration validations
exports.validateRegistration = [
  body('firstName')
    .trim()
    .notEmpty().withMessage('First name is required')
    .isLength({ min: 2, max: 50 }).withMessage('First name must be 2-50 characters'),
  body('lastName')
    .trim()
    .notEmpty().withMessage('Last name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Last name must be 2-50 characters'),
  body('dob')
    .notEmpty().withMessage('Date of birth is required')
    .isISO8601().withMessage('Invalid date format')
    .custom((value) => {
      const age = new Date().getFullYear() - new Date(value).getFullYear();
      if (age < 6 || age > 21) {
        throw new Error('Player must be between 6 and 21 years old');
      }
      return true;
    }),
  body('parentEmail')
    .trim()
    .notEmpty().withMessage('Parent email is required')
    .isEmail().withMessage('Invalid email format')
    .normalizeEmail(),
  body('phone')
    .optional()
    .trim()
    .matches(/^\+?[\d\s-()]{10,}$/).withMessage('Invalid phone number format'),
  body('ageGroup')
    .optional()
    .isIn(['U8', 'U10', 'U12', 'U15', 'U16', 'U18', 'Senior']).withMessage('Invalid age group'),
  body('medicalNotes')
    .optional()
    .trim()
    .isLength({ max: 1000 }).withMessage('Medical notes must be under 1000 characters'),
  handleValidationErrors
];

// Login validations
exports.validateLogin = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email format')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  handleValidationErrors
];

// ID param validation
exports.validateId = [
  param('id')
    .notEmpty().withMessage('ID is required')
    .matches(/^[0-9a-fA-F]{24}$/).withMessage('Invalid MongoDB ID format'),
  handleValidationErrors
];

// Pagination query validation
exports.validatePagination = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  handleValidationErrors
];

// News validation
exports.validateNews = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ min: 5, max: 200 }).withMessage('Title must be 5-200 characters'),
  body('content')
    .trim()
    .notEmpty().withMessage('Content is required')
    .isLength({ min: 50 }).withMessage('Content must be at least 50 characters'),
  body('excerpt')
    .optional()
    .trim()
    .isLength({ max: 300 }).withMessage('Excerpt must be under 300 characters'),
  body('category')
    .optional()
    .isIn(['match', 'announcement', 'academy', 'press']).withMessage('Invalid category'),
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived']).withMessage('Invalid status'),
  body('publishDate')
    .optional()
    .isISO8601().withMessage('Invalid date format'),
  handleValidationErrors
];

// Event validation
exports.validateEvent = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ min: 3, max: 150 }).withMessage('Title must be 3-150 characters'),
  body('date')
    .notEmpty().withMessage('Event date is required')
    .isISO8601().withMessage('Invalid date format'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 }).withMessage('Description must be under 1000 characters'),
  body('location')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Location must be under 200 characters'),
  body('type')
    .optional()
    .isIn(['tournament', 'training', 'camp', 'social']).withMessage('Invalid event type'),
  handleValidationErrors
];