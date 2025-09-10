const express = require("express");
const upload = require("../config/multerConfig")
//const { userAuth } = require("../middleware/auth.middleware"); // <-- make sure it's imported
const {
  universitiesAdd,
  deleteUniversity,
  updateUniversity,
  getAllUniversities,
  getUniversityById,
  softDeleteUniversity,
  uploadUniversityPhoto
} = require("../controller/universities.controller");

const router = express.Router();

// Public Routes
router.get("/", getAllUniversities);
router.get("/:id", getUniversityById);

// Protected Routes
//router.use(userAuth); // Apply auth middleware below this line

router.post("/add", upload.single("photo"),universitiesAdd);
router.put("/:id", upload.single("photo"), updateUniversity);
router.delete("/:id", deleteUniversity);
router.put("/hide/:id", softDeleteUniversity);
router.put("/:id/photo", upload.single("photo"), uploadUniversityPhoto);

module.exports = router;