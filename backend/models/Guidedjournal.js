const mongoose = require("mongoose");

const GjournalSchema = new mongoose.Schema({
  username: { type: String, required: true },
  promptId: { type: Number, required: true },
  promptText: { type: String, required: true },
  response: { type: String, required: true },
  favoriteMoment: { type: String, required: true },
  gratitude: { type: String, required: true },
  affirmation: { type: String, required: true },
  date: { type: Date, default: Date.now },
});


const JournalEntry = mongoose.model("JournalEntry", GjournalSchema, "journal_entries");

module.exports = JournalEntry;
