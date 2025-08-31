const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { authMiddleware } = require('../config/auth');
const Project = require('../models/Project');
const logger = require('../utils/logger');

// Validation middleware
const validateProject = [
  body('title').trim().isLength({ min: 1, max: 200 }).withMessage('Title is required and must be less than 200 characters'),
  body('description').trim().isLength({ min: 1, max: 1000 }).withMessage('Description is required and must be less than 1000 characters'),
  body('links').optional().trim().isLength({ max: 500 }).withMessage('Links must be less than 500 characters')
];

// GET /api/projects - Get all projects (requires auth)
router.get('/', authMiddleware.authenticateToken, async (req, res) => {
  try {
    const projects = await Project.find()
      .sort({ createdAt: -1 })
      .select('title description links createdAt')
      .lean();

    logger.info('Projects retrieved successfully');
    res.json({ projects, count: projects.length });
  } catch (error) {
    logger.error('Error retrieving projects:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/projects/:id - Get project by ID (requires auth)
router.get('/:id', authMiddleware.authenticateToken, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    
    logger.info(`Project retrieved successfully: ${req.params.id}`);
    res.json(project);
  } catch (error) {
    logger.error('Error retrieving project:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid project ID' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/projects - Add project (requires auth)
router.post('/', authMiddleware.authenticateToken, validateProject, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const project = new Project(req.body);
    await project.save();
    
    logger.info('Project created successfully');
    res.status(201).json(project);
  } catch (error) {
    logger.error('Error creating project:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: 'Validation failed', details: error.message });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/projects/:id - Update project (requires auth)
router.put('/:id', authMiddleware.authenticateToken, validateProject, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Update project
    Object.assign(project, req.body);
    project.updatedAt = new Date();
    await project.save();
    
    logger.info(`Project updated successfully: ${req.params.id}`);
    res.json(project);
  } catch (error) {
    logger.error('Error updating project:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: 'Validation failed', details: error.message });
    }
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid project ID' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/projects/:id - Delete project (requires auth)
router.delete('/:id', authMiddleware.authenticateToken, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await Project.findByIdAndDelete(req.params.id);
    
    logger.info(`Project deleted successfully: ${req.params.id}`);
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    logger.error('Error deleting project:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid project ID' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
