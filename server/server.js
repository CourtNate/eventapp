const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Initialize database connection status
let dbConnected = false;

// Connect to database
const startServer = async () => {
  try {
    dbConnected = await connectDB();
    
    // Setup mock data if database connection fails
    if (!dbConnected && process.env.NODE_ENV === 'development') {
      console.log('Setting up mock data for development');
      // We'll continue without a database in development mode
    }
    
    // Start server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Define routes
app.get('/api/status', (req, res) => {
  res.json({ status: 'Server is running', dbConnected });
});

// Only use database routes if connected
if (dbConnected) {
  app.use('/api/users', require('./routes/users'));
  app.use('/api/events', require('./routes/events'));
  app.use('/api/auth', require('./routes/auth'));
} else if (process.env.NODE_ENV === 'development') {
  // Mock routes for development without database
  app.use('/api/users', (req, res) => res.json({ message: 'Mock users API' }));
  app.use('/api/events', (req, res) => res.json({ message: 'Mock events API' }));
  app.use('/api/auth', (req, res) => res.json({ message: 'Mock auth API' }));
}

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  // Set static folder
  app.use(express.static(path.join(__dirname, '../client/dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../client', 'dist', 'index.html'));
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Server Error',
    error: process.env.NODE_ENV === 'production' ? {} : err
  });
});

// Define port
const PORT = process.env.PORT || 5000;

// Call the startServer function to connect to the database and start the server
startServer();