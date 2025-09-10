const { ForumCategory, userModel } = require("../models/associations");

const createCategory = async (req, res) => {
  try {
   
    // console.log("token--",token);
    
    const { name, description } = req.body;
    const user_id = req.user.id; // Use authenticated user ID

    const category = await ForumCategory.create({
      name: req.body.name,
      description: req.body.description,
      user_id: req.user.id // from authenticated user
    });
    res.status(201).json({ message: "Category created", category });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllCategories = async (req, res) => {
  try {
    console.log("👉 getAllCategories hit");
    //const token = req.cookies.next-auth.session-token
    const categories = await ForumCategory.findAll({
      include: [{ model: userModel, as: "creator", attributes: ["id", "name", "email"] }],
      logging: console.log
    });
    res.status(200).json({ categories });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ New: Get category by ID
const getCategoryById = async (req, res) => {
  try {
    const category = await ForumCategory.findByPk(req.params.id, {
      include: [{ model: userModel, as: "creator", attributes: ["id", "name", "email"] }]
    });

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json({ category });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ New: Delete category
const deleteCategory = async (req, res) => {
  try {
    const deleted = await ForumCategory.destroy({
      where: { id: req.params.id }
    });

    if (!deleted) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const [updated] = await ForumCategory.update(updateData, {
      where: { id }
    });

    if (updated) {
      const updatedCategory = await ForumCategory.findByPk(id, {
        include: [{ model: userModel, as: "creator", attributes: ["id", "name", "email"] }]
      });
      res.status(200).json({
        message: "Category updated successfully",
        category: updatedCategory
      });
    } else {
      res.status(404).json({ message: `Category with id ${id} not found.` });
    }
  } catch (error) {
    console.error("Update Category Error:", error);
    res.status(500).json({
      message: "An error occurred while updating the category.",
      error: error.message
    });
  }
};


module.exports = {
  createCategory,
  getAllCategories,
  getCategoryById,
  deleteCategory,
  updateCategory
};
