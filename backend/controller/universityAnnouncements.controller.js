const { UniversityAnnouncements, userModel, University, UniversityAnnouncementCategories } = require("../models/associations");

//Create a new article
exports.createAnnouncement = async (req, res) => {
  try {
    const { article_title, article_summary, article_body, university_id, category_id } = req.body;
    const user_id = req.user.id;

    const article = await UniversityAnnouncements.create({
      article_title,
      article_summary,
      article_body,
      university_id,
      user_id,
      category_id
    });

    res.status(201).json({ success: true, article });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// Get all articles with optional university_id filter
exports.getAnnouncements = async (req, res) => {
  try {
    const { university_id } = req.query;

    const whereClause = university_id ? { university_id } : {};

    const articles = await UniversityAnnouncements.findAll({
      where: whereClause,
      order: [["createdAt", "DESC"]],
      include: [
        { model: userModel, as: "author", attributes: ["id", "name", "email"] },
        { model: University, as: "university", attributes: ["id", "university_name"] },
        { model: UniversityAnnouncementCategories, as: "category", attributes: ["id", "category_name"] }
      ]
    });

    res.status(200).json({ success: true, articles });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get a single article by ID with associations
exports.getAnnouncementById = async (req, res) => {
  try {
    const article = await UniversityAnnouncements.findByPk(req.params.id, {
      include: [
        { association: "author", attributes: ["id", "name", "email"] },
        { association: "university", attributes: ["id", "university_name"] },
        { association: "category", attributes: ["id", "category_name"] }
      ]
    });

    if (!article) return res.status(404).json({ success: false, message: "Article not found" });

    res.status(200).json({ success: true, article });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update an article
exports.updateAnnouncement = async (req, res) => {
  try {
    const article = await UniversityAnnouncements.findByPk(req.params.id);

    if (!article) return res.status(404).json({ success: false, message: "Article not found" });

    if (article.user_id !== req.user.id) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    const { article_title, article_summary, article_body, university_id, category_id } = req.body;

    await article.update({ article_title, article_summary, article_body, university_id, category_id });

    res.status(200).json({ success: true, article });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete an article
exports.deleteAnnouncement = async (req, res) => {
  try {
    const article = await UniversityAnnouncements.findByPk(req.params.id);

    if (!article) return res.status(404).json({ success: false, message: "Article not found" });

    if (article.user_id !== req.user.id) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    await article.destroy();
    res.status(200).json({ success: true, message: "Article deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
