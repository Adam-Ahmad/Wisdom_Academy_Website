const express = require('express');
const { Registration } = require('../config/db');
const { validateRegistration } = require('../middlewares/validationMiddleware');

const router = express.Router();

// Public: Create player registration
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

module.exports = router;
