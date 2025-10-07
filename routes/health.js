const express = require('express');
const router = express.Router();
const db = require('../db');
const logger = require('../utils/logger');

router.get('/', (req, res) => {
  res.json({ status: 'OK' });
});

router.get('/detailed', async (req, res) => {
  try {
    await db.raw('SELECT 1');
    res.json({ 
      status: 'OK',
      db: 'connected'
    });
  } catch (err) {
    logger.error('Health check failed', err);
    res.status(500).json({ 
      status: 'ERROR',
      db: 'disconnected'
    });
  }
});

module.exports = router;