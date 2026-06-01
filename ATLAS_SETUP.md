# MongoDB Atlas Setup Guide

## 📋 Complete Setup Instructions

### 1. Create MongoDB Atlas Account
1. Visit [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Click "Try Free" 
3. Sign up with email or Google/GitHub
4. Verify your email address

### 2. Create a Free Cluster
1. **Build a Database** → Click "Build a Database"
2. **Select Plan**: Choose **M0 Sandbox (FREE)**
   - 512 MB storage
   - Shared CPU/RAM
   - Perfect for development
3. **Cloud Provider**: Select AWS, Google Cloud, or Azure
4. **Region**: Choose the region closest to you
5. **Cluster Name**: Enter `portfolio-generator` (or any name)
6. Click **"Create Cluster"**

### 3. Create Database User
1. **Security Quickstart** will appear
2. **Authentication**: Select "Username and Password"
3. **Create User**:
   ```
   Username: portfolioUser
   Password: [Generate secure password]
   ```
   **⚠️ IMPORTANT**: Save these credentials securely!

### 4. Configure Network Access
1. **IP Access List**: Choose one option:
   - **Development**: "Add My Current IP Address"
   - **Testing**: Add `0.0.0.0/0` (allows from anywhere)
   - **Production**: Add specific IP addresses

### 5. Get Connection String
1. Click **"Connect"** on your cluster
2. Select **"Drivers"**
3. Choose **"Node.js"** and latest version
4. **Copy the connection string**:
   ```
   mongodb+srv://portfolioUser:<password>@portfolio-generator.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 6. Update Your Backend

#### Replace Connection String in `.env`:
```env
# Replace with your actual Atlas connection string
MONGODB_URI=mongodb+srv://portfolioUser:YOUR_PASSWORD@portfolio-generator.xxxxx.mongodb.net/portfolio-generator?retryWrites=true&w=majority
```

#### Example with Real Values:
```env
MONGODB_URI=mongodb+srv://portfolioUser:MySecurePass123@portfolio-generator.a1b2c.mongodb.net/portfolio-generator?retryWrites=true&w=majority
```

### 7. Test the Connection

1. **Update your `.env` file** with the actual connection string
2. **Restart your backend server**:
   ```bash
   npm start
   ```
3. **Look for success message**:
   ```
   ✅ Connected to MongoDB
   🚀 Server running on port 5000
   ```

## 🔧 Configuration Steps

### Step-by-Step .env Update:

1. **Open**: `backend/.env`
2. **Replace the MONGODB_URI line** with your Atlas connection string
3. **Replace `<password>`** with your actual database user password
4. **Save the file**

### Example `.env` file:
```env
NODE_ENV=development
PORT=5000

# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://portfolioUser:MySecurePass123@portfolio-generator.a1b2c.mongodb.net/portfolio-generator?retryWrites=true&w=majority

JWT_SECRET=dev-jwt-secret-change-in-production
FRONTEND_URL=http://localhost:4200
```

## 🚀 Quick Start Commands

### After setting up Atlas:
```bash
# Navigate to backend directory
cd backend

# Start the server
npm start
```

### If connection is successful, you'll see:
```
✅ Connected to MongoDB
🚀 Server running on port 5000
🌍 Environment: development
```

## 🔍 Troubleshooting

### Common Issues:

1. **Connection Timeout**:
   - Check IP whitelist in Atlas
   - Verify internet connection

2. **Authentication Failed**:
   - Double-check username/password
   - Ensure password doesn't contain special characters that need URL encoding

3. **Database Name**:
   - The database `portfolio-generator` will be created automatically
   - You can change the name in the connection string

### URL Encoding Special Characters:
If your password contains special characters, encode them:
- `@` → `%40`
- `#` → `%23`
- `$` → `%24`
- `%` → `%25`

## 📊 Atlas Dashboard Features

### Once connected, you can:
1. **Browse Collections**: View your data in the Atlas dashboard
2. **Monitor Performance**: See connection stats and queries
3. **Set Alerts**: Get notified of issues
4. **Backup**: Automatic backups included
5. **Scale**: Easily upgrade cluster when needed

### Accessing Your Data:
1. Go to Atlas Dashboard
2. Click "Browse Collections"
3. You'll see:
   - `users` collection (user accounts)
   - `portfolios` collection (portfolio data)

## 🏷️ Database Collections Structure

Your app will create these collections automatically:

### `users` Collection:
```json
{
  "_id": "ObjectId",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "hashed_password",
  "role": "user",
  "preferences": {...},
  "createdAt": "2025-08-10T...",
  "updatedAt": "2025-08-10T..."
}
```

### `portfolios` Collection:
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "personalInfo": {...},
  "experience": [...],
  "education": [...],
  "skills": [...],
  "projects": [...],
  "isPublic": false,
  "shareId": "unique_string",
  "views": 0,
  "createdAt": "2025-08-10T...",
  "updatedAt": "2025-08-10T..."
}
```

## ⚡ Next Steps

1. ✅ Set up Atlas cluster
2. ✅ Update connection string
3. ✅ Test backend connection
4. 🔄 Test API endpoints with Postman or cURL
5. 🔄 Connect Angular frontend to backend APIs

## 💡 Tips

- **Free Tier Limits**: 512MB storage, shared resources
- **Upgrade Path**: Can easily upgrade to paid tiers when needed
- **Security**: Always use strong passwords and limit IP access
- **Monitoring**: Check Atlas dashboard regularly for performance insights
