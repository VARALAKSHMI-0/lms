const express = require('express');
const {
  createCourse,
  updateCourse,
  deleteCourse,
  getCoursesByInstructor,
  submitCourseForApproval,
  approveCourse,
  rejectCourse,
} = require('../controllers/courseController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const router = express.Router();

// Public route
router.get('/:id', (req, res, next) => {
  // Optionally get course details without auth
  require('../controllers/studentController').getCourseDetails(req, res).catch(next);
});

// Protected routes for instructors
router.post('/', auth, authorize('Instructor'), createCourse);
router.put('/:id', auth, authorize('Instructor', 'ContentCreator'), updateCourse);
router.delete('/:id', auth, authorize('Instructor'), deleteCourse);
router.get('/instructor/my-courses', auth, authorize('Instructor'), getCoursesByInstructor);
router.post('/:id/submit-for-approval', auth, authorize('Instructor'), submitCourseForApproval);

// Admin only routes
router.post('/:id/approve', auth, authorize('Admin'), approveCourse);
router.post('/:id/reject', auth, authorize('Admin'), rejectCourse);

module.exports = router;
