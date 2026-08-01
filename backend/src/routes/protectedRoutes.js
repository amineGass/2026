const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/me', authMiddleware, (req, res) => {
  res.json({ success: true, data: { user: req.user } });
});

router.get('/admin', authMiddleware, roleMiddleware(['administrator']), (req, res) => {
  res.json({ success: true, data: { message: 'Admin access granted' } });
});

module.exports = router;
