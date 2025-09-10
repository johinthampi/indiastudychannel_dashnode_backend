const { UniversityComment, University, userModel } = require("../models/associations");



const createComment = async (req, res) => {
  try {
    const { content, university_id } = req.body;
    const user_id = req.user?.id;

    if (!user_id) return res.status(401).json({ message: "Authentication required" });
    if (!university_id || !content?.trim()) return res.status(400).json({ message: "Missing required fields" });

    const university = await University.findByPk(university_id);
    if (!university) return res.status(404).json({ message: "University not found" });

    // Create and return comment with author in one operation
    const comment = await UniversityComment.create({
      content: content.trim(),
      university_id,
      user_id
    }, {
      include: [{
        model: userModel,
        as: "author",
        attributes: ["id", "name"]
      }]
    });

    return res.status(201).json({ 
      success: true, 
      comment: {
        ...comment.get({ plain: true }),
        author: req.user // Include author details from the request
      }
    });

  } catch (error) {
    console.error("Error creating comment:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


const getComments = async (req, res) => {
  try {
    const { universityId } = req.params;

    const comments = await UniversityComment.findAll({
      where: { university_id: universityId },
      attributes: ["id", "content", "createdAt", "university_id", "user_id"],
      include: [
        {
          model: userModel,
          as: "author",
          attributes: ["id", "name"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({ success: true, comments });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await UniversityComment.findByPk(id, {
      attributes: ["id", "user_id", "content"], // Only fetch what's needed
    });

    
    if (!comment) return res.status(404).json({ success: false, message: "Comment not found" });

    if (comment.user_id !== req.user.id)
      return res.status(403).json({ success: false, message: "Unauthorized" });

    comment.content = req.body.content;
    await comment.save();

    res.status(200).json({ success: true, comment });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user?.id || req.body.user_id; // Only use the authenticated user's ID

    if (!user_id) {
      return res.status(401).json({ success: false, message: "Unauthorized: user not authenticated" });
    }

    const comment = await UniversityComment.findByPk(id, {
      attributes: ["id", "user_id"], // No need to fetch content or timestamps
    });

    if (!comment) {
      return res.status(404).json({ success: false, message: "Comment not found" });
    }

    if (comment.user_id !== user_id) {
      return res.status(403).json({ success: false, message: "You are not allowed to delete this comment." });
    }

    await comment.destroy();

    return res.status(200).json({ success: true, message: "Comment deleted successfully." });
  } catch (error) {
    console.error("Delete comment error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createComment, getComments, updateComment, deleteComment };
