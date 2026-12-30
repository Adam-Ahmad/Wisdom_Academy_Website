const express = require('express');
const { Op } = require('sequelize');
const { News } = require('../config/db');
const { validatePagination, validateId } = require('../middlewares/validationMiddleware');

const router = express.Router();

// Public: Get published news with pagination
router.get('/', validatePagination, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const category = req.query.category;

    const query = { status: 'published' };
    if (category) query.category = category;

    const news = await News.findAll({
      where: query,
      order: [['publishDate', 'DESC'], ['createdAt', 'DESC']],
      limit,
      offset: (page - 1) * limit
    });

    const total = await News.count({ where: query });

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

// Public: Get single news by slug
router.get('/slug/:slug', async (req, res, next) => {
  try {
    const news = await News.findOne({ where: { slug: req.params.slug, status: 'published' } });
    if (!news) {
      return res.status(404).json({ success: false, message: 'News article not found' });
    }
    res.json({ success: true, data: news });
  } catch (err) {
    next(err);
  }
});

module.exports = router;