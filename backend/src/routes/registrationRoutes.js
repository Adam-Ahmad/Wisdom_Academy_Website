const express = require('express');
const { protect, authorize } = require('../middlewares/authMiddleware');
const { validateRegistration, validateId, validatePagination } = require('../middlewares/validationMiddleware');
const Registration = require('../models/Registration');

const router = express.Router();

// Public: Create registration with validation
router.post('/', validateRegistration, async (req, res, next) => {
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

// Admin: Get all registrations with pagination
router.get('/', protect, authorize('admin'), validatePagination, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const status = req.query.status;

    const query = {};
    if (status) query.status = status;

    const registrations = await Registration.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await Registration.countDocuments(query);

    res.status(200).json({
      success: true,
      data: registrations,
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

// Admin: Update registration status
router.patch('/:id', protect, authorize('admin'), validateId, async (req, res, next) => {
  try {
    const { status, ...updateData } = req.body;

    // Only allow certain fields to be updated
    const allowedUpdates = ['status', 'notes'];
    const updates = Object.keys(updateData)
      .filter(key => allowedUpdates.includes(key))
      .reduce((obj, key) => {
        obj[key] = updateData[key];
        return obj;
      }, {});

    if (status && ['pending', 'approved', 'rejected', 'waitlisted'].includes(status)) {
      updates.status = status;
    }

    const registration = await Registration.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Registration updated successfully',
      data: registration
    });
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
    try {
        const registrations = (await Registration.find()).toSorted((a, b) => b.createdAt - a.createdAt)
        res.status(200).json({ success: true, data: registrations});
    } catch (err) {
        next(err)
    }
})

router.patch('/:id', protect, authorize('admin'), async (req, res, next) => {
    try {
        const registration = await Registration.findByIdAndUpdate(req.params.id, req.body, { new: true, returnDocument: 'after'})
        if (!registration) return res.status(404).json({ success: false, message: 'Registration not found' });
        res.status(200).json({ success: true, data: registration});
    } catch (err) {
        next(err)
    }
})

module.exports = router;