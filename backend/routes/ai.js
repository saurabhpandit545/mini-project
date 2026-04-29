const express = require('express');
const { OpenAI } = require('openai');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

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

// Generate questions
router.post('/generate-questions', verifyToken, async (req, res) => {
  const { role, difficulty } = req.body;
  const user = await User.findById(req.user.id);
  const skills = user.resume.skills.join(', ');

  const prompt = `Generate 5 interview questions for a ${role} position at ${difficulty} level. Skills: ${skills}`;
  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
  });
  const questions = response.choices[0].message.content.split('\n').filter(q => q.trim());
  res.json({ questions });
});

// Evaluate answer
router.post('/evaluate-answer', verifyToken, async (req, res) => {
  const { question, answer } = req.body;
  const prompt = `Evaluate this answer to the question: "${question}". Answer: "${answer}". Provide score (0-10), feedback, and ideal answer.`;
  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
  });
  const evaluation = response.choices[0].message.content;
  // Parse evaluation (simple split)
  const parts = evaluation.split('\n');
  const score = parseInt(parts[0].match(/(\d+)/)?.[1]) || 5;
  const feedback = parts[1] || 'Good job';
  const ideal = parts.slice(2).join('\n') || 'Ideal answer here';
  res.json({ score, feedback, ideal });
});

module.exports = router;