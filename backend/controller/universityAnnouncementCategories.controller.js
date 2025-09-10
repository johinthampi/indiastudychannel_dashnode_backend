const { UniversityAnnouncementCategories } = require("../models/associations");

// Create a new category
exports.createCategory = async (req, res) => {
  try {
    const { category_name } = req.body;

    if (!category_name) {
      return res.status(400).json({ success: false, message: "Category name is required" });
    }

    const category = await UniversityAnnouncementCategories.create({ category_name });

    res.status(201).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all categories
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await UniversityAnnouncementCategories.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get a single category by ID
exports.getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await UniversityAnnouncementCategories.findByPk(id);

    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }

    res.status(200).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update a category
exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { category_name } = req.body;

    const category = await UniversityAnnouncementCategories.findByPk(id);

    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }

    await category.update({ category_name });

    res.status(200).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete a category
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await UniversityAnnouncementCategories.findByPk(id);

    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }

    await category.destroy();

    res.status(200).json({ success: true, message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
