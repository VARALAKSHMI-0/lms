const express = require('express');
const {
  browseCourses,
  enrollCourse,
  getCourseDetails,
  getEnrolledCourses,
  getStudentProgress,
  markLessonComplete,
} = require('../controllers/studentController');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/browse', browseCourses);
router.get('/enrolled', auth, getEnrolledCourses);
router.post('/enroll/:courseId', auth, enrollCourse);
router.get('/course/:courseId', getCourseDetails);
router.get('/progress/:courseId', auth, getStudentProgress);
router.post('/mark-lesson-complete', auth, markLessonComplete);

module.exports = router;
