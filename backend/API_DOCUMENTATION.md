# Predusk Tech Assessment API Documentation

## Overview
This API provides a simplified single-user system for managing profiles, projects, and skills in a developer portfolio.

## Base URL
```
http://localhost:5000/api
```

## Authentication
All endpoints except authentication require JWT tokens. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### Authentication
#### POST /auth/signup
Create a new user account.
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

#### POST /auth/login
Login to get access token.
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Profile Management (Private - Requires Auth)
#### GET /profile
Get the user's profile.
- **Auth Required**: Yes
- **Response**: Profile object with name, email, linkedin, github, portfolio

#### POST /profile
Create or update the user's profile.
- **Auth Required**: Yes
- **Body**:
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "linkedin": "https://linkedin.com/in/johndoe",
  "github": "https://github.com/johndoe",
  "portfolio": "https://johndoe.dev"
}
```

#### DELETE /profile
Delete the user's profile.
- **Auth Required**: Yes

### Skills Management (Private - Requires Auth)
#### GET /skills
Get all skills.
- **Auth Required**: Yes
- **Response**: Array of skills with title, proficiencyLevel, experience

#### POST /skills
Add a new skill.
- **Auth Required**: Yes
- **Body**:
```json
{
  "title": "React",
  "proficiencyLevel": "advanced",
  "experience": "3+ years of experience"
}
```

#### PUT /skills/:id
Update an existing skill.
- **Auth Required**: Yes
- **Body**: Same as POST

#### DELETE /skills/:id
Delete a skill.
- **Auth Required**: Yes

### Project Management (Private - Requires Auth)
#### GET /projects
Get all projects.
- **Auth Required**: Yes
- **Response**: Array of projects with title, description, links

#### GET /projects/:id
Get a specific project by ID.
- **Auth Required**: Yes
- **Response**: Project object

#### POST /projects
Add a new project.
- **Auth Required**: Yes
- **Body**:
```json
{
  "title": "Project Title",
  "description": "Project description",
  "links": "https://github.com/user/project"
}
```

#### PUT /projects/:id
Update an existing project.
- **Auth Required**: Yes
- **Body**: Same as POST

#### DELETE /projects/:id
Delete a project.
- **Auth Required**: Yes

## Data Models

### Profile
```json
{
  "name": "String (required, max: 100)",
  "email": "String (required, valid email)",
  "linkedin": "String (optional, LinkedIn profile URL)",
  "github": "String (optional, GitHub profile URL)",
  "portfolio": "String (optional, Portfolio URL)"
}
```

### Skill
```json
{
  "title": "String (required, max: 100)",
  "proficiencyLevel": "String (beginner|intermediate|advanced|expert, default: intermediate)",
  "experience": "String (optional, max: 200)"
}
```

### Project
```json
{
  "title": "String (required, max: 200)",
  "description": "String (required, max: 1000)",
  "links": "String (optional, max: 500)"
}
```

## Error Responses
All endpoints return consistent error responses:
```json
{
  "error": "Error type",
  "message": "Human-readable error message",
  "details": "Additional error details (optional)"
}
```

## Success Responses
Successful operations return the requested data or confirmation messages:
```json
{
  "message": "Operation completed successfully",
  "data": "Result data (if applicable)"
}
```

## Authentication Flow
1. **Signup**: Create account with email and password
2. **Login**: Get JWT token
3. **Use Token**: Include token in Authorization header for all subsequent requests

## Rate Limiting
API requests are rate-limited to prevent abuse. Limits are applied per IP address.

## CORS
The API supports CORS for cross-origin requests from web applications.

## Testing
Use the provided test data script to populate the database with sample data:
```bash
node scripts/testData.js
```

This will create a test user with credentials:
- Email: test@example.com
- Password: password123

## Security Features
- Password hashing with bcrypt
- JWT-based authentication
- Protected routes requiring authentication
- Input validation and sanitization
- Rate limiting
- CORS protection
