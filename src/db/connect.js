// DB connect helper. If MONGODB_URI is provided, attempts to connect to MongoDB using mongoose.
// If not provided, it will log and skip connection (the controllers will use an in-memory fallback).

const mongoose = require('mongoose');

module.exports = async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('MONGODB_URI not set — running with in-memory store. Set MONGODB_URI to enable MongoDB.');
    return;
  }

  try {
    await mongoose.connect(uri, {
      // useNewUrlParser, useUnifiedTopology not required in latest mongoose versions,
      // but left as comments in case you use older versions.
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    // Do not exit — fall back to in-memory mode if desired.
    // If you prefer to fail hard, uncomment the following line:
    // process.exit(1);
  }
};