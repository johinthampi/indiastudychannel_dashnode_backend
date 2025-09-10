const express = require("express");
const router = express.Router();
const { userAuth } = require("../middleware/auth.middleware");
const {
  createComment,
  getCommentsByPost,
  deleteComment
} = require("../controller/forumComment.controller");


router.post("/", userAuth, createComment);
router.get("/:postId", getCommentsByPost);
router.delete("/:id", userAuth, deleteComment);

module.exports = router;
