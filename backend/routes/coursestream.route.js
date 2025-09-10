const express = require("express");
const {
  addCourseStream,
  deleteCourseStream,
  updateCourseStream,
  getAllCourseStreams,
  getCourseStreamById,
  addGroupsToStream,
  removeGroupsFromStream,
  getStreamGroups,
} = require("../controller/coursestream.controller");

const router = express.Router();

router.get("/", getAllCourseStreams);
router.get("/:id", getCourseStreamById);
router.post("/add", addCourseStream);
router.delete("/:id", deleteCourseStream);
router.put("/:id", updateCourseStream);

// Group association management
router.post("/:streamId/groups", addGroupsToStream); // Add groups to a stream
router.delete("/:streamId/groups", removeGroupsFromStream); // Remove groups from a stream
router.get("/:streamId/groups", getStreamGroups); // Get all groups for a stream


module.exports = router;
