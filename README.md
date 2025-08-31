# Predusk Tech Assessment Playground

A comprehensive MERN stack application for managing candidate profiles, projects, and skills. Built with modern technologies and best practices including authentication, logging, rate limiting, and comprehensive testing.

## 🚀 Features

### Backend & API
- **Profile Management**: CRUD operations for candidate profiles with education, work experience, and social links
- **Project Management**: Full project lifecycle with skills tracking and filtering
- **Skills System**: Categorized skills with proficiency levels and usage tracking
- **Advanced Search**: Full-text search across all entities with filtering and pagination
- **Authentication**: JWT-based authentication with refresh tokens
- **Rate Limiting**: Configurable rate limiting to prevent abuse
- **Logging**: Structured logging with Winston
- **Validation**: Comprehensive input validation with express-validator
- **Health Checks**: `/health` endpoint for monitoring

### Frontend
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Real-time Data**: Live updates and filtering
- **Search Interface**: Advanced search with suggestions
- **Responsive Design**: Mobile-first approach
- **Interactive Components**: Dynamic filtering and pagination

### Database
- **MongoDB**: NoSQL database with Mongoose ODM
- **Optimized Schemas**: Proper indexing and validation
- **Data Relationships**: Efficient linking between entities
- **Sample Data**: Pre-populated with realistic candidate information

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Winston** - Logging
- **Jest** - Testing framework
- **Supertest** - API testing

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Lucide React** - Icon library

### DevOps & Tools
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Compression** - Response compression
- **Rate Limiting** - API protection
- **JWT Authentication** - Secure token-based authentication

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd predusk-tech-assessment
```

### 2. Install Dependencies
```bash
npm run install-all
```

### 3. Environment Setup
```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your configuration

# Required environment variables:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/predusk_playground
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=24h
JWT_REFRESH_EXPIRES_IN=7d
```

### 4. Start MongoDB
```bash
# Start MongoDB service
mongod
```

### 5. Seed the Database
```bash
cd backend
npm run seed
```

### 6. Start the Application
```bash
# Development mode (both frontend and backend)
npm run dev

# Or start separately:
npm run server    # Backend only
npm run client   # Frontend only
```

## 🌐 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
All write operations require JWT authentication. The API uses JWT tokens with refresh token support.

#### Authentication Endpoints
```
POST   /api/auth/register     - User registration
POST   /api/auth/login        - User login
POST   /api/auth/refresh      - Refresh access token
POST   /api/auth/logout       - User logout
GET    /api/auth/me           - Get current user profile
PUT    /api/auth/me           - Update user profile
PUT    /api/auth/change-password - Change password
```

#### Default Admin Account
- Email: `admin@example.com`
- Password: `password123`

#### Usage
Include the Authorization header in your requests:
```bash
Authorization: Bearer <access_token>
```

### Endpoints

#### Health Check
```
GET /health
Response: 200 OK
```

#### Profile
```
GET    /api/profile          - Get profile
POST   /api/profile          - Create profile (auth required)
PUT    /api/profile          - Update profile (auth required)
PATCH  /api/profile          - Partial update (auth required)
DELETE /api/profile          - Delete profile (auth required)
```

#### Projects
```
GET    /api/projects         - Get all projects
GET    /api/projects/:id     - Get project by ID
POST   /api/projects         - Create project (auth required)
PUT    /api/projects/:id     - Update project (auth required)
DELETE /api/projects/:id     - Delete project (auth required)

Query Parameters:
- skill: Filter by skill
- featured: Filter by featured status
- page: Page number for pagination
- limit: Items per page
- sort: Sort field (title, startDate, createdAt)
```

#### Skills
```
GET    /api/skills                    - Get all skills
GET    /api/skills/top                - Get top skills by usage
GET    /api/skills/category/:category - Get skills by category
GET    /api/skills/proficiency/:level - Get skills by proficiency
POST   /api/skills                    - Create skill (auth required)
PUT    /api/skills/:id                - Update skill (auth required)
DELETE /api/skills/:id                - Delete skill (auth required)

Query Parameters:
- category: programming, framework, database, tool, language, other
- proficiency: beginner, intermediate, advanced, expert
- page: Page number for pagination
- limit: Items per page
- sort: Sort field (name, usageCount, category, proficiency)
```

#### Search
```
GET /api/search              - Global search
GET /api/search/skills       - Search skills
GET /api/search/projects     - Search projects
GET /api/search/suggestions  - Get search suggestions

Query Parameters:
- q: Search query
- type: Search type (profile, projects, skills, all)
- page: Page number
- limit: Results per page
```

## 🗄️ Database Schema

### Profile Collection
```javascript
{
  name: String (required),
  email: String (required, unique),
  bio: String,
  education: [{
    degree: String,
    institution: String,
    year: Number,
    gpa: Number
  }],
  workExperience: [{
    title: String,
    company: String,
    startDate: Date,
    endDate: Date,
    current: Boolean,
    description: String
  }],
  links: {
    github: String,
    linkedin: String,
    portfolio: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Project Collection
```javascript
{
  title: String (required),
  description: String (required),
  skills: [String],
  links: {
    github: String,
    live: String,
    demo: String
  },
  startDate: Date (required),
  endDate: Date,
  current: Boolean,
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Skill Collection
```javascript
{
  name: String (required, unique),
  category: String (enum),
  proficiency: String (enum),
  usageCount: Number,
  projects: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing

### Run Tests
```bash
cd backend
npm test
```

### Test Coverage
- Health endpoint tests
- Profile CRUD operations
- Authentication validation
- Input validation
- Error handling

## 📊 Sample Data

The application comes pre-populated with:
- **1 Candidate Profile**: John Doe with comprehensive background
- **5 Sample Projects**: E-commerce platform, task manager, AI chatbot, portfolio, API gateway
- **15 Skills**: JavaScript, Python, React, Node.js, MongoDB, etc.

## 🔧 Configuration

### Environment Variables
```bash
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/predusk_playground

# Authentication
BASIC_AUTH_USERNAME=admin
BASIC_AUTH_PASSWORD=password123

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
```

## 🚀 Deployment

### Production Build
```bash
# Build frontend
npm run build

# Start production server
npm start
```

### Environment Setup
- Set `NODE_ENV=production`
- Configure production MongoDB URI
- Update CORS origins
- Set secure authentication credentials

## 📱 Features in Detail

### Search & Filtering
- **Global Search**: Search across all entities
- **Skill-based Filtering**: Find projects by specific skills
- **Category Filtering**: Browse skills by category
- **Proficiency Filtering**: Filter skills by expertise level
- **Pagination**: Efficient data loading

### Data Management
- **Real-time Updates**: Immediate reflection of changes
- **Validation**: Comprehensive input validation
- **Error Handling**: User-friendly error messages
- **Data Integrity**: Referential integrity maintenance

### User Experience
- **Responsive Design**: Works on all device sizes
- **Loading States**: Clear feedback during operations
- **Error Recovery**: Easy retry mechanisms
- **Intuitive Navigation**: Clear information architecture

## 🔒 Security Features

- **Input Validation**: Sanitized user inputs
- **Rate Limiting**: Protection against abuse
- **CORS Configuration**: Controlled cross-origin access
- **Security Headers**: Helmet.js protection
- **Authentication**: Basic auth for write operations

## 📈 Performance Features

- **Database Indexing**: Optimized queries
- **Pagination**: Efficient data loading
- **Compression**: Reduced bandwidth usage
- **Caching**: Strategic data caching
- **Optimized Schemas**: Efficient data structures

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`

2. **Port Already in Use**
   - Change port in `.env` file
   - Kill existing processes

3. **CORS Errors**
   - Verify frontend URL in backend CORS config
   - Check proxy settings in frontend

4. **Authentication Issues**
   - Verify credentials in `.env`
   - Check basic auth middleware

### Debug Mode
```bash
# Enable debug logging
LOG_LEVEL=debug
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with modern web technologies
- Follows industry best practices
- Comprehensive testing and documentation
- Production-ready architecture

## 📞 Support

For questions or issues:
- Check the troubleshooting section
- Review API documentation
- Examine error logs
- Create an issue in the repository

---

**Happy Coding! 🚀**
