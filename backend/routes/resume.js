const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Middleware to verify token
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

// Upload resume
router.post('/upload-resume', verifyToken, upload.single('resume'), async (req, res) => {
  const data = await pdfParse(req.file.buffer);
  const text = data.text;
  // Simple parsing: extract skills (assume keywords)
  const skills = text.match(/\b(JavaScript|Python|React|Node|MongoDB|etc)\b/gi) || [];
  const experience = text.match(/(\d+)\s*years?/i)?.[1] || '0';

  await User.findByIdAndUpdate(req.user.id, {
    resume: {
      filename: req.file.originalname,
      data: req.file.buffer,
      skills,
      experience,
    },
  });
  res.send('Resume uploaded');
});

module.exports = router;