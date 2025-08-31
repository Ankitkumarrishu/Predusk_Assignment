const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testAPI() {
  try {
    console.log('🧪 Testing Backend API Integration...\n');

    // Test 1: Health Check
    console.log('1. Testing Health Check...');
    try {
      const healthResponse = await axios.get('http://localhost:5000/health');
      console.log('✅ Health Check:', healthResponse.data);
    } catch (error) {
      console.log('❌ Health Check Failed:', error.message);
    }

    // Test 2: User Registration
    console.log('\n2. Testing User Registration...');
    try {
      const signupResponse = await axios.post(`${API_BASE}/auth/signup`, {
        email: 'test@example.com',
        password: 'password123'
      });
      console.log('✅ User Registration:', {
        message: signupResponse.data.message,
        user: signupResponse.data.user.email,
        hasToken: !!signupResponse.data.accessToken
      });
      
      const accessToken = signupResponse.data.accessToken;
      
      // Test 3: User Login
      console.log('\n3. Testing User Login...');
      try {
        const loginResponse = await axios.post(`${API_BASE}/auth/login`, {
          email: 'test@example.com',
          password: 'password123'
        });
        console.log('✅ User Login:', {
          message: loginResponse.data.message,
          user: loginResponse.data.user.email,
          hasToken: !!loginResponse.data.accessToken
        });
      } catch (error) {
        console.log('❌ User Login Failed:', error.response?.data?.message || error.message);
      }

      // Test 4: Create Profile (with auth)
      console.log('\n4. Testing Profile Creation...');
      try {
        const profileResponse = await axios.post(`${API_BASE}/profile`, {
          name: 'Test User',
          email: 'test@example.com',
          linkedin: 'https://linkedin.com/in/testuser',
          github: 'https://github.com/testuser',
          portfolio: 'https://testuser.com'
        }, {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        console.log('✅ Profile Creation:', {
          name: profileResponse.data.name,
          email: profileResponse.data.email,
          hasLinkedin: !!profileResponse.data.linkedin,
          hasGithub: !!profileResponse.data.github,
          hasPortfolio: !!profileResponse.data.portfolio
        });
      } catch (error) {
        console.log('❌ Profile Creation Failed:', error.response?.data?.message || error.message);
      }

      // Test 5: Create Skill (with auth)
      console.log('\n5. Testing Skill Creation...');
      try {
        const skillResponse = await axios.post(`${API_BASE}/skills`, {
          title: 'JavaScript',
          proficiencyLevel: 'advanced',
          experience: '5+ years of experience'
        }, {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        console.log('✅ Skill Creation:', {
          title: skillResponse.data.title,
          proficiencyLevel: skillResponse.data.proficiencyLevel,
          experience: skillResponse.data.experience
        });
      } catch (error) {
        console.log('❌ Skill Creation Failed:', error.response?.data?.message || error.message);
      }

      // Test 6: Create Project (with auth)
      console.log('\n6. Testing Project Creation...');
      try {
        const projectResponse = await axios.post(`${API_BASE}/projects`, {
          title: 'Test Project',
          description: 'This is a test project for API testing',
          links: 'https://github.com/testuser/testproject'
        }, {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        console.log('✅ Project Creation:', {
          title: projectResponse.data.title,
          description: projectResponse.data.description,
          hasLinks: !!projectResponse.data.links
        });
      } catch (error) {
        console.log('❌ Project Creation Failed:', error.response?.data?.message || error.message);
      }

      // Test 7: Get Profile (with auth)
      console.log('\n7. Testing Profile Retrieval...');
      try {
        const profileGetResponse = await axios.get(`${API_BASE}/profile`, {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        console.log('✅ Profile Retrieval:', {
          name: profileGetResponse.data.name,
          email: profileGetResponse.data.email
        });
      } catch (error) {
        console.log('❌ Profile Retrieval Failed:', error.response?.data?.message || error.message);
      }

      // Test 8: Get Skills (with auth)
      console.log('\n8. Testing Skills Retrieval...');
      try {
        const skillsResponse = await axios.get(`${API_BASE}/skills`, {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        console.log('✅ Skills Retrieval:', {
          count: skillsResponse.data.count,
          skills: skillsResponse.data.skills.length
        });
      } catch (error) {
        console.log('❌ Skills Retrieval Failed:', error.response?.data?.message || error.message);
      }

      // Test 9: Get Projects (with auth)
      console.log('\n9. Testing Projects Retrieval...');
      try {
        const projectsResponse = await axios.get(`${API_BASE}/projects`, {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        console.log('✅ Projects Retrieval:', {
          count: projectsResponse.data.count,
          projects: projectsResponse.data.projects.length
        });
      } catch (error) {
        console.log('❌ Projects Retrieval Failed:', error.response?.data?.message || error.message);
      }

    } catch (error) {
      console.log('❌ User Registration Failed:', error.response?.data?.message || error.message);
    }

    console.log('\n🎉 API Testing Complete!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testAPI();
