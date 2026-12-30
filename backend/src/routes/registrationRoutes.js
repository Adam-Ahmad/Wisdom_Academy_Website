const express = require('express');
const { body } = require('express-validator');
const { validationResult } = require('express-validator');
const { Registration } = require('../config/db');

const router = express.Router();

// Public: Create registration with validation
router.post('/', [
  body('firstName').trim().notEmpty().withMessage('First name is required').isLength({ min: 2, max: 50 }),
  body('lastName').trim().notEmpty().withMessage('Last name is required').isLength({ min: 2, max: 50 }),
  body('dob').notEmpty().withMessage('Date of birth is required').isISO8601(),
  body('parentName').trim().notEmpty().withMessage('Parent name is required'),
  body('parentEmail').trim().notEmpty().withMessage('Parent email is required').isEmail().normalizeEmail(),
  body('phone').optional().trim().matches(/^\+?[\d\s-()]{10,}$/),
  body('ageGroup').optional().isIn(['U8', 'U10', 'U12', 'U15', 'U16', 'U18', 'Senior']),
  body('medicalNotes').optional().trim().isLength({ max: 1000 }),
  body('gender').optional().isIn(['male', 'female', 'other']),
  body('position').optional().isIn(['goalkeeper', 'defender', 'midfielder', 'forward', 'flexible']),
  body('experience').optional().trim().isLength({ max: 1000 }),
  body('emergencyContact').optional().trim().isLength({ max: 100 }),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  }
], async (req, res, next) => {
  try {
    const registration = await Registration.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Registration submitted successfully',
      data: registration
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;