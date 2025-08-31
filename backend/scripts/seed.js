const mongoose = require('mongoose');
const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const User = require('../models/User');
const logger = require('../utils/logger');
require('dotenv').config();

// Sample data
const sampleSkills = [
  { name: 'javascript', category: 'programming', proficiency: 'expert', usageCount: 15 },
  { name: 'python', category: 'programming', proficiency: 'advanced', usageCount: 12 },
  { name: 'react', category: 'framework', proficiency: 'expert', usageCount: 18 },
  { name: 'node.js', category: 'framework', proficiency: 'advanced', usageCount: 14 },
  { name: 'express', category: 'framework', proficiency: 'advanced', usageCount: 12 },
  { name: 'mongodb', category: 'database', proficiency: 'advanced', usageCount: 10 },
  { name: 'postgresql', category: 'database', proficiency: 'intermediate', usageCount: 8 },
  { name: 'docker', category: 'tool', proficiency: 'intermediate', usageCount: 6 },
  { name: 'git', category: 'tool', proficiency: 'expert', usageCount: 20 },
  { name: 'aws', category: 'tool', proficiency: 'intermediate', usageCount: 7 },
  { name: 'typescript', category: 'programming', proficiency: 'advanced', usageCount: 11 },
  { name: 'next.js', category: 'framework', proficiency: 'advanced', usageCount: 9 },
  { name: 'tailwind css', category: 'framework', proficiency: 'advanced', usageCount: 8 },
  { name: 'graphql', category: 'tool', proficiency: 'intermediate', usageCount: 5 },
  { name: 'redis', category: 'database', proficiency: 'intermediate', usageCount: 4 }
];

const sampleProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, payment integration, and admin dashboard.',
    skills: ['react', 'node.js', 'mongodb', 'express', 'javascript'],
    startDate: new Date('2023-01-01'),
    endDate: new Date('2023-06-01'),
    featured: true,
    links: {
      github: 'https://github.com/username/ecommerce-platform',
      live: 'https://ecommerce-demo.com',
      demo: 'https://demo.ecommerce-demo.com'
    }
  },
  {
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, team collaboration, and progress tracking. Built with React, Socket.io, and PostgreSQL.',
    skills: ['react', 'node.js', 'postgresql', 'socket.io', 'typescript'],
    startDate: new Date('2023-03-01'),
    endDate: new Date('2023-08-01'),
    featured: true,
    links: {
      github: 'https://github.com/username/task-manager',
      live: 'https://task-manager-app.com',
      demo: 'https://demo.task-manager-app.com'
    }
  },
  {
    title: 'AI Chatbot',
    description: 'An intelligent chatbot powered by machine learning algorithms. Features natural language processing, sentiment analysis, and integration with various messaging platforms.',
    skills: ['python', 'machine learning', 'nlp', 'flask', 'docker'],
    startDate: new Date('2023-05-01'),
    endDate: new Date('2023-10-01'),
    featured: false,
    links: {
      github: 'https://github.com/username/ai-chatbot',
      demo: 'https://demo.ai-chatbot.com'
    }
  },
  {
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio website built with Next.js and Tailwind CSS. Features dark mode, animations, and SEO optimization.',
    skills: ['next.js', 'tailwind css', 'javascript', 'react'],
    startDate: new Date('2023-07-01'),
    endDate: new Date('2023-09-01'),
    featured: false,
    links: {
      github: 'https://github.com/username/portfolio',
      live: 'https://myportfolio.com'
    }
  },
  {
    title: 'API Gateway Service',
    description: 'A microservices API gateway built with Node.js and Express. Features include rate limiting, authentication, request/response transformation, and monitoring.',
    skills: ['node.js', 'express', 'redis', 'docker', 'aws'],
    startDate: new Date('2023-09-01'),
    endDate: new Date('2024-01-01'),
    featured: true,
    links: {
      github: 'https://github.com/username/api-gateway',
      demo: 'https://api-gateway-demo.com'
    }
  }
];

const sampleProfile = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  bio: 'Full-stack software engineer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and emerging technologies. Specialized in JavaScript/TypeScript ecosystem and cloud-native development.',
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of Technology',
      year: 2019,
      gpa: 3.8
    },
    {
      degree: 'Master of Science in Software Engineering',
      institution: 'Tech Institute',
      year: 2021,
      gpa: 3.9
    }
  ],
  workExperience: [
    {
      title: 'Senior Software Engineer',
      company: 'TechCorp Inc.',
      startDate: new Date('2022-01-01'),
      current: true,
      description: 'Leading development of microservices architecture, mentoring junior developers, and implementing best practices for code quality and deployment.'
    },
    {
      title: 'Full-Stack Developer',
      company: 'StartupXYZ',
      startDate: new Date('2020-06-01'),
      endDate: new Date('2021-12-31'),
      description: 'Built and maintained multiple web applications using React, Node.js, and various cloud services. Collaborated with cross-functional teams.'
    },
    {
      title: 'Junior Developer',
      company: 'WebSolutions Ltd.',
      startDate: new Date('2019-08-01'),
      endDate: new Date('2020-05-31'),
      description: 'Developed frontend components and backend APIs. Participated in code reviews and agile development processes.'
    }
  ],
  links: {
    github: 'https://github.com/johndoe',
    linkedin: 'https://linkedin.com/in/johndoe',
    portfolio: 'https://johndoe.dev'
  }
};

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/predusk_playground');
    logger.info('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      Profile.deleteMany({}),
      Project.deleteMany({}),
      Skill.deleteMany({}),
      User.deleteMany({})
    ]);
    logger.info('Cleared existing data');

    // Insert skills
    const createdSkills = await Skill.insertMany(sampleSkills);
    logger.info(`Inserted ${createdSkills.length} skills`);

    // Insert projects
    const createdProjects = await Project.insertMany(sampleProjects);
    logger.info(`Inserted ${createdProjects.length} projects`);

    // Insert profile
    const createdProfile = await Profile.create(sampleProfile);
    logger.info('Inserted profile');

    // Create default admin user
    const adminUser = new User({
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
      profile: {
        name: 'Admin User'
      }
    });
    await adminUser.save();
    logger.info('Created admin user: admin@example.com / password123');

    // Update skill usage counts and project references
    for (const project of createdProjects) {
      for (const skillName of project.skills) {
        await Skill.findOneAndUpdate(
          { name: skillName },
          { 
            $inc: { usageCount: 1 },
            $addToSet: { projects: project._id }
          }
        );
      }
    }

    logger.info('Database seeded successfully!');
    logger.info(`Profile: ${createdProfile.name} (${createdProfile.email})`);
    logger.info(`Projects: ${createdProjects.length} projects created`);
    logger.info(`Skills: ${createdSkills.length} skills created`);
    logger.info(`Users: Admin user created (admin@example.com)`);

    // Display sample data
    console.log('\n=== SAMPLE DATA ===');
    console.log(`Profile: ${createdProfile.name}`);
    console.log(`Projects: ${createdProjects.map(p => p.title).join(', ')}`);
    console.log(`Top Skills: ${createdSkills.slice(0, 5).map(s => s.name).join(', ')}`);
    console.log(`Admin User: admin@example.com / password123`);
    console.log('\nDatabase seeding completed successfully!');

  } catch (error) {
    logger.error('Error seeding database:', error);
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    logger.info('Disconnected from MongoDB');
    process.exit(0);
  }
}

// Run the seed function
seedDatabase();
