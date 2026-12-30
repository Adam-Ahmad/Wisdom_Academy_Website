const express = require('express');
const { Event } = require('../config/db');
const { validatePagination, validateId } = require('../middlewares/validationMiddleware');

const router = express.Router();

// Public: Get events with pagination
router.get('/', validatePagination, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const events = await Event.findAll({
      where: { isPublic: true },
      order: [['date', 'ASC']],
      limit,
      offset: (page - 1) * limit
    });

    const total = await Event.count({ where: { isPublic: true } });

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

// Public: Get single event
router.get('/:id', validateId, async (req, res, next) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }
    res.json({ success: true, data: event });
  } catch (err) {
    next(err);
  }
});

module.exports = router;