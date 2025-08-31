const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { authMiddleware } = require('../config/auth');
const Profile = require('../models/Profile');
const logger = require('../utils/logger');

// Validation middleware
const validateProfile = [
  body('name').trim().isLength({ min: 1, max: 100 }).withMessage('Name is required and must be less than 100 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('linkedin').optional().isURL().withMessage('Valid LinkedIn URL is required'),
  body('github').optional().isURL().withMessage('Valid GitHub URL is required'),
  body('portfolio').optional().isURL().withMessage('Valid portfolio URL is required')
];

// GET /api/profile - Get profile (requires auth)
router.get('/', authMiddleware.authenticateToken, async (req, res) => {
  try {
    const profile = await Profile.findOne();
    
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    
    logger.info('Profile retrieved successfully');
    res.json(profile);
  } catch (error) {
    logger.error('Error retrieving profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/profile - Create/Update profile (requires auth)
router.post('/', authMiddleware.authenticateToken, validateProfile, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    // Check if profile already exists
    let profile = await Profile.findOne();
    
    if (profile) {
      // Update existing profile
      Object.assign(profile, req.body);
      profile.updatedAt = new Date();
      await profile.save();
      
      logger.info('Profile updated successfully');
      res.json(profile);
    } else {
      // Create new profile
      profile = new Profile(req.body);
      await profile.save();
      
      logger.info('Profile created successfully');
      res.status(201).json(profile);
    }
  } catch (error) {
    logger.error('Error creating/updating profile:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: 'Validation failed', details: error.message });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/profile - Delete profile (requires auth)
router.delete('/', authMiddleware.authenticateToken, async (req, res) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    await Profile.deleteOne();
    
    logger.info('Profile deleted successfully');
    res.json({ message: 'Profile deleted successfully' });
  } catch (error) {
    logger.error('Error deleting profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
