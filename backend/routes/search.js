const express = require('express');
const router = express.Router();
const { query, validationResult } = require('express-validator');
const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const logger = require('../utils/logger');

// GET /api/search - Global search across all collections
router.get('/', [
  query('q').trim().isLength({ min: 1 }).withMessage('Search query is required'),
  query('type').optional().isIn(['profile', 'projects', 'skills', 'all']).withMessage('Invalid search type'),
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const { q: searchQuery, type = 'all', page = 1, limit = 20 } = req.query;
    
    // Calculate pagination
    const skip = (page - 1) * limit;
    const results = {};
    let totalResults = 0;

    // Search in profiles
    if (type === 'all' || type === 'profile') {
      const profileResults = await Profile.find({
        $text: { $search: searchQuery }
      }, {
        score: { $meta: 'textScore' }
      })
      .sort({ score: { $meta: 'textScore' } })
      .skip(skip)
      .limit(parseInt(limit))
      .select('name email bio education workExperience links')
      .lean();

      results.profiles = profileResults;
      totalResults += profileResults.length;
    }

    // Search in projects
    if (type === 'all' || type === 'projects') {
      const projectResults = await Project.find({
        $text: { $search: searchQuery }
      }, {
        score: { $meta: 'textScore' }
      })
      .sort({ score: { $meta: 'textScore' } })
      .skip(skip)
      .limit(parseInt(limit))
      .select('title description skills startDate endDate links featured')
      .lean();

      results.projects = projectResults;
      totalResults += projectResults.length;
    }

    // Search in skills
    if (type === 'all' || type === 'skills') {
      const skillResults = await Skill.find({
        $text: { $search: searchQuery }
      }, {
        score: { $meta: 'textScore' }
      })
      .sort({ score: { $meta: 'textScore' } })
      .skip(skip)
      .limit(parseInt(limit))
      .select('name category proficiency usageCount')
      .lean();

      results.skills = skillResults;
      totalResults += skillResults.length;
    }

    // If searching all types, limit total results per type
    if (type === 'all') {
      const limitPerType = Math.ceil(parseInt(limit) / 3);
      
      if (results.profiles) {
        results.profiles = results.profiles.slice(0, limitPerType);
      }
      if (results.projects) {
        results.projects = results.projects.slice(0, limitPerType);
      }
      if (results.skills) {
        results.skills = results.skills.slice(0, limitPerType);
      }
    }

    logger.info(`Search completed successfully. Query: "${searchQuery}", Type: ${type}, Results: ${totalResults}`);
    
    res.json({
      query: searchQuery,
      type,
      results,
      totalResults,
      pagination: {
        currentPage: parseInt(page),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    logger.error('Error performing search:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/search/skills - Search skills by name or category
router.get('/skills', [
  query('q').trim().isLength({ min: 1 }).withMessage('Search query is required'),
  query('category').optional().isIn(['programming', 'framework', 'database', 'tool', 'language', 'other']),
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const { q: searchQuery, category, page = 1, limit = 20 } = req.query;
    
    // Build search filter
    const filter = {
      $or: [
        { name: { $regex: searchQuery, $options: 'i' } },
        { category: { $regex: searchQuery, $options: 'i' } }
      ]
    };
    
    if (category) {
      filter.category = category;
    }

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Execute search with pagination
    const skills = await Skill.find(filter)
      .sort({ usageCount: -1, name: 1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('name category proficiency usageCount')
      .lean();

    // Get total count for pagination
    const total = await Skill.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);

    logger.info(`Skills search completed successfully. Query: "${searchQuery}", Category: ${category || 'all'}, Results: ${total}`);
    
    res.json({
      query: searchQuery,
      category: category || 'all',
      skills,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        total,
        limit: parseInt(limit),
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    logger.error('Error searching skills:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/search/projects - Search projects by title, description, or skills
router.get('/projects', [
  query('q').trim().isLength({ min: 1 }).withMessage('Search query is required'),
  query('skill').optional().trim(),
  query('featured').optional().isBoolean(),
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const { q: searchQuery, skill, featured, page = 1, limit = 20 } = req.query;
    
    // Build search filter
    const filter = {
      $or: [
        { title: { $regex: searchQuery, $options: 'i' } },
        { description: { $regex: searchQuery, $options: 'i' } },
        { skills: { $regex: searchQuery, $options: 'i' } }
      ]
    };
    
    if (skill) {
      filter.skills = { $in: [skill.toLowerCase()] };
    }
    
    if (featured !== undefined) {
      filter.featured = featured === 'true';
    }

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Execute search with pagination
    const projects = await Project.find(filter)
      .sort({ startDate: -1, title: 1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('title description skills startDate endDate links featured')
      .lean();

    // Get total count for pagination
    const total = await Project.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);

    logger.info(`Projects search completed successfully. Query: "${searchQuery}", Skill: ${skill || 'all'}, Results: ${total}`);
    
    res.json({
      query: searchQuery,
      skill: skill || 'all',
      featured: featured !== undefined ? featured : 'all',
      projects,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        total,
        limit: parseInt(limit),
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    logger.error('Error searching projects:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/search/suggestions - Get search suggestions
router.get('/suggestions', [
  query('q').trim().isLength({ min: 1 }).withMessage('Search query is required'),
  query('limit').optional().isInt({ min: 1, max: 20 }).withMessage('Limit must be between 1 and 20')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const { q: searchQuery, limit = 10 } = req.query;
    
    // Get suggestions from different collections
    const [skillSuggestions, projectSuggestions] = await Promise.all([
      Skill.find({
        name: { $regex: searchQuery, $options: 'i' }
      })
      .sort({ usageCount: -1 })
      .limit(Math.ceil(limit / 2))
      .select('name category')
      .lean(),
      
      Project.find({
        title: { $regex: searchQuery, $options: 'i' }
      })
      .sort({ startDate: -1 })
      .limit(Math.ceil(limit / 2))
      .select('title skills')
      .lean()
    ]);

    const suggestions = [
      ...skillSuggestions.map(s => ({ type: 'skill', value: s.name, category: s.category })),
      ...projectSuggestions.map(p => ({ type: 'project', value: p.title, skills: p.skills }))
    ];

    // Sort by relevance (exact matches first, then partial matches)
    suggestions.sort((a, b) => {
      const aExact = a.value.toLowerCase() === searchQuery.toLowerCase();
      const bExact = b.value.toLowerCase() === searchQuery.toLowerCase();
      
      if (aExact && !bExact) return -1;
      if (!aExact && bExact) return 1;
      
      return a.value.toLowerCase().indexOf(searchQuery.toLowerCase()) - b.value.toLowerCase().indexOf(searchQuery.toLowerCase());
    });

    logger.info(`Search suggestions generated successfully. Query: "${searchQuery}", Suggestions: ${suggestions.length}`);
    
    res.json({
      query: searchQuery,
      suggestions: suggestions.slice(0, limit)
    });
  } catch (error) {
    logger.error('Error generating search suggestions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
