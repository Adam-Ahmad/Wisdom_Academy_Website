const express = require('express');
const { body } = require('express-validator');
const { protect, authorize } = require('../middlewares/authMiddleware');
const { validateId, validatePagination } = require('../middlewares/validationMiddleware');
const { handleValidationErrors } = require('../middlewares/validationMiddleware');
const User = require('../models/User');

const router = express.Router();

// Admin: Get all users with pagination
router.get('/', protect, authorize('admin'), validatePagination, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await User.countDocuments();

    res.json({
      success: true,
      data: users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    next(err);
  }
});

// Admin: Get single user
router.get('/:id', protect, authorize('admin'), validateId, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
});

// Admin: Create user
router.post('/', protect, authorize('admin'), [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 100 }),
  body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('role').optional().isIn(['admin', 'editor']).withMessage('Invalid role'),
  handleValidationErrors
], async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const user = await User.create({ name, email, password, role: role || 'editor' });
    const userResponse = user.toObject();
    delete userResponse.password;
    res.status(201).json({ success: true, message: 'User created successfully', data: userResponse });
  } catch (err) {
    next(err);
  }
});

// Admin: Update user
router.patch('/:id', protect, authorize('admin'), validateId, async (req, res, next) => {
  try {
    const { name, email, role, isActive } = req.body;
    const updates = { name, email, role, isActive };
    Object.keys(updates).forEach(key => updates[key] === undefined && delete updates[key]);

    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, message: 'User updated successfully', data: user });
  } catch (err) {
    next(err);
  }
});

// Admin: Delete user
router.delete('/:id', protect, authorize('admin'), validateId, async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;