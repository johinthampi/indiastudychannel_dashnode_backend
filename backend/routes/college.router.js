const express = require("express");
const upload = require("../config/multerConfig")

const {
  addCollege,
  getAllColleges,
  getCollegeById,
  updateCollege,
  deleteCollege,
  restoreCollege,
  uploadCollegePhoto // Add this
} = require("../controller/colleges.controller");

const {
  createReview,
  getReviews,
  updateReview,
  deleteReview,
  getReviewById,
} = require("../controller/collegeReview.controller");

const router = express.Router();

// Get all colleges
router.get("/", getAllColleges);
// Get a specific college
router.get("/:id", getCollegeById);
// Add a new college
//router.post("/add", addCollege);
router.post("/add", upload.single("photo"), addCollege); // <--- add photo upload middleware
// Update a college
router.put("/:id", upload.single("photo"), updateCollege);
// Delete a college
router.delete("/:id", deleteCollege);
router.put("/:id/restore", restoreCollege); 
router.put("/:id/photo", upload.single("photo"), uploadCollegePhoto);

// Review routes
// router.post("/:id/reviews",createReview); // Create a review for a college
// router.get("/:id/reviews", getReviews); // Get reviews
//  for a specific college
// Review routes - updated to be more explicit
router.post("/:collegeId/reviews", createReview);
router.get("/:collegeId/reviews", getReviews); // This will properly pass collegeId to controller
router.put("/reviews/:id", updateReview); // Update a review
router.delete("/reviews/:id",  deleteReview); // Delete a review
router.get("/reviews/:id", getReviewById); // Get a single review by ID


module.exports = router;
