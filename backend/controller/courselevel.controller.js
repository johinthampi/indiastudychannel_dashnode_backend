const CourseLevel = require("../models/courseLevel.model");

// Add a new course level
exports.addCourseLevel = async (req, res) => {
  try {
    const { Course_Level_Name, Is_Active } = req.body;
    const courseLevel = await CourseLevel.create({ Course_Level_Name, Is_Active });
    res.status(201).json(courseLevel);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a course level
exports.deleteCourseLevel = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await CourseLevel.destroy({ where: { id } });

    if (deleted) {
      res.status(200).json({ message: `CourseLevel with id ${id} deleted successfully.` });
    } else {
      res.status(404).json({ message: `CourseLevel with id ${id} not found.` });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update a course level
exports.updateCourseLevel = async (req, res) => {
  try {
    const { id } = req.params;
    const { Course_Level_Name, Is_Active } = req.body;

    const courseLevel = await CourseLevel.findByPk(id);
    if (!courseLevel) {
      return res.status(404).json({ message: `CourseLevel with id ${id} not found.` });
    }

    courseLevel.Course_Level_Name = Course_Level_Name ?? courseLevel.Course_Level_Name;
    courseLevel.Is_Active = Is_Active ?? courseLevel.Is_Active;
    await courseLevel.save();

    res.status(200).json({
      message: `CourseLevel with id ${id} updated successfully.`,
      courseLevel,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all course levels
exports.getAllCourseLevels = async (req, res) => {
  try {
    const courseLevels = await CourseLevel.findAll();
    res.status(200).json({ success: true, courseLevels });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Get a course level by ID
exports.getCourseLevelById = async (req, res) => {
  try {
    const { id } = req.params;
    const courseLevel = await CourseLevel.findByPk(id);

    if (!courseLevel) {
      return res.status(404).json({ success: false, message: `CourseLevel with id ${id} not found` });
    }

    res.status(200).json({ success: true, courseLevel });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};