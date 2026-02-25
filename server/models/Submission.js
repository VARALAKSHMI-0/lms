const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema(
  {
    assignmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Assignment',
      required: true,
    },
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
    submissionText: String,
    attachments: [
      {
        filename: String,
        url: String,
        uploadedAt: Date,
      },
    ],
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['Submitted', 'Late', 'Graded'],
      default: 'Submitted',
    },
    grade: {
      score: {
        type: Number,
        min: 0,
      },
      feedback: String,
      gradedAt: Date,
      gradedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    },
    isLate: Boolean,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Submission', submissionSchema);
