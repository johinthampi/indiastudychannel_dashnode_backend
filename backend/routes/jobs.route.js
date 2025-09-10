const express = require("express");
const router = express.Router();
const {
  addJob,
  deleteJob,
  updateJob,
  getAllJobs,
  getJobById,
  softDeleteJob,
  getJobsByCategory
} = require("../controller/jobs.controller");
const { userAuth } = require("../middleware/auth.middleware");

// Public routes
router.get("/", getAllJobs);
router.get("/:id", getJobById);
router.get("/category/:categoryId", getJobsByCategory);

// Protected routes
router.post("/",  addJob);
router.put("/:id", userAuth, updateJob);
router.delete("/:id",  deleteJob);
router.put("/soft/:id",  softDeleteJob);

module.exports = router;