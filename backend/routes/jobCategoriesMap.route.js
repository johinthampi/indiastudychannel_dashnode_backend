const express = require("express");
const {
  addJobCategoryMap,
  getAllMappings,
  getMappingById,
  deleteMapping
} = require("../controller/jobCategoriesMap.controller");

const router = express.Router();

router.post("/add", addJobCategoryMap);
router.get("/", getAllMappings);
router.get("/:id", getMappingById);
router.delete("/:id", deleteMapping);

module.exports = router;