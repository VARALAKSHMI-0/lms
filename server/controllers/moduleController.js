const { Module, Lesson } = require('../models/Module');
const Course = require('../models/Course');

exports.createModule = async (req, res) => {
  try {
    const { courseId, title, order } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.userId && req.userRole !== 'ContentCreator') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const module = new Module({
      courseId,
      title,
      order,
    });

    await module.save();
    course.modules.push(module._id);
    await course.save();

    res.status(201).json({
      message: 'Module created successfully',
      module,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createLesson = async (req, res) => {
  try {
    const { moduleId, title, order, content, contentType, videoUrl, pdfUrl, duration } = req.body;

    const module = await Module.findById(moduleId);
    if (!module) {
      return res.status(404).json({ message: 'Module not found' });
    }

    const lesson = new Lesson({
      moduleId,
      title,
      order,
      content,
      contentType,
      videoUrl,
      pdfUrl,
      duration,
    });

    await lesson.save();
    module.lessons.push(lesson._id);
    await module.save();

    res.status(201).json({
      message: 'Lesson created successfully',
      lesson,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateLesson = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, contentType, videoUrl, pdfUrl, duration } = req.body;

    const lesson = await Lesson.findByIdAndUpdate(
      id,
      {
        title,
        content,
        contentType,
        videoUrl,
        pdfUrl,
        duration,
      },
      { new: true }
    );

    res.json({
      message: 'Lesson updated successfully',
      lesson,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteLesson = async (req, res) => {
  try {
    const { id } = req.params;

    const lesson = await Lesson.findById(id);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    const module = await Module.findById(lesson.moduleId);
    if (module) {
      module.lessons = module.lessons.filter((l) => l.toString() !== id);
      await module.save();
    }

    await Lesson.findByIdAndDelete(id);

    res.json({ message: 'Lesson deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getModulesByClass = async (req, res) => {
  try {
    const { courseId } = req.params;

    const modules = await Module.find({ courseId }).populate({
      path: 'lessons',
      model: 'Lesson',
    });

    res.json(modules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
