// Entry point (updated to serve static frontend)
const express = require('express');
const dotenv = require('dotenv');
const path = require('path');

// FIX: correct database path
const db = require('./db/connect'); 

// FIX: route path stays the same because it's inside routes/
const studentRoutes = require('./routes/students');

dotenv.config();
const app = express();

app.use(express.json());

// API routes
app.use('/api/students', studentRoutes);

// Serve static frontend
const publicPath = path.join(__dirname, '..', 'public');
app.use(express.static(publicPath));

// Fallback for SPA
app.get(['/', '/index.html'], (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    // Test DB connection
    await db.query('SELECT 1');
    console.log('MySQL Database Connected Successfully.');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error('Failed to connect to MySQL:', err.message);
    process.exit(1);
  }
}

start();
