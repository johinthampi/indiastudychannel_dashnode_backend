const { JobCategory } = require("../models/associations");

const addJobCategory = async (req, res) => {
  try {
    const category = await JobCategory.create(req.body);
    res.status(201).json({ message: "Job category created", category });
  } catch (error) {
    console.error("Add JobCategory Error:", error);
    res.status(500).json({ error: error.message });
  }
};

const updateJobCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await JobCategory.update(req.body, { where: { id } });
    if (updated) {
      const category = await JobCategory.findByPk(id);
      res.status(200).json({ message: "Updated successfully", category });
    } else {
      res.status(404).json({ message: "Category not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteJobCategory = async (req, res) => {
  try {
    const deleted = await JobCategory.destroy({ where: { id: req.params.id } });
    if (deleted) {
      res.status(200).json({ message: "Deleted successfully" });
    } else {
      res.status(404).json({ message: "Category not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllJobCategories = async (req, res) => {
  try {
    const categories = await JobCategory.findAll();
    res.status(200).json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getJobCategoryById = async (req, res) => {
  try {
    const category = await JobCategory.findByPk(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    res.status(200).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  addJobCategory,
  updateJobCategory,
  deleteJobCategory,
  getAllJobCategories,
  getJobCategoryById,
};
