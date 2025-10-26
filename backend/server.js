const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const MongoStore = require("connect-mongo");


const JournalEntry = require("./models/Guidedjournal");
const OpenJournalEntry = require("./models/openJournal");
const User = require("./models/User");
const Task = require("./models/Task");
const moodRoutes = require("./routes/mood");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 🧩 Middleware setup
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collectionName: "sessions",
    }),
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: 1000 * 60 * 60 , // 1 hour
    },
  })
);

// 🧩 MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully!"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ----------------------
// AUTH HELPERS
// ----------------------
function isAuthenticated(req, res, next) {
  if (req.session.user) next();
  else res.status(401).json({ message: "Unauthorized" });
}

// ----------------------
// ROUTES
// ----------------------
app.get("/", (req, res) => res.send("Server is running!"));

// Session Check
app.get("/api/auth/session", (req, res) => {
  if (req.session.user)
    res.json({ loggedIn: true, user: req.session.user });
  else res.json({ loggedIn: false });
});

// Signup
app.post("/api/auth/signup", async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const newUser = await User.create({ username, email, password: hashed });
    req.session.user = { id: newUser._id, email, username };
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
      return res.status(400).json({ message: "Incorrect password" });

    req.session.user = { id: user._id, email, username: user.username };
    res.json({
      message: "Login successful",
      user: { email, username: user.username },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: "Logout failed" });
    res.clearCookie("connect.sid");
    res.redirect("/");
  });
});

// ----------------------
// JOURNALS
// ----------------------
app.post("/api/guidedjournal", isAuthenticated, async (req, res) => {
  try {
    const {
      promptId,
      promptText,
      response,
      favoriteMoment,
      gratitude,
      affirmation,
      date,
    } = req.body;
    const username = req.session.user?.email;

    const parsedDate = new Date(date);
    if (isNaN(parsedDate)) throw new Error("Invalid date");

    const journalEntry = new JournalEntry({
      promptId,
      promptText,
      response,
      favoriteMoment,
      gratitude,
      affirmation,
      username,
      date: parsedDate,
    });
    await journalEntry.save();
    res.status(200).json({ message: "Journal entry saved!" });
  } catch (err) {
    console.error("Error saving journal:", err);
    res.status(500).json({ message: "Error saving journal entry" });
  }
});

// Open Journal
app.post("/openjournal", isAuthenticated, async (req, res) => {
  try {
    const { username, content, date } = req.body;
    const parsedDate = new Date(date);
    if (isNaN(parsedDate)) throw new Error("Invalid date");

    const entry = new OpenJournalEntry({ username, entry: content, date: parsedDate });
    await entry.save();
    res.status(201).json({ message: "Entry saved successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ----------------------
// CALMBOT CHAT
// ----------------------
app.post("/api/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;
    if (!userMessage) {
      return res.status(400).json({ error: "No message provided" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "Missing Gemini API key" });
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const systemPrompt =
      "You are CalmBot, a compassionate AI mental wellness companion. Always respond kindly, briefly, and supportively.";

    const body = {
      contents: [
        {
          role: "user",
          parts: [{ text: `${systemPrompt}\n\nUser: ${userMessage}` }],
        },
      ],
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API error ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const reply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I'm here for you. Tell me more about how you're feeling.";

    res.json({ reply });
  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({ error: err.message });
  }
});



// ----------------------
// TASKS
// ----------------------
app.post("/api/tasks", isAuthenticated, async (req, res) => {
  const { text, isUrgent } = req.body;
  const userId = req.session.user?.email;
  try {
    const task = await Task.create({ userId, text, isUrgent: !!isUrgent });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: "Error saving task" });
  }
});

app.get("/api/tasks", isAuthenticated, async (req, res) => {
  const userId = req.session.user?.email;
  try {
    const tasks = await Task.find({ userId });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error fetching tasks" });
  }
});

app.put("/api/tasks/:id", isAuthenticated, async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  const userId = req.session.user?.email;
  try {
    const updated = await Task.findOneAndUpdate(
      { _id: id, userId },
      { completed },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Error updating task" });
  }
});

// ----------------------
// MOOD ROUTES
// ----------------------
app.use("/mood", moodRoutes);

app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
