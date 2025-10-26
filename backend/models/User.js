const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// Explicitly set the collection name to "user_details"
const User = mongoose.model('User', userSchema, 'user_details');

module.exports = User;
