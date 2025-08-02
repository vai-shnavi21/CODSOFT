

import express from 'express';
import Quiz from '../Models/Quiz.js';


const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
