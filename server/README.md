# Backend Setup and Deployment Guide

## Local Development

### Prerequisites
- Node.js v14+
- MongoDB (local or Atlas)
- npm/yarn

### Installation

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your configuration
```

### Environment Variables (.env)

```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lms
JWT_SECRET=your_super_secret_key_change_in_production
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Running the Server

**Development mode with auto-reload:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server will run on `http://localhost:5000`

### Seeding Sample Data

```bash
npm run seed
```

Creates:
- Admin: admin@lms.com / Admin@123
- Instructor: instructor@lms.com / Instructor@123
- Content Creator: creator@lms.com / Creator@123
- Students: student1@lms.com, student2@lms.com / Student@123
- Sample course with modules, lessons, and assignments

## Production Deployment on Render.com

### Step-by-Step Guide

#### 1. Prepare Your Repository

```bash
# Ensure .env.example exists (with dummy values)
# Ensure package.json has "start" script
# Ensure server.js exists as entry point
```

#### 2. Create Render Account

1. Go to [render.com](https://render.com)
2. Sign up with GitHub account
3. Connect your GitHub account

#### 3. Create Web Service

1. Click "New +" → "Web Service"
2. Select your repository
3. Configure:
   - **Name**: lms-backend
   - **Region**: Choose closest to users
   - **Branch**: main
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`

#### 4. Set Environment Variables

In Render dashboard:
1. Go to Environment
2. Add variables:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lms
   JWT_SECRET=your_production_secret_key
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend-url.vercel.app
   PORT=5000
   ```

#### 5. Deploy

1. Click "Deploy"
2. Wait for build completion
3. Copy the Render URL (e.g., https://lms-backend-xxxx.onrender.com)

### MongoDB Atlas Setup for Deployment

#### 1. Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create organization

#### 2. Create Cluster

1. Click "Build a Database"
2. Choose "Free Shared" tier
3. Select region (e.g., AWS us-east-1)
4. Create cluster
5. Wait for cluster creation (2-3 minutes)

#### 3. Create Database User

1. Click "Security" → "Quick Start"
2. Create username/password
3. Copy credentials

#### 4. Whitelist IP Addresses

1. Go to "Network Access"
2. Add IP Address:
   - For development: Your IP
   - For production: 0.0.0.0/0 (allow all) or Render IP

#### 5. Get Connection String

1. Go to "Database" → Connect
2. Choose "Connect your application"
3. Select Node.js driver
4. Copy connection string
5. Replace `<password>` with your password
6. Update `MONGODB_URI` in Render

### Database Initialization on Render

Option 1: Run seed script locally, then deploy
```bash
# Locally:
npm run seed

# Then deploy with populated database
```

Option 2: Run seed on Render after deployment
```bash
# Using Render Shell (available in dashboard)
npm run seed
```

## Docker Deployment

### Build Docker Image

```bash
docker build -t lms-backend:1.0 .
```

### Run Docker Container Locally

```bash
docker run -p 5000:5000 \
  -e MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/lms \
  -e JWT_SECRET=your_secret \
  lms-backend:1.0
```

### Deploy to Docker Hub

```bash
# Tag image
docker tag lms-backend:1.0 username/lms-backend:1.0

# Login to Docker Hub
docker login

# Push image
docker push username/lms-backend:1.0
```

## API Testing

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test@123",
    "role": "Student"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@lms.com",
    "password": "Admin@123"
  }'

# Get current user (replace TOKEN with actual token)
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

### Using Postman

1. Import the collection (create manually or import from file)
2. Set base URL: `http://localhost:5000/api`
3. Create requests for each endpoint
4. Use token in Authorization header

## Monitoring and Logging

### View Render Logs

```bash
# In Render dashboard
# Logs tab shows:
# - Build logs
# - Runtime logs
# - Deployment history
```

### Local Logging

The server logs to console:
- Connection status
- API requests
- Errors

For production, add logging service:
```bash
npm install winston
```

## Troubleshooting

### Build Failed

1. Check Node.js version compatibility
2. Verify `package.json` exists
3. Check for syntax errors: `node -c server.js`
4. View build logs in Render

### Connection Timeout

1. Verify MongoDB connection string
2. Check whitelist IPs in MongoDB Atlas
3. Verify network access
4. Check Render region vs MongoDB region

### CORS Errors

1. Verify `FRONTEND_URL` environment variable
2. Check CORS configuration in server.js
3. Ensure frontend and backend URLs match

### Token Issues

1. Verify `JWT_SECRET` is set
2. Check token expiration (7 days default)
3. Ensure Authorization header format: `Bearer <token>`

## Performance Tips

1. **Enable Compression**: Already configured
2. **Database Indexing**: Add indexes to frequently queried fields
3. **Caching**: Implement Redis for session caching
4. **Rate Limiting**: Add express-rate-limit
5. **Load Balancing**: Use Render's scaling features

## Scaling Considerations

1. **Vertical Scaling**: Upgrade Render plan
2. **Horizontal Scaling**: Multiple instances with load balancer
3. **Database**: Consider MongoDB paid tier
4. **CDN**: Serve static files from CDN
5. **Microservices**: Split into separate services

## Backup and Recovery

### MongoDB Backup

1. In MongoDB Atlas: "Backup" section
2. Configure automated daily backups
3. Manual backup: Export via MongoDB Compass

### Code Backup

GitHub is your backup. Ensure commits are pushed:
```bash
git push origin main
```

## Maintenance

### Update Dependencies

```bash
npm update
npm audit fix
```

### Monitor Health

1. Check Render dashboard
2. Monitor logs for errors
3. Test critical endpoints regularly
4. Review MongoDB metrics

### Restart Service

```bash
# Via Render dashboard:
# Dashboard → Services → lms-backend → Restart
```

---

**Next Step**: Deploy frontend on Vercel (see frontend deployment guide)
