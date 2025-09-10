const express = require("express");
const router = express.Router();

const {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require("../controller/universityAnnouncementCategories.controller");

const { userAuth } = require("../middleware/auth.middleware");

router.get("/", getAllCategories);
router.get("/:id", getCategoryById);
router.post("/", userAuth, createCategory);
router.put("/:id", userAuth, updateCategory);
router.delete("/:id", userAuth, deleteCategory);

module.exports = router;
