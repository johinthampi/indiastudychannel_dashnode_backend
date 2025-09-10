const { AnnouncementComments, userModel } = require("../models/associations");

exports.createComment = async (req, res) => {
  try {
    const { comment_text, announcement_id } = req.body;
    const user_id = req.user.id;
    const comment = await AnnouncementComments.create({ comment_text, announcement_id, user_id });
    res.status(201).json({ success: true, comment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getComments = async (req, res) => {
  try {
    const { announcementId } = req.params;
    const comments = await AnnouncementComments.findAll({
      where: { announcement_id: announcementId },
      include: [{ model: userModel,as:"author", attributes: ['name', 'email'] }],
      order: [['createdAt', 'DESC']],
    });
    res.status(200).json({ success: true, comments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await AnnouncementComments.findByPk(id);
    if (!comment || comment.user_id !== req.user.id) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }
    await comment.destroy();
    res.status(200).json({ success: true, message: "Comment deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
