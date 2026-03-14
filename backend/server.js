const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const { MongoMemoryServer } = require('mongodb-memory-server');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const authRoutes = require('./routes/auth');
const bookingRoutes = require('./routes/bookings');
const contactRoutes = require('./routes/contact');

const app = express();
let dbReady = false;

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend static files from Dewi-1.0.0 subfolder
const projectRoot = path.join(__dirname, '..', 'Dewi-1.0.0');
const rootDir = path.join(__dirname, '..');

// Default route to load the homepage (must come before static middleware)
app.get('/', (req, res) => {
  res.sendFile(path.join(projectRoot, 'index.html'));
});

// Serve main site from Dewi-1.0.0 subfolder
app.use(express.static(projectRoot));
// Serve assets from root (for api.js, etc.)
app.use(express.static(rootDir));

// Routes
app.use('/api', (req, res, next) => {
  if (req.path === '/health') return next();
  if (dbReady) return next();
  return res.status(503).json({ success: false, message: 'Database not ready. Please try again in a few seconds.' });
});
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/contact', contactRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Event Management API is running' });
});

// Default route to load the homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(projectRoot, 'index.html'));
});

// Start server first (so frontend can load even if DB is down)
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/eventdb';

app.listen(PORT, () => {
console.log(`Server running at http://localhost:${PORT}`);
});

const connectDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 3000 });
    dbReady = true;
    console.log('Connected to MongoDB');
    return;
  } catch (err) {
    console.error('MongoDB connection error:', err);
  }

  try {
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    dbReady = true;
    console.log('Using in-memory MongoDB (no external database found)');
  } catch (err) {
    console.error('In-memory MongoDB failed:', err);
    console.log('Server running without database connection');
  }
};

connectDatabase();

module.exports = app;

