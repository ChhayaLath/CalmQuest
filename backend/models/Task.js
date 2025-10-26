// Task.js (Mongoose model)
const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  userId: { type: String, required: true },  // userId should match what you pass from the frontend
  text: { type: String, required: true },
  isUrgent: { type: Boolean, default: false },
  completed: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Task", TaskSchema,"task_details");
