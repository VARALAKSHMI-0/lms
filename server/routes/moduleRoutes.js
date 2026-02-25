const express = require('express');
const {
  createModule,
  createLesson,
  updateLesson,
  deleteLesson,
  getModulesByClass,
} = require('../controllers/moduleController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const router = express.Router();

router.post('/module', auth, authorize('Instructor', 'ContentCreator'), createModule);
router.post('/lesson', auth, authorize('Instructor', 'ContentCreator'), createLesson);
router.put('/lesson/:id', auth, authorize('Instructor', 'ContentCreator'), updateLesson);
router.delete('/lesson/:id', auth, authorize('Instructor', 'ContentCreator'), deleteLesson);
router.get('/course/:courseId', getModulesByClass);

module.exports = router;
