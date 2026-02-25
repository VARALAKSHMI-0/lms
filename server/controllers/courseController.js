const Course = require('../models/Course');
const { Module, Lesson } = require('../models/Module');
const Assignment = require('../models/Assignment');

exports.createCourse = async (req, res) => {
  try {
    const { title, description, category, level, price, duration } = req.body;

    const course = new Course({
      title,
      description,
      category,
      level,
      price,
      duration,
      instructor: req.userId,
      status: 'Draft',
    });

    await course.save();

    res.status(201).json({
      message: 'Course created successfully',
      course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, level, price, duration, thumbnail } = req.body;

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.userId && req.userRole !== 'Admin') {
      return res.status(403).json({ message: 'Not authorized to update this course' });
    }

    Object.assign(course, {
      title,
      description,
      category,
      level,
      price,
      duration,
      thumbnail,
    });

    await course.save();

    res.json({
      message: 'Course updated successfully',
      course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.userId && req.userRole !== 'Admin') {
      return res.status(403).json({ message: 'Not authorized to delete this course' });
    }

    // Delete all modules and lessons
    await Module.deleteMany({ courseId: id });
    await Lesson.deleteMany({ moduleId: { $in: course.modules } });
    await Assignment.deleteMany({ courseId: id });

    await Course.findByIdAndDelete(id);

    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCoursesByInstructor = async (req, res) => {
  try {
    const courses = await Course.find({ instructor: req.userId })
      .populate('modules')
      .populate('instructor', 'name email');

    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.submitCourseForApproval = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (course.modules.length === 0) {
      return res.status(400).json({ message: 'Course must have at least one module' });
    }

    course.status = 'Pending';
    await course.save();

    res.json({
      message: 'Course submitted for approval',
      course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.approveCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    course.status = 'Approved';
    course.isPublished = true;
    await course.save();

    res.json({
      message: 'Course approved successfully',
      course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.rejectCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    course.status = 'Rejected';
    course.rejectionReason = reason;
    await course.save();

    res.json({
      message: 'Course rejected',
      course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
