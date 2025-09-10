const express = require("express");
const {
  addCourseLevel,
  deleteCourseLevel,
  updateCourseLevel,
  getAllCourseLevels,
  getCourseLevelById,
} = require("../controller/courselevel.controller");

const router = express.Router();

router.get("/", getAllCourseLevels);
router.get("/:id", getCourseLevelById);
router.post("/add", addCourseLevel);
router.delete("/:id", deleteCourseLevel);
router.put("/:id", updateCourseLevel);

module.exports = router;