const express = require("express");
const {
  addCourseType,
  deleteCourseType,
  updateCourseType,
  getAllCourseTypes,
  getCourseTypeById,
} = require("../controller/coursetype.controller");

const router = express.Router();

router.get("/", getAllCourseTypes);         // Get all CourseTypes
router.get("/:id", getCourseTypeById);      // Get CourseType by ID
router.post("/add", addCourseType);         // Add new CourseType
router.delete("/:id", deleteCourseType);    // Delete CourseType by ID
router.put("/:id", updateCourseType);       // Update CourseType by ID

module.exports = router;