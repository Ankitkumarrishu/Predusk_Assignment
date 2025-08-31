// Application Constants
const APP_CONSTANTS = {
  NAME: 'Predusk Tech Assessment API',
  VERSION: '1.0.0',
  DESCRIPTION: 'MERN Stack Playground for Candidate Profile Management',
  
  // HTTP Status Codes
  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE_ENTITY: 422,
    INTERNAL_SERVER_ERROR: 500,
    SERVICE_UNAVAILABLE: 503
  },
  
  // Validation Constants
  VALIDATION: {
    MAX_STRING_LENGTH: 1000,
    MAX_ARRAY_LENGTH: 100,
    MIN_PASSWORD_LENGTH: 6,
    MAX_PASSWORD_LENGTH: 128,
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    URL_REGEX: /^https?:\/\/.+/,
    PHONE_REGEX: /^[\+]?[1-9][\d]{0,15}$/
  },
  
  // Pagination Constants
  PAGINATION: {
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100,
    DEFAULT_PAGE: 1,
    MAX_PAGE_SIZE: 1000
  },
  
  // Rate Limiting Constants
  RATE_LIMIT: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 100,
    SKIP_SUCCESSFUL: false,
    SKIP_FAILED: false
  },
  
  // Database Constants
  DATABASE: {
    CONNECTION_TIMEOUT: 5000,
    SOCKET_TIMEOUT: 45000,
    MAX_POOL_SIZE: 10,
    MIN_POOL_SIZE: 1,
    MAX_IDLE_TIME: 30000
  },
  
  // Security Constants
  SECURITY: {
    SESSION_SECRET: process.env.SESSION_SECRET || 'your-secret-key',
    JWT_SECRET: process.env.JWT_SECRET || 'your-jwt-secret',
    BCRYPT_ROUNDS: 12,
    TOKEN_EXPIRY: '24h'
  },
  
  // File Upload Constants
  FILE_UPLOAD: {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
    UPLOAD_PATH: 'uploads/'
  },
  
  // Logging Constants
  LOGGING: {
    LEVELS: ['error', 'warn', 'info', 'debug'],
    DEFAULT_LEVEL: 'info',
    MAX_FILE_SIZE: '20m',
    MAX_FILES: '14d'
  },
  
  // API Constants
  API: {
    PREFIX: '/api',
    VERSION: 'v1',
    TIMEOUT: 30000,
    RETRY_ATTEMPTS: 3
  },
  
  // Environment Constants
  ENVIRONMENT: {
    DEVELOPMENT: 'development',
    PRODUCTION: 'production',
    TEST: 'test',
    STAGING: 'staging'
  }
};

// Export constants
module.exports = APP_CONSTANTS;
