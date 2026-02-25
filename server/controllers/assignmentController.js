const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const Course = require('../models/Course');

exports.createAssignment = async (req, res) => {
  try {
    const { title, description, courseId, moduleId, dueDate, maxScore, instructions } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const assignment = new Assignment({
      title,
      description,
      courseId,
      moduleId,
      dueDate,
      maxScore,
      instructions,
      instructor: req.userId,
    });

    await assignment.save();

    res.status(201).json({
      message: 'Assignment created successfully',
      assignment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId, submissionText } = req.body;

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    const submission = new Submission({
      assignmentId,
      studentId: req.userId,
      courseId: assignment.courseId,
      submissionText,
      submittedAt: new Date(),
      status: new Date() > assignment.dueDate ? 'Late' : 'Submitted',
      isLate: new Date() > assignment.dueDate,
    });

    await submission.save();

    res.status(201).json({
      message: 'Assignment submitted successfully',
      submission,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.gradeSubmission = async (req, res) => {
  try {
    const { id } = req.params;
    const { score, feedback } = req.body;

    const submission = await Submission.findById(id);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    const assignment = await Assignment.findById(submission.assignmentId);
    const course = await Course.findById(submission.courseId);

    if (course.instructor.toString() !== req.userId && req.userRole !== 'Admin') {
      return res.status(403).json({ message: 'Not authorized to grade' });
    }

    submission.grade = {
      score,
      feedback,
      gradedAt: new Date(),
      gradedBy: req.userId,
    };
    submission.status = 'Graded';

    await submission.save();

    res.json({
      message: 'Submission graded successfully',
      submission,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSubmissions = async (req, res) => {
  try {
    const { assignmentId } = req.params;

    const submissions = await Submission.find({ assignmentId })
      .populate('studentId', 'name email')
      .populate('assignmentId');

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStudentSubmissions = async (req, res) => {
  try {
    const { courseId } = req.params;

    const submissions = await Submission.find({
      courseId,
      studentId: req.userId,
    }).populate('assignmentId');

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
