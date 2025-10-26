const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

// Middleware to check authentication
const isAuthenticated = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
};

// Schema
const MoodSchema = new mongoose.Schema({
  mood: String,
  tip: String,
  score: Number,
  gratitude: String, // ✅ NEW FIELD
  username: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Mood = mongoose.model("Mood", MoodSchema, "moods");

// POST /mood
router.post("/", isAuthenticated, async (req, res) => {
  const { mood, tip, score, gratitude } = req.body;
  const username = req.session.user.email;

  console.log("Received mood data:", req.body);

  try {
    const newMood = new Mood({ mood, tip, score, gratitude, username });
    await newMood.save();
    res.status(201).json({ message: "Mood saved successfully" });
  } catch (error) {
    console.error("Failed to save mood:", error);
    res.status(500).json({ error: "Failed to save mood" });
  }
});

// GET /mood
router.get("/", isAuthenticated, async (req, res) => {
  try {
    const username = req.session.user.email;
    const moods = await Mood.find({ username }).sort({ createdAt: -1 });
    res.status(200).json(moods);
  } catch (error) {
    console.error("Failed to fetch moods:", error);
    res.status(500).json({ error: "Failed to fetch moods" });
  }
});

module.exports = router;
