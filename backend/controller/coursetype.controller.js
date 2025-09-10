const CourseType = require("../models/courseType.model");

// Add CourseType
exports.addCourseType = async (req, res) => {
  try {
    const { CourseType: courseTypeName } = req.body;
    const courseType = await CourseType.create({ CourseType: courseTypeName });

    res.status(201).json(courseType);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete CourseType
exports.deleteCourseType = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await CourseType.destroy({ where: { id } });

    if (deleted) {
      res.status(200).json({
        message: `CourseType with id ${id} deleted successfully.`,
      });
    } else {
      res.status(404).json({ message: `CourseType with id ${id} not found.` });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update CourseType
exports.updateCourseType = async (req, res) => {
  try {
    const { id } = req.params;
    const { CourseType: courseTypeName } = req.body;

    const courseType = await CourseType.findByPk(id);
    if (!courseType) {
      return res
        .status(404)
        .json({ message: `CourseType with id ${id} not found.` });
    }

    courseType.CourseType = courseTypeName || courseType.CourseType;
    await courseType.save();

    res.status(200).json({
      message: `CourseType with id ${id} updated successfully.`,
      courseType,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all CourseTypes
exports.getAllCourseTypes = async (req, res) => {
  try {
    const courseTypes = await CourseType.findAll();
    res.status(200).json({
      success: true,
      courseTypes,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

// Get CourseType by ID
exports.getCourseTypeById = async (req, res) => {
  try {
    const { id } = req.params;
    const courseType = await CourseType.findByPk(id);

    if (!courseType) {
      return res.status(404).json({
        success: false,
        message: `CourseType with id ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      courseType,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};