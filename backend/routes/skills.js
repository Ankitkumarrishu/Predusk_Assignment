const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { authMiddleware } = require('../config/auth');
const Skill = require('../models/Skill');
const logger = require('../utils/logger');

// Validation middleware
const validateSkill = [
  body('title').trim().isLength({ min: 1, max: 100 }).withMessage('Skill title is required and must be less than 100 characters'),
  body('proficiencyLevel').optional().isIn(['beginner', 'intermediate', 'advanced', 'expert']).withMessage('Invalid proficiency level'),
  body('experience').optional().trim().isLength({ max: 200 }).withMessage('Experience must be less than 200 characters')
];

// GET /api/skills - Get all skills (requires auth)
router.get('/', authMiddleware.authenticateToken, async (req, res) => {
  try {
    const skills = await Skill.find()
      .sort({ title: 1 })
      .select('title proficiencyLevel experience createdAt')
      .lean();

    logger.info('Skills retrieved successfully');
    res.json({ skills, count: skills.length });
  } catch (error) {
    logger.error('Error retrieving skills:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/skills - Add new skill (requires auth)
router.post('/', authMiddleware.authenticateToken, validateSkill, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    // Check if skill already exists
    const existingSkill = await Skill.findOne({ title: req.body.title });
    if (existingSkill) {
      return res.status(409).json({ error: 'Skill already exists' });
    }

    // Create new skill
    const skill = new Skill(req.body);
    await skill.save();
    
    logger.info('Skill created successfully');
    res.status(201).json(skill);
  } catch (error) {
    logger.error('Error creating skill:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: 'Validation failed', details: error.message });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/skills/:id - Update skill (requires auth)
router.put('/:id', authMiddleware.authenticateToken, validateSkill, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }

    // Check if title is being changed and if it's already taken
    if (req.body.title && req.body.title !== skill.title) {
      const existingSkill = await Skill.findOne({ title: req.body.title, _id: { $ne: req.params.id } });
      if (existingSkill) {
        return res.status(409).json({ error: 'Skill title already exists' });
      }
    }

    // Update skill
    Object.assign(skill, req.body);
    skill.updatedAt = new Date();
    await skill.save();
    
    logger.info(`Skill updated successfully: ${req.params.id}`);
    res.json(skill);
  } catch (error) {
    logger.error('Error updating skill:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: 'Validation failed', details: error.message });
    }
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid skill ID' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/skills/:id - Delete skill (requires auth)
router.delete('/:id', authMiddleware.authenticateToken, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }

    await Skill.findByIdAndDelete(req.params.id);
    
    logger.info(`Skill deleted successfully: ${req.params.id}`);
    res.json({ message: 'Skill deleted successfully' });
  } catch (error) {
    logger.error('Error deleting skill:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid skill ID' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
