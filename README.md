# Learning Management System (LMS)

A comprehensive, production-ready Learning Management System built with React, Node.js, Express, and MongoDB. Supports four user roles: Admin, Instructor, Student, and Content Creator with full authentication, role-based authorization, and complete course management features.

## Features

### For Students
- Browse and search courses by category and level
- Enroll in courses
- Access lessons and course materials (video, text, PDF)
- Submit assignments
- Track learning progress
- View grades

### For Instructors
- Create and manage courses
- Upload course modules and lessons
- Create and grade assignments
- View enrolled students
- Submit courses for approval
- Track student progress

### For Content Creators
- Collaborate with instructors
- Create and update course materials
- Manage lesson content
- Upload resources

### For Admins
- Manage all users and roles
- Approve/reject course submissions
- View system dashboard with analytics
- User activity monitoring

## Technology Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests

### Frontend
- **React 18**
- **React Router v6** for navigation
- **Axios** for API calls
- **Tailwind CSS** for styling
- **React Toastify** for notifications
- **Context API** for state management

## Project Structure

```
LMS/
├── server/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Course.js             # Course schema
│   │   ├── Module.js             # Module & Lesson schemas
│   │   ├── Assignment.js         # Assignment schema
│   │   ├── Submission.js         # Submission schema
│   │   └── Progress.js           # Progress tracking
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   ├── adminController.js    # Admin operations
│   │   ├── courseController.js   # Course operations
│   │   ├── moduleController.js   # Module operations
│   │   ├── assignmentController.js # Assignment logic
│   │   └── studentController.js  # Student operations
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication
│   │   ├── authorize.js          # Role-based authorization
│   │   └── validation.js         # Request validation
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── moduleRoutes.js
│   │   ├── assignmentRoutes.js
│   │   └── studentRoutes.js
│   ├── utils/
│   │   ├── tokenGenerator.js     # JWT token generation
│   │   └── progressCalculator.js # Progress calculation
│   ├── scripts/
│   │   └── seedData.js           # Database seeding
│   ├── server.js                 # Main server file
│   ├── package.json
│   └── .env.example
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── ProtectedRoute.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── CourseBrowsePage.js
│   │   │   ├── AdminDashboard.js
│   │   │   ├── InstructorDashboard.js
│   │   │   └── StudentCoursesPage.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── services/
│   │   │   └── api.js            # API client with Axios
│   │   ├── hooks/
│   │   │   └── useAuth.js        # Auth hooks
│   │   ├── App.js                # Main app component
│   │   ├── index.js
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── package.json
│   └── .env.example
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

## Installation

### Backend Setup

```bash
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your MongoDB URI and JWT secret
# Example:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lms
# JWT_SECRET=your_super_secret_key_change_in_production
# PORT=5000
```

### Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with API URL
# REACT_APP_API_URL=http://localhost:5000/api
```

## Running Locally

### Start Backend Server

```bash
cd server
npm install
npm run dev
```

The backend will run on `http://localhost:5000`

### Start Frontend Development Server

In a new terminal:

```bash
cd client
npm install
npm start
```

The frontend will run on `http://localhost:3000`

### Seed Sample Data

```bash
cd server
npm run seed
```

This creates:
- Admin user: admin@lms.com / Admin@123
- Instructor: instructor@lms.com / Instructor@123
- Students: student1@lms.com, student2@lms.com / Student@123
- Sample course with modules and assignments

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Admin Management
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get user details
- `PUT /api/admin/users/:id/role` - Update user role
- `PUT /api/admin/users/:id/deactivate` - Deactivate user
- `GET /api/admin/dashboard-stats` - Get dashboard statistics

### Courses
- `POST /api/courses` - Create course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course
- `GET /api/courses/instructor/my-courses` - Get instructor's courses
- `POST /api/courses/:id/submit-for-approval` - Submit course for review
- `POST /api/courses/:id/approve` - Approve course (Admin)
- `POST /api/courses/:id/reject` - Reject course (Admin)

### Modules & Lessons
- `POST /api/modules/module` - Create module
- `POST /api/modules/lesson` - Create lesson
- `PUT /api/modules/lesson/:id` - Update lesson
- `DELETE /api/modules/lesson/:id` - Delete lesson
- `GET /api/modules/course/:courseId` - Get course modules

### Assignments
- `POST /api/assignments` - Create assignment
- `POST /api/assignments/submit` - Submit assignment
- `PUT /api/assignments/submission/:id/grade` - Grade submission
- `GET /api/assignments/assignment/:assignmentId/submissions` - Get submissions

### Student Features
- `GET /api/students/browse` - Browse courses
- `POST /api/students/enroll/:courseId` - Enroll in course
- `GET /api/students/course/:courseId` - Get course details
- `GET /api/students/enrolled` - Get enrolled courses
- `GET /api/students/progress/:courseId` - Get course progress
- `POST /api/students/mark-lesson-complete` - Mark lesson as complete

## Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: ['Admin', 'Instructor', 'Student', 'ContentCreator'],
  profile: {
    bio: String,
    avatar: String,
    phone: String,
    department: String
  },
  enrolledCourses: [ObjectId],
  createdCourses: [ObjectId],
  isActive: Boolean,
  lastLogin: Date,
  timestamps: true
}
```

### Course
```javascript
{
  title: String,
  description: String,
  category: String,
  instructor: ObjectId (ref: User),
  contentCreators: [ObjectId],
  thumbnail: String,
  level: ['Beginner', 'Intermediate', 'Advanced'],
  price: Number,
  duration: String,
  modules: [ObjectId],
  students: [ObjectId],
  status: ['Draft', 'Pending', 'Approved', 'Rejected'],
  isPublished: Boolean,
  enrollmentCount: Number,
  timestamps: true
}
```

### Module & Lesson
```javascript
Module: {
  title: String,
  courseId: ObjectId,
  order: Number,
  lessons: [ObjectId],
  description: String
}

Lesson: {
  title: String,
  moduleId: ObjectId,
  order: Number,
  content: String,
  contentType: ['video', 'text', 'pdf', 'image'],
  videoUrl: String,
  pdfUrl: String,
  duration: String,
  resources: []
}
```

### Assignment
```javascript
{
  title: String,
  description: String,
  courseId: ObjectId,
  moduleId: ObjectId,
  instructor: ObjectId,
  dueDate: Date,
  maxScore: Number,
  instructions: String,
  attachments: [],
  timestamps: true
}
```

### Submission
```javascript
{
  assignmentId: ObjectId,
  studentId: ObjectId,
  courseId: ObjectId,
  submissionText: String,
  attachments: [],
  submittedAt: Date,
  status: ['Submitted', 'Late', 'Graded'],
  grade: {
    score: Number,
    feedback: String,
    gradedAt: Date,
    gradedBy: ObjectId
  },
  timestamps: true
}
```

## Deployment Guide

### MongoDB Atlas Setup

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Add IP whitelist (allow 0.0.0.0/0 for development)
4. Create database user with username and password
5. Get connection string:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/lms
   ```

### Backend Deployment (Render.com)

1. Create account at [Render](https://render.com)
2. Create new Web Service
3. Connect GitHub repository
4. Set environment variables:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lms
   JWT_SECRET=your_secret_key
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend-url.vercel.app
   ```
5. Set build command: `npm install`
6. Set start command: `node server.js`
7. Deploy

### Frontend Deployment (Vercel)

1. Create account at [Vercel](https://vercel.com)
2. Connect GitHub repository
3. Set environment variables:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com/api
   ```
4. Deploy

### Using Docker (Optional)

Backend Dockerfile:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

Frontend Dockerfile:
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Authentication & Authorization

### JWT Token Structure
```javascript
{
  id: userId,
  email: userEmail,
  role: userRole,
  iat: issuedAt,
  exp: expiresAt
}
```

### Role-Based Access Control
- **Admin**: Full system access, user management, course approval
- **Instructor**: Create/manage courses, grade assignments, manage modules
- **Student**: Enroll courses, submit assignments, view progress
- **ContentCreator**: Create/update course materials, collaborate with instructors

## Best Practices Implemented

✅ JWT authentication with expiration
✅ Password hashing with bcryptjs
✅ Role-based access control (RBAC)
✅ Input validation and error handling
✅ CORS configuration
✅ Protected API routes
✅ Protected frontend routes
✅ Environment variable configuration
✅ Modular folder structure
✅ Responsive UI design
✅ Toast notifications
✅ Loading states
✅ Error boundaries (can be added)
✅ Database indexing ready

## Security Considerations

1. **HTTPS Only**: Use HTTPS in production
2. **CORS**: Configure CORS properly for your domains
3. **Rate Limiting**: Implement rate limiting for login
4. **Input Validation**: All inputs are validated
5. **SQL Injection**: Using MongoDB prevents SQL injection
6. **XSS Protection**: React escapes by default
7. **CSRF**: Implement CSRF tokens for state-changing operations
8. **Environment Variables**: Never commit `.env` files

## Performance Optimization

1. **Pagination**: Implement pagination for large datasets
2. **Caching**: Add Redis caching for frequently accessed data
3. **Image Optimization**: Compress course thumbnails
4. **Lazy Loading**: Implement lazy loading for modules
5. **Database Indexing**: Add indexes on frequently queried fields
6. **CDN**: Serve static assets from CDN

## Common Issues & Solutions

### CORS Error
**Solution**: Check frontend and backend URLs match in `.env` files

### MongoDB Connection Error
**Solution**: Verify connection string and IP whitelist in MongoDB Atlas

### Token Expired
**Solution**: User needs to login again. Consider implementing refresh tokens

### Port Already in Use
**Solution**: Change port in `.env` or kill process using the port

## Future Enhancements

- [ ] Video upload with streaming
- [ ] Real-time notifications with Socket.io
- [ ] Payment integration (Stripe/PayPal)
- [ ] Certificate generation
- [ ] Discussion forums
- [ ] Peer review system
- [ ] Analytics dashboard
- [ ] Email notifications
- [ ] Two-factor authentication
- [ ] Mobile app

## Contributing

Contributions are welcome! Please follow the code structure and create feature branches.

## License

MIT License

## Support

For issues or questions, please create an issue in the repository.

---

**Happy Learning! 🎓**
