const Course = require('../models/Course');
const User = require('../models/User');
const Progress = require('../models/Progress');
const calculateProgress = require('../utils/progressCalculator');

exports.browseCourses = async (req, res) => {
  try {
    const { category, search, level } = req.query;
    let query = { isPublished: true };

    if (category) query.category = category;
    if (level) query.level = level;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const courses = await Course.find(query)
      .populate('instructor', 'name email')
      .select('-students');

    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const user = await User.findById(req.userId);

    if (user.enrolledCourses.includes(courseId)) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    user.enrolledCourses.push(courseId);
    course.students.push(req.userId);
    course.enrollmentCount += 1;

    await user.save();
    await course.save();

    // Create progress record
    const progress = new Progress({
      studentId: req.userId,
      courseId,
      enrolledAt: new Date(),
    });
    await progress.save();

    res.json({
      message: 'Enrolled successfully',
      course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCourseDetails = async (req, res) => {
  try {
    const { courseId } = req.params;

    const course = await Course.findById(courseId)
      .populate('instructor', 'name email profile')
      .populate({
        path: 'modules',
        populate: {
          path: 'lessons',
        },
      });

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEnrolledCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      students: req.userId,
    }).populate('instructor', 'name email');

    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStudentProgress = async (req, res) => {
  try {
    const { courseId } = req.params;

    const progress = await Progress.findOne({
      courseId,
      studentId: req.userId,
    });

    if (!progress) {
      return res.status(404).json({ message: 'No progress found' });
    }

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.markLessonComplete = async (req, res) => {
  try {
    const { courseId, lessonId } = req.body;

    const progress = await Progress.findOne({
      courseId,
      studentId: req.userId,
    });

    if (!progress) {
      return res.status(404).json({ message: 'Progress not found' });
    }

    const alreadyComplete = progress.completedLessons.some(
      (l) => l.lessonId.toString() === lessonId
    );

    if (!alreadyComplete) {
      progress.completedLessons.push({
        lessonId,
        completedAt: new Date(),
      });
    }

    await progress.save();

    res.json({
      message: 'Lesson marked as complete',
      progress,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
