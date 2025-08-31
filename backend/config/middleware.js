const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

// Export configured middleware
module.exports = {
  helmet: () => {
    const helmetConfig = {
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
      hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true
      },
      noSniff: true,
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
    };
    return helmet(helmetConfig);
  },
  
  compression: () => {
    const compressionConfig = {
      level: 6,
      threshold: 1024,
      filter: (req, res) => {
        if (req.headers['x-no-compression']) {
          return false;
        }
        return compression.filter(req, res);
      }
    };
    return compression(compressionConfig);
  },
  
  rateLimit: () => {
    const rateLimitConfig = {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100,
      message: 'Too many requests from this IP, please try again later.',
      standardHeaders: true,
      legacyHeaders: false,
      skipSuccessfulRequests: false,
      skipFailedRequests: false
    };
    return rateLimit(rateLimitConfig);
  },
  
  // Custom middleware
  requestLogger: (req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`);
    });
    next();
  },
  
  // Error handling middleware
  errorHandler: (error, req, res, next) => {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  },
  
  // 404 handler
  notFoundHandler: (req, res) => {
    res.status(404).json({
      error: 'Not Found',
      message: `Endpoint ${req.originalUrl} not found`,
      availableEndpoints: [
        '/health',
        '/api/auth',
        '/api/profile',
        '/api/projects',
        '/api/skills',
        '/api/search'
      ]
    });
  }
};
