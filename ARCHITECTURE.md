# LMS Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Layer (React)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Login      │  │   Dashboard  │  │   Courses    │      │
│  │   Register   │  │   (Role-based)   │   Browser    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│  ┌──────────────────────────────────────────────────┐       │
│  │  Context API (Auth State) + Axios API Client    │       │
│  └──────────────────────────────────────────────────┘       │
└─────────────────────────┬───────────────────────────────────┘
                          │ HTTP/REST
                          │ JWT Token
                          │
┌─────────────────────────┼───────────────────────────────────┐
│               API Layer (Express.js)                        │
│  ┌─────────────────────────────────────────────────────┐  │
│  │  Routes (Auth, Admin, Courses, Modules, Assign)    │  │
│  └─────────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────────┐  │
│  │  Middleware (Auth, Authorization, Validation)      │  │
│  └─────────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────────┐  │
│  │  Controllers (Business Logic)                       │  │
│  └─────────────────────────────────────────────────────┘  │
└─────────────────────────┬───────────────────────────────────┘
                          │ Mongoose ODM
                          │
┌─────────────────────────┼───────────────────────────────────┐
│           Data Layer (MongoDB)                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Users      │  │   Courses    │  │  Modules     │     │
│  │  (Roles)     │  │  (Approval)  │  │  (Lessons)   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Assignments  │  │ Submissions  │  │  Progress    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   User Registration/Login                    │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────▼───────────┐
        │  Check Credentials     │
        │  Hash Password         │
        └────────────┬───────────┘
                     │
        ┌────────────▼───────────┐
        │  Generate JWT Token    │
        │  (id, email, role)     │
        └────────────┬───────────┘
                     │
        ┌────────────▼───────────┐
        │  Store Token in        │
        │  localStorage          │
        └────────────┬───────────┘
                     │
        ┌────────────▼──────────────────┐
        │  Include in API Headers       │
        │  Authorization: Bearer TOKEN  │
        └────────────┬──────────────────┘
                     │
        ┌────────────▼──────────────────┐
        │  Verify Token on Backend      │
        │  Extract user role            │
        └────────────┬──────────────────┘
                     │
        ┌────────────▼──────────────────┐
        │  Check Role-based Access      │
        │  Allow/Deny Request           │
        └────────────┬──────────────────┘
                     │
              Response to Client
```

## Role-Based Access Control (RBAC)

```
Admin
├── Manage Users (Create, Read, Update, Delete)
├── Manage Roles (Assign to users)
├── Approve/Reject Courses
├── View Dashboard Statistics
└── Full System Access

Instructor
├── Create Courses
├── Update Own Courses
├── Delete Own Courses
├── Add Modules & Lessons
├── Create Assignments
├── Grade Student Submissions
└── View Enrolled Students

Student
├── Browse Courses
├── Enroll in Courses
├── Access Course Materials
├── Submit Assignments
├── View Grades
├── Track Progress
└── View Enrolled Courses

Content Creator
├── Create Course Materials
├── Update Lesson Content
├── Upload Resources (Video, PDF, Text)
└── Collaborate with Instructors
```

## Data Model Relationships

```
User (1) ──────────→ (N) Course (as Instructor)
User (1) ──────────→ (N) Course (as Student - enrolled)
User (1) ──────────→ (N) Submission
User (1) ──────────→ (N) Progress

Course (1) ────────→ (N) Module
Course (1) ────────→ (N) Assignment
Course (1) ────────→ (N) Student (enrolled)

Module (1) ────────→ (N) Lesson
Module (1) ────────→ (N) Assignment

Assignment (1) ────→ (N) Submission

Progress (1) ──────→ (N) CompletedLesson
Progress (1) ──────→ (N) CompletedAssignment
```

## API Request/Response Cycle

```
Client Request
    │
    ▼
Route Handler
    │
    ▼
Middleware Stack
    ├── CORS
    ├── JSON Parser
    ├── Auth (if protected)
    └── Authorization (if role-based)
    │
    ▼
Controller Logic
    │
    ├── Validate Input
    ├── Query Database
    ├── Process Data
    └── Error Handling
    │
    ▼
Response
    ├── Status Code
    ├── Headers
    └── JSON Body
    │
    ▼
Client
```

## Database Schema Relationships (Detailed)

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, indexed),
  password: String (hashed with bcrypt),
  role: Enum ['Admin', 'Instructor', 'Student', 'ContentCreator'],
  profile: {
    bio: String,
    avatar: String,
    phone: String,
    department: String
  },
  enrolledCourses: [ObjectId→Course],
  createdCourses: [ObjectId→Course],
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Course Collection
```javascript
{
  _id: ObjectId,
  title: String (indexed),
  description: String,
  category: String,
  instructor: ObjectId→User (required),
  contentCreators: [ObjectId→User],
  thumbnail: String (URL),
  level: Enum ['Beginner', 'Intermediate', 'Advanced'],
  price: Number,
  duration: String, // "4 weeks"
  modules: [ObjectId→Module],
  students: [ObjectId→User],
  ratings: [{
    student: ObjectId→User,
    rating: Number (1-5),
    review: String
  }],
  status: Enum ['Draft', 'Pending', 'Approved', 'Rejected'],
  rejectionReason: String,
  enrollmentCount: Number,
  isPublished: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Module Collection
```javascript
{
  _id: ObjectId,
  title: String,
  courseId: ObjectId→Course (required, indexed),
  order: Number,
  lessons: [ObjectId→Lesson],
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Lesson Collection
```javascript
{
  _id: ObjectId,
  title: String,
  moduleId: ObjectId→Module (required, indexed),
  order: Number,
  content: String,
  contentType: Enum ['video', 'text', 'pdf', 'image'],
  videoUrl: String,
  pdfUrl: String,
  duration: String,
  resources: [{
    title: String,
    url: String,
    type: String
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Assignment Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  courseId: ObjectId→Course (required, indexed),
  moduleId: ObjectId→Module,
  instructor: ObjectId→User (required),
  dueDate: Date (indexed),
  maxScore: Number,
  instructions: String,
  attachments: [{
    name: String,
    url: String
  }],
  rubric: {
    criteria: [{
      name: String,
      points: Number,
      description: String
    }]
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Submission Collection
```javascript
{
  _id: ObjectId,
  assignmentId: ObjectId→Assignment (required, indexed),
  studentId: ObjectId→User (required, indexed),
  courseId: ObjectId→Course (required, indexed),
  submissionText: String,
  attachments: [{
    filename: String,
    url: String,
    uploadedAt: Date
  }],
  submittedAt: Date (indexed),
  status: Enum ['Submitted', 'Late', 'Graded'],
  grade: {
    score: Number (0-100),
    feedback: String,
    gradedAt: Date,
    gradedBy: ObjectId→User
  },
  isLate: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Progress Collection
```javascript
{
  _id: ObjectId,
  studentId: ObjectId→User (required, indexed),
  courseId: ObjectId→Course (required, indexed),
  completedLessons: [{
    lessonId: ObjectId→Lesson,
    completedAt: Date
  }],
  completedAssignments: [{
    assignmentId: ObjectId→Assignment,
    completedAt: Date,
    score: Number
  }],
  overallProgress: Number (0-100),
  enrolledAt: Date,
  completedAt: Date,
  certificateIssued: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling Flow

```
Request Error
    │
    ├─► Validation Error → 400 Bad Request
    │
    ├─► Authentication Error → 401 Unauthorized
    │
    ├─► Authorization Error → 403 Forbidden
    │
    ├─► Not Found Error → 404 Not Found
    │
    ├─► Database Error → 500 Internal Server Error
    │
    └─► Server Error → 500 Internal Server Error
        │
        ▼
    Log Error + Stack Trace
        │
        ▼
    Send JSON Response to Client
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Internet                             │
└────┬────────────────────────────────────────────────────────┘
     │
┌────▼──────────────────┐          ┌────────────────────────────┐
│  Frontend (Vercel)    │          │  Backend (Render)          │
│  ┌──────────────────┐ │          │  ┌────────────────────────┐│
│  │ React App        │ │          │  │ Node.js/Express        ││
│  │ Build → Optimize │ │          │  │ API Routes             ││
│  │ Serve via CDN    │ │          │  │ Middleware             ││
│  └──────────────────┘ │          │  │ Controllers            ││
└────┬──────────────────┘          │  └────────────────────────┘│
     │                             │           ▲                │
     │◄────────────► REST API ────────────────┘                 │
     │                             └────────────────────────────┘
     │                                         │
     │                             ┌───────────▼─────────────────┐
     │                             │  MongoDB Atlas (Cloud)      │
     │                             │  ┌──────────────────────────┤
     │                             │  │ Database                 │
     │                             │  │ Automated Backups        │
     │                             │  │ Encryption               │
     │                             │  └──────────────────────────┤
     │                             └─────────────────────────────┘
     │
     └──► Custom Domain (Optional)
         (DNS CNAME pointing to Vercel)
```

## Security Layers

```
1. Network Layer
   ├── HTTPS/TLS Encryption
   └── CORS Policy

2. Authentication Layer
   ├── bcryptjs Password Hashing
   └── JWT Token Verification

3. Authorization Layer
   ├── Role-based Access Control
   └── Route Protection

4. Data Layer
   ├── Input Validation
   ├── Parameterized Queries
   └── Database Encryption (Atlas)

5. Application Layer
   ├── Error Handling
   ├── Logging
   └── Rate Limiting (can be added)
```

## Scalability Considerations

### Horizontal Scaling
```
Load Balancer
    ├── Backend Instance 1
    ├── Backend Instance 2
    ├── Backend Instance 3
    └── Backend Instance N
         ↓
    Shared MongoDB
```

### Caching Strategy
```
Client Request
    │
    ▼
Redis Cache (future enhancement)
    │
    ├─ Hit → Return Cached Data
    │
    └─ Miss → Query DB → Update Cache
```

### Database Optimization
```
Indexes on:
- user.email
- course.category
- assignment.dueDate
- submission.assignmentId
- submission.studentId
- progress.courseId
```

---

This architecture ensures:
✅ Scalability
✅ Security
✅ Maintainability
✅ Performance
✅ Reliability
