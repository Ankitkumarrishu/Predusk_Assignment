const express = require('express');
const cors = require('cors');
const { app: config, database, middleware } = require('./config');
const logger = require('./utils/logger');

const app = express();
const PORT = config.server.port;

// Middleware
app.use(middleware.helmet());
app.use(middleware.compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// CORS configuration
app.use(cors(config.cors));

// Rate limiting
app.use(middleware.rateLimit());

// Import auth routes
const authRoutes = require('./routes/auth');

// Database connection (optional for development)
database.connect()
  .then(() => {
    logger.info('Database connection established');
  })
  .catch((error) => {
    logger.warn('Database connection failed, running in offline mode:', error.message);
    // Continue without database for development
  });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', require('./routes/profile'));
app.use('/api/skills', require('./routes/skills'));
app.use('/api/projects', require('./routes/projects'));

// Health check endpoint
app.get('/health', async (req, res) => {
  try {
    let dbHealth = { status: 'disconnected', message: 'Database not connected' };
    let dbStatus = { isConnected: false, readyState: 0 };
    
    try {
      dbHealth = await database.healthCheck();
      dbStatus = database.getConnectionStatus();
    } catch (dbError) {
      // Database not available, use default values
    }
    
    res.status(200).json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: config.server.nodeEnv,
      database: {
        health: dbHealth,
        connection: dbStatus
      }
    });
  } catch (error) {
    logger.error('Health check failed:', error);
    res.status(500).json({
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      error: 'Health check failed'
    });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Predusk Tech Assessment API',
    version: '1.0.0',
    environment: config.server.nodeEnv,
    database: database.getConnectionStatus(),
    endpoints: {
      health: '/health',
      auth: '/api/auth',
      profile: '/api/profile',
      skills: '/api/skills',
      projects: '/api/projects'
    }
  });
});

// 404 handler
app.use('*', middleware.notFoundHandler);

// Global error handler
app.use(middleware.errorHandler);

// Start server
app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
  logger.info(`🌍 Environment: ${config.server.nodeEnv}`);
  logger.info(`📊 Database: ${config.database.uri}`);
});

module.exports = app;
