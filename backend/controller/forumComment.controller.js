const { ForumComment, userModel, Post } = require("../models/associations");

const createComment = async (req, res) => {
    try {
      const { post_id, content } = req.body;
      const user_id = req.user.id;
  
      const post = await Post.findByPk(post_id);
      if (!post) return res.status(404).json({ message: "Post not found" });
  
      // Create the comment
      const comment = await ForumComment.create({ post_id, user_id, content });
  
      // Fetch the comment again with the author included
      const commentWithAuthor = await ForumComment.findByPk(comment.id, {
        include: {
          model: userModel,
          as: "author",
          attributes: ["id", "name", "email"]
        }
      });
  
      res.status(201).json({ message: "Comment created", comment: commentWithAuthor });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

const getCommentsByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    const comments = await ForumComment.findAll({
      where: { post_id: postId },
      include: {
        model: userModel,
        as: "author",
        attributes: ["id", "name", "email"]
      },
      order: [["created_at", "ASC"]]
    });
    res.status(200).json({ comments });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await ForumComment.findByPk(id);

    if (!comment) return res.status(404).json({ message: "Comment not found" });

    if (comment.user_id !== req.user.id) {
      return res.status(403).json({ message: "Forbidden: Not your comment" });
    }

    await comment.destroy();
    res.status(200).json({ message: "Comment deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateComment = async (req, res) => {
    try {
      const { id } = req.params;
      const { content } = req.body;
  
      const comment = await ForumComment.findByPk(id);
      if (!comment) return res.status(404).json({ message: "Comment not found" });
  
      if (comment.user_id !== req.user.id) {
        return res.status(403).json({ message: "Forbidden: Not your comment" });
      }
  
      comment.content = content;
      await comment.save();
  
      res.status(200).json({ message: "Comment updated", comment });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

module.exports = {
  createComment,
  getCommentsByPost,
    deleteComment,
    updateComment
};
