const express = require('express');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Verify token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).send('Access denied');
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    next();
  } catch {
    res.status(401).send('Invalid token');
  }
};

// Get user profile
router.get('/profile', verifyToken, async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  res.json(user);
});

// Save interview
router.post('/save-interview', verifyToken, async (req, res) => {
  const { questions, answers, scores, feedback } = req.body;
  await User.findByIdAndUpdate(req.user.id, {
    $push: { interviews: { questions, answers, scores, feedback } },
  });
  res.send('Interview saved');
});

module.exports = router;