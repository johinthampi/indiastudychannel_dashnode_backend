const express = require("express");
const upload = require("../config/multerConfig")

const {
  addCourseGroup,
  deleteCourseGroup,
  updateCourseGroup,
  getAllCourseGroups,
  getCourseGroupById,
} = require("../controller/coursegroup.controller");

const router = express.Router();

router.get("/", getAllCourseGroups);
router.get("/:id", getCourseGroupById);
router.post("/add", upload.single("Filename"), addCourseGroup);
router.delete("/:id", deleteCourseGroup);
//router.put("/:id", updateCourseGroup);
router.put("/:id", upload.single("Filename"), updateCourseGroup);

module.exports = router;