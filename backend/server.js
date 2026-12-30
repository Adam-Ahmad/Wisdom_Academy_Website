require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const { sequelize, Registration, News, Event } = require('./src/config/db');
const errorMiddleware = require('./src/middlewares/errorMiddleware');
const validationMiddleware = require('./src/middlewares/validationMiddleware');

const app = express();

// Test DB connection and sync models
sequelize.authenticate()
  .then(() => {
    console.log('PostgreSQL connected successfully');
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('Database models synced');
  })
  .catch((err) => {
    console.error('Database connection error:', err.message);
    process.exit(1);
  });

app.set('trust proxy', 1);

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: false
}));

// CORS configuration
const corsOptions = {
  origin: process.env.CLIENT_URL || '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));

// Explicitly catch all pre-flight OPTIONS requests
app.options('*', (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.sendStatus(200);
});

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: 'Too many requests, please try again later' },
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api', apiLimiter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API is healthy', timestamp: new Date().toISOString() });
});

// ===========================================
// PUBLIC ROUTES
// ===========================================

// Registrations - Public create
app.post('/api/registrations', validationMiddleware.validateRegistration, async (req, res, next) => {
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

// News - Public list
app.get('/api/news', validationMiddleware.validatePagination, async (req, res, next) => {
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

// News - Public single by slug
app.get('/api/news/slug/:slug', async (req, res, next) => {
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

// Events - Public list
app.get('/api/events', validationMiddleware.validatePagination, async (req, res, next) => {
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

// Events - Public single
app.get('/api/events/:id', validationMiddleware.validateId, async (req, res, next) => {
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

// ===========================================
// 404 handler for API routes
// ===========================================
app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found' });
});

// Error handling middleware (must be last)
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

module.exports = app;