
import Job from "../models/job.js";

export const createJob = async (req, res) => {
  try {
    const { title, company, location, type, description } = req.body;
    const job = new Job({
      title,
      company,
      location,
      type,
      description,
      userEmail: req.oidc?.user?.email || "test@example.com"
    });
    await job.save();
    res.status(201).json({ message: "Job created", job });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find();
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
