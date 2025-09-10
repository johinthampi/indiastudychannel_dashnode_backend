const express = require("express");
const {
  addJobCategory,
  updateJobCategory,
  deleteJobCategory,
  getAllJobCategories,
  getJobCategoryById,
} = require("../controller/jobCategory.controller");

const router = express.Router();

router.post("/add", addJobCategory);
router.get("/", getAllJobCategories);
router.get("/:id", getJobCategoryById);
router.put("/:id", updateJobCategory);
router.delete("/:id", deleteJobCategory);

module.exports = router;
