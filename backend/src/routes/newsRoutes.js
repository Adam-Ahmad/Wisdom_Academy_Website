const express = require('express');
const { protect, authorize } = require('../middlewares/authMiddleware');
const { validateNews, validateId, validatePagination } = require('../middlewares/validationMiddleware');
const News = require('../models/News');

const router = express.Router();

// Public: Get published news with pagination
router.get('/', validatePagination, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const category = req.query.category;

    const query = { status: 'published' };
    if (category) query.category = category;

    const news = await News.find(query)
      .sort({ publishDate: -1, createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await News.countDocuments(query);

    res.json({
      success: true,
      data: news,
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

// Admin: Create news
router.post('/', protect, authorize('admin', 'editor'), validateNews, async (req, res, next) => {
  try {
    const news = await News.create(req.body);
    res.status(201).json({
      success: true,
      message: 'News article created successfully',
      data: news
    });
  } catch (err) {
    next(err);
  }
});

// Admin: Get all news (including drafts)
router.get('/admin', protect, authorize('admin'), validatePagination, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const news = await News.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await News.countDocuments();

    res.status(200).json({
      success: true,
      data: news,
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

// Admin: Update news
router.patch('/:id', protect, authorize('admin', 'editor'), validateId, async (req, res, next) => {
  try {
    const news = await News.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'News article not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'News article updated successfully',
      data: news
    });
  } catch (err) {
    next(err);
  }
});

// Admin: Delete news
router.delete('/:id', protect, authorize('admin'), validateId, async (req, res, next) => {
  try {
    const news = await News.findByIdAndDelete(req.params.id);

    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'News article not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'News article deleted successfully'
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;