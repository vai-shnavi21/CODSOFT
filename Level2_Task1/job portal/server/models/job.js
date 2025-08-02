import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, enum: ["Full-time", "Part-time", "Internship"], default: "Full-time" },
  description: { type: String },
  postedAt: { type: Date, default: Date.now },
  userEmail: { type: String }, 
});

export default mongoose.model("Job", jobSchema);
