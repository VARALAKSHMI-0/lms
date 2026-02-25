require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Course = require('../models/Course');
const { Module, Lesson } = require('../models/Module');
const Assignment = require('../models/Assignment');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Course.deleteMany({});
    await Module.deleteMany({});
    await Lesson.deleteMany({});
    await Assignment.deleteMany({});

    // Create users
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@lms.com',
      password: 'Admin@123',
      role: 'Admin',
    });

    const instructor = await User.create({
      name: 'John Instructor',
      email: 'instructor@lms.com',
      password: 'Instructor@123',
      role: 'Instructor',
    });

    const contentCreator = await User.create({
      name: 'Jane Creator',
      email: 'creator@lms.com',
      password: 'Creator@123',
      role: 'ContentCreator',
    });

    const student1 = await User.create({
      name: 'Alice Student',
      email: 'student1@lms.com',
      password: 'Student@123',
      role: 'Student',
    });

    const student2 = await User.create({
      name: 'Bob Student',
      email: 'student2@lms.com',
      password: 'Student@123',
      role: 'Student',
    });

    console.log('✓ Users created');

    // Create courses
    const course = await Course.create({
      title: 'Introduction to Web Development',
      description: 'Learn the basics of HTML, CSS, and JavaScript',
      category: 'Web Development',
      instructor: instructor._id,
      level: 'Beginner',
      price: 29.99,
      duration: '4 weeks',
      status: 'Approved',
      isPublished: true,
      thumbnail: 'https://via.placeholder.com/300x200',
    });

    console.log('✓ Courses created');

    // Create modules
    const module1 = await Module.create({
      courseId: course._id,
      title: 'Module 1: HTML Basics',
      order: 1,
    });

    const module2 = await Module.create({
      courseId: course._id,
      title: 'Module 2: CSS Styling',
      order: 2,
    });

    console.log('✓ Modules created');

    // Create lessons
    const lesson1 = await Lesson.create({
      moduleId: module1._id,
      title: 'Introduction to HTML',
      order: 1,
      content: 'HTML is the standard markup language for creating web pages.',
      contentType: 'text',
    });

    const lesson2 = await Lesson.create({
      moduleId: module1._id,
      title: 'HTML Elements',
      order: 2,
      content: 'Learn about common HTML elements and their usage.',
      contentType: 'text',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    });

    const lesson3 = await Lesson.create({
      moduleId: module2._id,
      title: 'CSS Selectors',
      order: 1,
      content: 'Understanding CSS selectors for styling elements.',
      contentType: 'text',
    });

    console.log('✓ Lessons created');

    // Update course with modules and lessons
    course.modules = [module1._id, module2._id];
    course.students = [student1._id, student2._id];
    course.enrollmentCount = 2;
    await course.save();

    module1.lessons = [lesson1._id, lesson2._id];
    module2.lessons = [lesson3._id];
    await module1.save();
    await module2.save();

    // Create assignment
    const assignment = await Assignment.create({
      title: 'HTML Assignment',
      description: 'Create a simple HTML page with proper structure',
      courseId: course._id,
      moduleId: module1._id,
      instructor: instructor._id,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      maxScore: 100,
      instructions: 'Create an HTML page with at least 5 elements',
    });

    console.log('✓ Assignments created');

    // Update user courses
    instructor.createdCourses.push(course._id);
    student1.enrolledCourses.push(course._id);
    student2.enrolledCourses.push(course._id);

    await instructor.save();
    await student1.save();
    await student2.save();

    console.log('✓ Seed data completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
