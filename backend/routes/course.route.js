const express = require("express");
const {
  addCourse,
  deleteCourse,
  updateCourse,
  getAllCourses,
  getCourseById,
} = require("../controller/course.controller");

const router = express.Router();

router.get("/", getAllCourses);
router.get("/:id", getCourseById);
router.put("/:id", updateCourse);
router.post("/add", addCourse);
router.delete("/:id", deleteCourse);

module.exports = router;