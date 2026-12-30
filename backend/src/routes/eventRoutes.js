const express = require('express');
const { protect, authorize } = require('../middlewares/authMiddleware');
const { validateEvent, validateId, validatePagination } = require('../middlewares/validationMiddleware');
const Event = require('../models/Event');

const router = express.Router();

// Public: Get events with pagination
router.get('/', validatePagination, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const events = await Event.find({ isPublic: true })
      .sort({ date: 1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await Event.countDocuments({ isPublic: true });

    res.json({
      success: true,
      data: events,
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

// Admin: Create event
router.post('/', protect, authorize('admin', 'editor'), validateEvent, async (req, res, next) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: event
    });
  } catch (err) {
    next(err);
  }
});

// Admin: Get all events
router.get('/admin', protect, authorize('admin'), validatePagination, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const events = await Event.find()
      .sort({ date: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await Event.countDocuments();

    res.status(200).json({
      success: true,
      data: events,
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

// Admin: Update event
router.patch('/:id', protect, authorize('admin', 'editor'), validateId, async (req, res, next) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Event updated successfully',
      data: event
    });
  } catch (err) {
    next(err);
  }
});

// Admin: Delete event
router.delete('/:id', protect, authorize('admin'), validateId, async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Event deleted successfully'
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;