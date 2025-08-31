const mongoose = require('mongoose');
const User = require('../models/User');
const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const config = require('../config');

async function createTestData() {
  try {
    // Connect to database
    await mongoose.connect(config.database.uri);
    console.log('Connected to database');

    // Clear existing data
    await User.deleteMany({});
    await Profile.deleteMany({});
    await Project.deleteMany({});
    await Skill.deleteMany({});
    console.log('Cleared existing data');

    // Create test user
    const testUser = new User({
      email: 'test@example.com',
      password: 'password123'
    });
    await testUser.save();
    console.log('Created test user:', testUser.email);

    // Create test profile
    const testProfile = new Profile({
      name: 'John Doe',
      email: 'john.doe@example.com',
      linkedin: 'https://linkedin.com/in/johndoe',
      github: 'https://github.com/johndoe',
      portfolio: 'https://johndoe.dev'
    });
    await testProfile.save();
    console.log('Created test profile for:', testProfile.name);

    // Create test projects
    const testProjects = [
      {
        title: 'E-commerce Platform',
        description: 'A full-stack e-commerce platform built with React and Node.js',
        links: 'https://github.com/johndoe/ecommerce'
      },
      {
        title: 'Task Management App',
        description: 'A collaborative task management application with real-time updates',
        links: 'https://github.com/johndoe/taskmanager'
      }
    ];

    for (const projectData of testProjects) {
      const project = new Project(projectData);
      await project.save();
      console.log('Created project:', project.title);
    }

    // Create test skills
    const testSkills = [
      { title: 'JavaScript', proficiencyLevel: 'expert', experience: '5+ years of experience' },
      { title: 'React', proficiencyLevel: 'advanced', experience: '4+ years of experience' },
      { title: 'Node.js', proficiencyLevel: 'advanced', experience: '3+ years of experience' },
      { title: 'MongoDB', proficiencyLevel: 'intermediate', experience: '2+ years of experience' },
      { title: 'Python', proficiencyLevel: 'beginner', experience: '1+ year of experience' }
    ];

    for (const skillData of testSkills) {
      const skill = new Skill(skillData);
      await skill.save();
      console.log('Created skill:', skill.title);
    }

    console.log('\n✅ Test data created successfully!');
    console.log('\nTest User Credentials:');
    console.log('Email:', testUser.email);
    console.log('Password: password123');
    console.log('\nYou can now test the API endpoints with this user.');

  } catch (error) {
    console.error('Error creating test data:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from database');
  }
}

// Run if called directly
if (require.main === module) {
  createTestData();
}

module.exports = { createTestData };
