# Portfolio Generator Backend

A robust Node.js/Express API for the Portfolio Generator application with authentication, portfolio management, and sharing features.

## Features

- 🔐 **Authentication & Authorization**
  - User registration and login
  - JWT-based authentication
  - Password hashing with bcrypt
  - Input validation and sanitization
  - Rate limiting for security

- 📊 **Portfolio Management**
  - CRUD operations for portfolios
  - Personal information, experience, education, skills, and projects
  - Portfolio templates and themes
  - Data persistence with MongoDB

- 🔗 **Portfolio Sharing**
  - Generate shareable links
  - Public portfolio viewing
  - View tracking
  - Privacy controls

- 🛡️ **Security Features**
  - Helmet for security headers
  - CORS configuration
  - Rate limiting
  - Input validation
  - Environment-based configuration

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

## Installation

1. **Clone and navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/portfolio-generator
   JWT_SECRET=your-super-secure-jwt-secret
   FRONTEND_URL=http://localhost:4200
   ```

4. **Start MongoDB:**
   - Local: `mongod`
   - Or use MongoDB Atlas (cloud)

5. **Run the application:**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /signup` - Register a new user
- `POST /login` - Login user
- `GET /me` - Get current user profile
- `POST /logout` - Logout user

### Portfolio Routes (`/api/portfolio`)

- `GET /` - Get user's portfolio
- `PUT /` - Update user's portfolio
- `POST /share` - Generate shareable link
- `GET /share/:shareId` - Get shared portfolio (public)
- `DELETE /share` - Disable portfolio sharing

### Health Check

- `GET /api/health` - API health status

## Request/Response Examples

### User Registration
```bash
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

### User Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

### Update Portfolio
```bash
PUT /api/portfolio
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "personalInfo": {
    "name": "John Doe",
    "title": "Full Stack Developer",
    "email": "john@example.com",
    "summary": "Passionate developer with 5 years of experience..."
  },
  "experience": [...],
  "education": [...],
  "skills": [...],
  "projects": [...]
}
```

## Data Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  isVerified: Boolean,
  preferences: Object,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Portfolio Model
```javascript
{
  userId: ObjectId (ref: User),
  personalInfo: Object,
  experience: Array,
  education: Array,
  skills: Array,
  projects: Array,
  template: Object,
  isPublic: Boolean,
  shareId: String (unique),
  views: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## Security Features

- **Password Security**: Bcrypt hashing with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Prevents brute force attacks
- **Input Validation**: Express-validator for request validation
- **CORS**: Configured for frontend integration
- **Helmet**: Security headers middleware

## Error Handling

The API returns consistent error responses:

```javascript
{
  "success": false,
  "message": "Error description",
  "errors": [] // Validation errors if applicable
}
```

## Development

### Running Tests
```bash
npm test
```

### Code Structure
```
backend/
├── models/         # Mongoose schemas
├── routes/         # Express route handlers
├── middleware/     # Custom middleware
├── server.js       # Main application file
├── package.json    # Dependencies and scripts
└── .env           # Environment variables
```

### Adding New Features

1. Create model in `models/` if needed
2. Add routes in `routes/`
3. Add middleware in `middleware/` if needed
4. Update documentation

## Production Deployment

1. **Environment Setup:**
   - Set `NODE_ENV=production`
   - Use strong JWT secret
   - Configure production MongoDB URI
   - Set up proper CORS origins

2. **Security:**
   - Use HTTPS
   - Set up proper firewall rules
   - Use environment variables for secrets
   - Regular security updates

3. **Monitoring:**
   - Set up logging
   - Monitor API performance
   - Database monitoring

## License

MIT License
