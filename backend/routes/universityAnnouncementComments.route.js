const express = require("express");
const router = express.Router();
const { userAuth } = require("../middleware/auth.middleware");
const {
  createComment,
  getComments,
  deleteComment,
} = require("../controller/universityAnnouncementComments.controller");

router.get("/:announcementId", getComments);
router.post("/", userAuth, createComment);
router.delete("/:id", userAuth, deleteComment);

module.exports = router;
