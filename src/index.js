// Entry point (updated to serve static frontend)
const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./db/connect');
const studentRoutes = require('./routes/students');

dotenv.config();

const app = express();
app.use(express.json());

// API routes
app.use('/api/students', studentRoutes);

// Serve static frontend (public/)
const publicPath = path.join(__dirname, '..', 'public');
app.use(express.static(publicPath));

// Fallback for SPA (serve index.html for unknown GETs to allow direct links)
app.get(['/', '/index.html'], (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;

async function start() {
  // Try to connect to DB if MONGODB_URI provided. If not, connectDB will skip.
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});