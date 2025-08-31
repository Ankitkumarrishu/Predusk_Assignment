const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');
const Profile = require('../models/Profile');

// Test credentials
const TEST_CREDENTIALS = {
  username: 'admin',
  password: 'password123'
};

describe('Profile Endpoints', () => {
  beforeAll(async () => {
    // Connect to test database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/predusk_test');
  });

  afterAll(async () => {
    // Clean up and disconnect
    await Profile.deleteMany({});
    await mongoose.disconnect();
  });

  beforeEach(async () => {
    // Clear profile data before each test
    await Profile.deleteMany({});
  });

  describe('GET /api/profile', () => {
    test('should return 404 when no profile exists', async () => {
      const response = await request(app)
        .get('/api/profile')
        .expect(404);

      expect(response.body).toHaveProperty('error', 'Profile not found');
    });

    test('should return profile when it exists', async () => {
      const profileData = {
        name: 'Test User',
        email: 'test@example.com',
        bio: 'Test bio'
      };

      await Profile.create(profileData);

      const response = await request(app)
        .get('/api/profile')
        .expect(200);

      expect(response.body).toHaveProperty('name', profileData.name);
      expect(response.body).toHaveProperty('email', profileData.email);
      expect(response.body).toHaveProperty('bio', profileData.bio);
    });
  });

  describe('POST /api/profile', () => {
    test('should create profile with valid data and auth', async () => {
      const profileData = {
        name: 'Test User',
        email: 'test@example.com',
        bio: 'Test bio'
      };

      const response = await request(app)
        .post('/api/profile')
        .auth(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password)
        .send(profileData)
        .expect(201);

      expect(response.body).toHaveProperty('name', profileData.name);
      expect(response.body).toHaveProperty('email', profileData.email);
      expect(response.body).toHaveProperty('bio', profileData.bio);
      expect(response.body).toHaveProperty('_id');
    });

    test('should return 401 without authentication', async () => {
      const profileData = {
        name: 'Test User',
        email: 'test@example.com'
      };

      await request(app)
        .post('/api/profile')
        .send(profileData)
        .expect(401);
    });

    test('should return 409 when profile already exists', async () => {
      const profileData = {
        name: 'Test User',
        email: 'test@example.com'
      };

      // Create first profile
      await request(app)
        .post('/api/profile')
        .auth(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password)
        .send(profileData)
        .expect(201);

      // Try to create second profile
      await request(app)
        .post('/api/profile')
        .auth(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password)
        .send(profileData)
        .expect(409);
    });

    test('should validate required fields', async () => {
      const invalidData = {
        name: '',
        email: 'invalid-email'
      };

      const response = await request(app)
        .post('/api/profile')
        .auth(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password)
        .send(invalidData)
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Validation failed');
      expect(response.body.details).toBeInstanceOf(Array);
    });
  });

  describe('PUT /api/profile', () => {
    test('should update existing profile with valid data and auth', async () => {
      // Create profile first
      const profileData = {
        name: 'Test User',
        email: 'test@example.com'
      };

      await Profile.create(profileData);

      // Update profile
      const updateData = {
        name: 'Updated User',
        bio: 'Updated bio'
      };

      const response = await request(app)
        .put('/api/profile')
        .auth(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password)
        .send(updateData)
        .expect(200);

      expect(response.body).toHaveProperty('name', updateData.name);
      expect(response.body).toHaveProperty('bio', updateData.bio);
      expect(response.body).toHaveProperty('email', profileData.email); // Should remain unchanged
    });

    test('should return 404 when profile does not exist', async () => {
      const updateData = {
        name: 'Updated User'
      };

      await request(app)
        .put('/api/profile')
        .auth(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password)
        .send(updateData)
        .expect(404);
    });

    test('should return 401 without authentication', async () => {
      const updateData = {
        name: 'Updated User'
      };

      await request(app)
        .put('/api/profile')
        .send(updateData)
        .expect(401);
    });
  });

  describe('PATCH /api/profile', () => {
    test('should partially update profile with valid data and auth', async () => {
      // Create profile first
      const profileData = {
        name: 'Test User',
        email: 'test@example.com',
        bio: 'Original bio'
      };

      await Profile.create(profileData);

      // Partial update
      const updateData = {
        bio: 'Updated bio'
      };

      const response = await request(app)
        .patch('/api/profile')
        .auth(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password)
        .send(updateData)
        .expect(200);

      expect(response.body).toHaveProperty('bio', updateData.bio);
      expect(response.body).toHaveProperty('name', profileData.name); // Should remain unchanged
      expect(response.body).toHaveProperty('email', profileData.email); // Should remain unchanged
    });

    test('should return 404 when profile does not exist', async () => {
      const updateData = {
        bio: 'Updated bio'
      };

      await request(app)
        .patch('/api/profile')
        .auth(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password)
        .send(updateData)
        .expect(404);
    });
  });

  describe('DELETE /api/profile', () => {
    test('should delete profile with auth', async () => {
      // Create profile first
      const profileData = {
        name: 'Test User',
        email: 'test@example.com'
      };

      await Profile.create(profileData);

      // Delete profile
      await request(app)
        .delete('/api/profile')
        .auth(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password)
        .expect(200);

      // Verify profile is deleted
      const response = await request(app)
        .get('/api/profile')
        .expect(404);

      expect(response.body).toHaveProperty('error', 'Profile not found');
    });

    test('should return 404 when profile does not exist', async () => {
      await request(app)
        .delete('/api/profile')
        .auth(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password)
        .expect(404);
    });

    test('should return 401 without authentication', async () => {
      await request(app)
        .delete('/api/profile')
        .expect(401);
    });
  });
});
