
import mongoose from "mongoose";
import Quiz from "./Models/Quiz.js";
import quizData from "./data/quizData.js";

import fs from 'fs';

console.log('Files in current directory:', fs.readdirSync('.'));
console.log('Files in Models folder:', fs.readdirSync('./Models'));

mongoose
  .connect("mongodb://127.0.0.1:27017/quizapp", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("MongoDB connected. Seeding data...");
    await Quiz.deleteMany(); 
    await Quiz.insertMany(quizData);
    console.log("Quiz data inserted!");
    process.exit();
  })
  .catch((err) => {
    console.error("Seeding error:", err);
    process.exit(1);
  });
