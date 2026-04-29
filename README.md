# Interview Practice Platform

A full-stack web application for practicing mock interviews with AI-generated questions and feedback.

## Features

- User authentication (JWT)
- Resume upload and parsing
- AI question generation based on skills and role
- Interview mode with text/voice answers
- AI feedback and scoring
- Performance dashboard

## Tech Stack

- Frontend: React, Tailwind CSS
- Backend: Node.js, Express
- Database: MongoDB
- AI: OpenAI API

## Setup

1. Clone the repository.
2. Install dependencies for backend and frontend.
3. Set up MongoDB and add connection string to .env.
4. Add OpenAI API key to .env.
5. Run backend: `npm start` in backend folder.
6. Run frontend: `npm start` in frontend folder.

## Environment Variables

Create .env in backend:

```
JWT_SECRET=your_secret
MONGO_URI=mongodb://localhost:27017/interview-platform
OPENAI_API_KEY=your_key
```

## API Endpoints

- POST /api/auth/signup
- POST /api/auth/login
- POST /api/resume/upload-resume
- POST /api/ai/generate-questions
- POST /api/ai/evaluate-answer
- GET /api/user/profile
- POST /api/user/save-interview

## Sample API Response

Generate questions:
```json
{
  "questions": ["What is React?", "Explain state in React"]
}
```

Evaluate answer:
```json
{
  "score": 8,
  "feedback": "Good explanation",
  "ideal": "React is a library..."
}
```