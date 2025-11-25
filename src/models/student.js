// Mongoose model for Student. If you don't connect to MongoDB, this file will not be used,
// controllers will fall back to an in-memory store.

const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName:  { type: String, required: true, trim: true },
  email:     { type: String, required: true, trim: true, lowercase: true },
  age:       { type: Number, required: false },
  createdAt: { type: Date, default: Date.now }
});

// Use 'Student' collection
module.exports = mongoose.models.Student || mongoose.model('Student', StudentSchema);