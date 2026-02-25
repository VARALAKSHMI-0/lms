const express = require('express');
const {
  createAssignment,
  submitAssignment,
  gradeSubmission,
  getSubmissions,
  getStudentSubmissions,
} = require('../controllers/assignmentController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const router = express.Router();

router.post('/', auth, authorize('Instructor'), createAssignment);
router.post('/submit', auth, authorize('Student'), submitAssignment);
router.put('/submission/:id/grade', auth, authorize('Instructor', 'Admin'), gradeSubmission);
router.get('/assignment/:assignmentId/submissions', auth, authorize('Instructor', 'Admin'), getSubmissions);
router.get('/course/:courseId/submissions', auth, authorize('Student'), getStudentSubmissions);

module.exports = router;
