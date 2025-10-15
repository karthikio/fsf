import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import weatherRoutes from "./routes/weatherRoutes.js";

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/weatherDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/weather", weatherRoutes);

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
