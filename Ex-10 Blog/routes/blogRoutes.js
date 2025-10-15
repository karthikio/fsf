import express from "express";
import Blog from "../models/Blog.js";

const router = express.Router();

// ✅ Create a blog (Admin)
router.post("/", async (req, res) => {
  try {
    const blog = new Blog(req.body);
    await blog.save();
    res.status(201).json({ message: "Blog created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error creating blog", error });
  }
});

// ✅ Get all blogs (User)
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ date: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching blogs" });
  }
});

export default router;
