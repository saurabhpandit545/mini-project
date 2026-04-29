const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  resume: {
    filename: String,
    data: Buffer,
    skills: [String],
    experience: String,
  },
  interviews: [{
    questions: [String],
    answers: [String],
    scores: [Number],
    feedback: [String],
    date: { type: Date, default: Date.now },
  }],
});

module.exports = mongoose.model('User', UserSchema);