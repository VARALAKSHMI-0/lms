const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    completedLessons: [
      {
        lessonId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Lesson',
        },
        completedAt: Date,
      },
    ],
    completedAssignments: [
      {
        assignmentId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Assignment',
        },
        completedAt: Date,
        score: Number,
      },
    ],
    overallProgress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    enrolledAt: Date,
    completedAt: Date,
    certificateIssued: Boolean,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Progress', progressSchema);
