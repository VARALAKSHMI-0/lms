# Quick Start Guide - Learning Management System

## 🚀 Get Started in 5 Minutes

### Backend Setup (Terminal 1)

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# The .env.example is already configured with default values
# For development, you can use these defaults

# Start the server
npm run dev
```

✅ Backend running on `http://localhost:5000`

### Frontend Setup (Terminal 2)

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start the frontend
npm start
```

✅ Frontend running on `http://localhost:3000`

### Seed Sample Data (Terminal 3)

```bash
cd server
npm run seed
```

✅ Sample data created in database

## 📧 Demo Credentials

### Admin Account
- **Email**: admin@lms.com
- **Password**: Admin@123

### Instructor Account
- **Email**: instructor@lms.com
- **Password**: Instructor@123

### Student Account
- **Email**: student1@lms.com
- **Password**: Student@123

## 🔐 MongoDB Setup

### Option 1: Local MongoDB

```bash
# Install MongoDB Community Edition
# https://docs.mongodb.com/manual/installation/

# Start MongoDB
# Linux/Mac: brew services start mongodb-community
# Windows: net start MongoDB
```

Update `.env`:
```
MONGODB_URI=mongodb://localhost:27017/lms
```

### Option 2: MongoDB Atlas (Cloud)

1. Create account: https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Create database user
4. Whitelist IP (0.0.0.0/0 for development)
5. Copy connection string
6. Update `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lms
```

## 📚 What Each Role Can Do

### Student
1. Go to http://localhost:3000
2. Click "Browse Courses"
3. View available courses
4. Register and Login with student@lms.com
5. Enroll in courses
6. View enrolled courses in dashboard

### Instructor
1. Register with role "Instructor"
2. Login
3. Access "My Courses" dashboard
4. Create new course
5. Add modules and lessons
6. Create assignments

### Admin
1. Register with role "Admin" (change in registration form)
2. Login
3. Access Admin Dashboard
4. Manage users
5. Approve/reject courses
6. View system statistics

## 🛠️ Key Features to Try

### Course Management
- Create course → Add modules → Add lessons → Submit for approval
- Admin approves → Course goes live → Students can enroll

### Assignment Workflow
- Create assignment → Set due date
- Students submit → Instructors grade → Students view feedback

### Progress Tracking
- Students see progress bar for each course
- Mark lessons as complete
- View grades for submitted assignments

## 📁 Project Structure

```
LMS/
├── server/          # Node.js/Express backend
├── client/          # React frontend
├── README.md        # Main documentation
└── QUICK_START.md   # This file
```

## 🔧 Common Commands

### Backend
```bash
npm run dev      # Development with hot reload
npm start        # Production mode
npm run seed     # Seed sample data
npm test         # Run tests
```

### Frontend
```bash
npm start        # Development server
npm run build    # Production build
npm test         # Run tests
```

## 🌐 API Documentation

### Main Endpoints

**Authentication**
```
POST /api/auth/register      - Register new user
POST /api/auth/login         - Login user
GET /api/auth/me             - Get current user
```

**Courses**
```
GET /api/students/browse     - Browse all courses
POST /api/students/enroll/:id - Enroll in course
GET /api/courses/instructor/my-courses - Get my courses
```

**Modules & Lessons**
```
POST /api/modules/module     - Create module
POST /api/modules/lesson     - Create lesson
```

**Assignments**
```
POST /api/assignments        - Create assignment
POST /api/assignments/submit - Submit assignment
PUT /api/assignments/submission/:id/grade - Grade submission
```

## 🚨 Troubleshooting

### "Cannot connect to MongoDB"
- Ensure MongoDB is running
- Check connection string in .env
- Verify IP whitelist in MongoDB Atlas

### "CORS error"
- Ensure backend is running on port 5000
- Check FRONTEND_URL in backend .env
- Frontend should be on localhost:3000

### "Module not found"
- Run `npm install` in both directories
- Delete node_modules and package-lock.json
- Run `npm install` again

### "Port already in use"
- Change PORT in backend .env
- Or kill the process using the port

## 📱 Testing the Application

### Test Student Flow
1. Register as student
2. Browse courses
3. Enroll in "Introduction to Web Development"
4. Access course modules
5. Mark lessons as complete
6. Submit assignment
7. View progress

### Test Instructor Flow
1. Register as instructor
2. Create course
3. Add module
4. Add lesson
5. Create assignment
6. Grade student submission

### Test Admin Flow
1. Login as admin
2. View dashboard stats
3. Manage users
4. Approve/reject courses

## 💾 Database Reset

```bash
# Delete all data and reseed
npm run seed
```

## 🚀 Next Steps: Production Deployment

### Backend (Render)
1. Push code to GitHub
2. Create Render Web Service
3. Set environment variables
4. Deploy

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

See `server/README.md` and `client/README.md` for detailed deployment guides

## 📞 Support

For issues:
1. Check browser console for errors (F12)
2. Check backend logs in terminal
3. Verify environment variables
4. Ensure both servers are running

## ✨ Pro Tips

- Use demo credentials to quickly test features
- MongoDB Atlas has a free tier - perfect for learning
- Tailwind CSS is configured for easy styling
- React Toastify shows notifications automatically

---

**Happy Learning! 🎓**

Start exploring the LMS by opening http://localhost:3000 in your browser.
