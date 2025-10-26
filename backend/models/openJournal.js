
const mongoose = require("mongoose");

const OpenJournalSchema = new mongoose.Schema({
  username: { type: String, required: true },
  entry: { type: String, required: true },
  date: { type: Date, default: Date.now },
});


const OpenJournalEntry = mongoose.model("OpenJournalEntry", OpenJournalSchema, "open_journal");

module.exports = OpenJournalEntry;
