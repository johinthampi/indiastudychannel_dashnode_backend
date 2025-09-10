const Course = require("../models/course.model");
const CourseGroup = require("../models/courseGroup.model");
const CourseStream = require("../models/courseStream.model");

exports.addCourseGroup = async (req, res) => {
  try {
    const {
      Group_Name,
      Summary,
      Description,
      Description2,
      // Filename,
      PageTitle,
      Meta_Title,
      Meta_Description,
      Meta_Keywords,
    } = req.body;
    const fileName = req.file?.filename;


    const newGroup = await CourseGroup.create({
      Group_Name,
      Summary,
      Description,
      Description2,
      Filename: fileName,
      PageTitle,
      Meta_Title,
      Meta_Description,
      Meta_Keywords,
    });

    res.status(201).json(newGroup);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteCourseGroup = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await CourseGroup.destroy({ where: { id } });

    if (deleted) {
      res.status(200).json({ message: `CourseGroup with id ${id} deleted.` });
    } else {
      res.status(404).json({ message: `CourseGroup with id ${id} not found.` });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateCourseGroup = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (req.file) {
      updateData.Filename = req.file.filename; // or req.file.path if you store full path
    }

    const group = await CourseGroup.findByPk(id);
    if (!group) {
      return res.status(404).json({ message: `CourseGroup with id ${id} not found.` });
    }

    await group.update(updateData);

    res.status(200).json({
      message: `CourseGroup with id ${id} updated successfully.`,
      group,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllCourseGroups = async (req, res) => {
  try {
    const groups = await CourseGroup.findAll({
      include: [
        {
          model: CourseStream,
          as: "streams"
        },
        {
          model: Course,
          as: "courses",
          attributes: ["id", "Course_Full_Name","Summary"]
        }
      ]
    });
    res.status(200).json({ success: true, groups });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getCourseGroupById = async (req, res) => {
  try {
    const { id } = req.params;
    const group = await CourseGroup.findByPk(id,{
      include: [
        {
          model: CourseStream,
          as: "streams" // include stream
        },
        {
          model: Course,
          as:"courses",
          attributes: ["id", "Course_Name", "Summary"] // include related courses
        }
      ]
    });

    if (!group) {
      return res.status(404).json({ success: false, message: `CourseGroup with id ${id} not found` });
    }

    res.status(200).json({ success: true, group });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};