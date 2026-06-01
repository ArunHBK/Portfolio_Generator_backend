# Portfolio Generator Backend API Testing

## Base URL
```
http://localhost:5000/api
```

## Authentication APIs

### 1. User Registration (Signup)
```bash
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "jwt-token-here",
    "user": {
      "id": "user-id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "preferences": {
        "theme": "light",
        "notifications": true
      },
      "createdAt": "2025-08-10T..."
    }
  }
}
```

### 2. User Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "jwt-token-here",
    "user": {
      "id": "user-id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "preferences": {...},
      "lastLogin": "2025-08-10T...",
      "createdAt": "2025-08-10T..."
    }
  }
}
```

### 3. Get Current User Profile
```bash
GET /api/auth/me
Authorization: Bearer your-jwt-token-here
```

### 4. Logout
```bash
POST /api/auth/logout
```

## Portfolio APIs (Requires Authentication)

### 1. Get User Portfolio
```bash
GET /api/portfolio
Authorization: Bearer your-jwt-token-here
```

### 2. Update Portfolio
```bash
PUT /api/portfolio
Authorization: Bearer your-jwt-token-here
Content-Type: application/json

{
  "personalInfo": {
    "name": "John Doe",
    "title": "Full Stack Developer",
    "email": "john@example.com",
    "phone": "+1 555-123-4567",
    "location": "New York, NY",
    "summary": "Passionate developer with 5 years of experience...",
    "linkedin": "https://linkedin.com/in/johndoe",
    "github": "https://github.com/johndoe",
    "website": "https://johndoe.dev",
    "socialLinks": {
      "twitter": "https://twitter.com/johndoe",
      "instagram": "https://instagram.com/johndoe"
    }
  },
  "experience": [
    {
      "company": "Tech Corp",
      "position": "Senior Developer",
      "startDate": "2022-01-01",
      "endDate": null,
      "current": true,
      "description": "Lead development of web applications",
      "achievements": [
        "Improved performance by 40%",
        "Led team of 5 developers"
      ],
      "technologies": ["React", "Node.js", "MongoDB"]
    }
  ],
  "education": [
    {
      "institution": "University of Technology",
      "degree": "Bachelor of Science",
      "field": "Computer Science",
      "startDate": "2018-09-01",
      "endDate": "2022-05-01",
      "current": false,
      "gpa": "3.8",
      "description": "Focus on software engineering"
    }
  ],
  "skills": [
    {
      "name": "JavaScript",
      "level": "Expert",
      "category": "Programming Languages"
    },
    {
      "name": "React",
      "level": "Advanced",
      "category": "Frontend Frameworks"
    }
  ],
  "projects": [
    {
      "name": "E-commerce Platform",
      "description": "Full-stack e-commerce solution with React and Node.js",
      "technologies": ["React", "Node.js", "MongoDB", "Stripe"],
      "liveUrl": "https://myproject.com",
      "githubUrl": "https://github.com/johndoe/ecommerce",
      "featured": true,
      "startDate": "2023-01-01",
      "endDate": "2023-06-01"
    }
  ]
}
```

### 3. Generate Shareable Link
```bash
POST /api/portfolio/share
Authorization: Bearer your-jwt-token-here
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Portfolio sharing enabled",
  "data": {
    "shareId": "abc123def456",
    "shareUrl": "http://localhost:4200/share/abc123def456"
  }
}
```

### 4. Get Shared Portfolio (Public)
```bash
GET /api/portfolio/share/abc123def456
```

### 5. Disable Portfolio Sharing
```bash
DELETE /api/portfolio/share
Authorization: Bearer your-jwt-token-here
```

## Health Check

### Check API Status
```bash
GET /api/health
```

**Expected Response:**
```json
{
  "status": "OK",
  "message": "Portfolio Generator API is running",
  "timestamp": "2025-08-10T..."
}
```

## Error Responses

### Validation Error
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "type": "field",
      "msg": "Password must be at least 6 characters long",
      "path": "password",
      "location": "body"
    }
  ]
}
```

### Authentication Error
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### Authorization Error
```json
{
  "success": false,
  "message": "Access denied. No token provided."
}
```

## Testing with cURL

### Register a new user:
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123"
  }'
```

### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }'
```

### Get portfolio (replace TOKEN with actual token):
```bash
curl -X GET http://localhost:5000/api/portfolio \
  -H "Authorization: Bearer TOKEN"
```

## Testing with Postman

1. **Import Collection**: Create a new Postman collection
2. **Set Environment Variables**:
   - `baseUrl`: `http://localhost:5000/api`
   - `authToken`: (will be set after login)

3. **Test Flow**:
   1. Register user → Save token
   2. Login → Verify token
   3. Get profile → Verify user data
   4. Update portfolio → Verify changes
   5. Share portfolio → Get share link
   6. Test public access → Verify sharing works

## Rate Limiting

- Authentication endpoints: 5 requests per 15 minutes per IP
- General endpoints: 100 requests per 15 minutes per IP

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Rate limiting
- CORS protection
- Security headers with Helmet
