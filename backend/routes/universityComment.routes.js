const express = require("express");
const router = express.Router();
const {
  createComment,
  getComments,
  updateComment,
  deleteComment
} = require("../controller/universityComment.controller");
const { userAuth } = require("../middleware/auth.middleware");


router.post("/", userAuth,  createComment);
router.get("/:universityId", getComments);
router.put("/:id", userAuth,  updateComment);
router.delete("/:id", userAuth, deleteComment);

module.exports = router;
