const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

class AuthService {
  constructor() {
    this.secret = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';
    this.expiresIn = process.env.JWT_EXPIRES_IN || '24h';
    this.refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN || '7d';
  }

  // Generate JWT token
  generateToken(payload) {
    return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
  }

  // Generate refresh token
  generateRefreshToken(payload) {
    return jwt.sign(payload, this.secret, { expiresIn: this.refreshExpiresIn });
  }

  // Verify JWT token
  verifyToken(token) {
    try {
      return jwt.verify(token, this.secret);
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }

  // Hash password
  async hashPassword(password) {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
  }

  // Compare password
  async comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }

  // Extract token from Authorization header
  extractTokenFromHeader(authHeader) {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new Error('Authorization header must start with Bearer');
    }
    return authHeader.substring(7);
  }

  // Generate tokens for user
  generateUserTokens(user) {
    const payload = {
      userId: user._id,
      email: user.email
    };

    return {
      accessToken: this.generateToken(payload),
      expiresIn: this.expiresIn
    };
  }
}

// Create auth middleware
const authMiddleware = {
  // Verify JWT token
  authenticateToken: (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({
          error: 'Access denied',
          message: 'No token provided'
        });
      }

      const token = new AuthService().extractTokenFromHeader(authHeader);
      const decoded = new AuthService().verifyToken(token);
      
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({
        error: 'Access denied',
        message: error.message
      });
    }
  },

  // Optional authentication (for endpoints that can work with or without auth)
  optionalAuth: (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (authHeader) {
        const token = new AuthService().extractTokenFromHeader(authHeader);
        const decoded = new AuthService().verifyToken(token);
        req.user = decoded;
      }
      next();
    } catch (error) {
      // Continue without authentication
      next();
    }
  },

  // Check if user has required role
  requireRole: (roles) => {
    return (req, res, next) => {
      if (!req.user) {
        return res.status(401).json({
          error: 'Access denied',
          message: 'Authentication required'
        });
      }

      if (!roles.includes(req.user.role)) {
        return res.status(403).json({
          error: 'Access denied',
          message: 'Insufficient permissions'
        });
      }

      next();
    };
  }
};

module.exports = {
  AuthService: new AuthService(),
  authMiddleware
};
