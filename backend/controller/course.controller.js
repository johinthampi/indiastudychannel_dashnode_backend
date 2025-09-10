const { Course, CourseStream, CourseGroup, CourseLevel, CourseType, userModel, College, State, CourseCollege } = require("../models/associations");

const addCourse = async (req, res) => {
  try {
    const courseData = req.body;
    const collegeIds = courseData.collegeIds || [];

    if (!courseData.user_id) {
      return res.status(400).json({ error: "user_id is required" });
    }

    // Remove CollegeId if it's accidentally included
    delete courseData.CollegeId;
    
    const newCourse = await Course.create(courseData);

    // if (collegeIds.length > 0) {
    //   await newCourse.addColleges(collegeIds);
    // }
    if (collegeIds.length > 0) {
      const courseStreamId = courseData.CourseStreamId;

      for (const collegeId of collegeIds) {
        await CourseCollege.create({
          CourseId: newCourse.id,
          CollegeId: collegeId,
          CourseStreamId: courseStreamId || null, // optional fallback
        });
      }
    }

    const courseWithAssociations = await Course.findByPk(newCourse.id, {
      include: [
        // ... other includes
        { 
          model: College,
          as: 'colleges',  // Changed from 'college' to 'colleges'
          attributes: ["id", "college_name", "state_id"],
          through: { attributes: [] },
        }
      ],
    });

    res.status(201).json({
      message: "Course added successfully",
      course: courseWithAssociations,
    });
  } catch (error) {
    console.error("Add Course Error:", error);
    res.status(500).json({ error: error.message });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Course.destroy({ where: { id } });

    if (deleted) {
      return res.status(200).json({ message: "Course deleted successfully" });
    }
    res.status(404).json({ message: "Course not found" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting course", error });
  }
};

const updateCourse = async (req, res) => {
  console.log(req)
  try {
    const { id } = req.params;
    const updateData = req.body;
    const collegeIds = updateData.collegeIds || [];

    // Remove CollegeId if present
    delete updateData.CollegeId;

    const [updated] = await Course.update(updateData, { where: { id } });

    if (updated) {
      const course = await Course.findByPk(id);
      
      // Update colleges if provided
      if (collegeIds.length > 0) {
        await course.setColleges(collegeIds);
      }

      if (updateData.CourseStreamId && collegeIds.length > 0) {
        for (const collegeId of collegeIds) {
          await CourseCollege.update(
            { CourseStreamId: updateData.CourseStreamId },
            {
              where: {
                CourseId: course.id,
                CollegeId: collegeId,
              },
            }
          );
        }
      }

      const updatedCourse = await Course.findByPk(id, {
        include: [
          {
            model: CourseStream,
            as: "CourseStream", // Alias used in association (if you define it)
            attributes: ["id", "StreamName"]
          },
          {
            model: CourseGroup,
            as: "group", // from: Course.belongsTo(CourseGroup, { foreignKey: ..., as: "group" })
            attributes: ["id", "Group_Name"]
          },
          {
            model: CourseLevel,
            as: "CourseLevel", // define alias in association if not already
            attributes: ["id", "Course_Level_Name"]
          },
          {
            model: CourseType,
            as: "CourseType", // define alias in association if not already
            attributes: ["id", "CourseType"]
          },
          { 
            model: College,
            as: 'colleges', // Consistent naming
            attributes: ["id", "college_name", "state_id"],
            through: { attributes: [] },
            include: [
              {
                model: State,
                as: "state",
                attributes: ["id", "name"]
              }
            ]
          }
        ],
      });
      
      res.status(200).json({
        message: "Course updated successfully",
        course: updatedCourse,
      });
    } else {
      res.status(404).json({ message: "Course not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Error updating course", error });
  }
};

const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({
      include: [
        {
          model: CourseStream,
          as: "CourseStream", // Alias used in association (if you define it)
          attributes: ["id", "StreamName"]
        },
        {
          model: CourseGroup,
          as: "group", // from: Course.belongsTo(CourseGroup, { foreignKey: ..., as: "group" })
          attributes: ["id", "Group_Name"]
        },
        {
          model: CourseLevel,
          as: "CourseLevel", // define alias in association if not already
          attributes: ["id", "Course_Level_Name"]
        },
        {
          model: CourseType,
          as: "CourseType", // define alias in association if not already
          attributes: ["id", "CourseType"]
        },
        {
          model: College,
          as: 'colleges', // Consistent naming
          attributes: ["id", "college_name", "state_id"],
          through: { attributes: [] },
          include: [
            {
              model: State,
              as: "state",
              attributes: ["id", "name"]
            }
          ]
        }
      ],
    });
    res.status(200).json({ success: true, courses });
  } catch (error) {
    res.status(500).json({ message: "Error fetching courses", error });
  }
};

const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findByPk(id, {
      include: [
        {
          model: CourseStream,
          as: "CourseStream", // Alias used in association (if you define it)
          attributes: ["id", "StreamName"]
        },
        {
          model: CourseGroup,
          as: "group", // from: Course.belongsTo(CourseGroup, { foreignKey: ..., as: "group" })
          attributes: ["id", "Group_Name"]
        },
        {
          model: CourseLevel,
          as: "CourseLevel", // define alias in association if not already
          attributes: ["id", "Course_Level_Name"]
        },
        {
          model: CourseType,
          as: "CourseType", // define alias in association if not already
          attributes: ["id", "CourseType"]
        },
        {
          model: College,
          as: 'colleges', // Consistent naming
          attributes: ["id", "college_name", "state_id"],
          through: { attributes: [] },
          include: [
            {
              model: State,
              as: "state",
              attributes: ["id", "name"]
            }
          ]
        }
      ],
    });

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    res.status(200).json({ success: true, course });
  } catch (error) {
    res.status(500).json({ message: "Error fetching course", error });
  }
};

module.exports = {
  addCourse,
  deleteCourse,
  updateCourse,
  getAllCourses,
  getCourseById,
};