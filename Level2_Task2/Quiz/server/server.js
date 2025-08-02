
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import quizRoutes from './routes/quizRoutes.js'; 

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Quiz API is working!");
});


app.use("/api/quizzes", quizRoutes);


mongoose.connect("mongodb://localhost:27017/quizapp", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch((error) => console.error("MongoDB connection error:", error));
