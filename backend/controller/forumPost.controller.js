const { Post, userModel, ForumCategory } = require("../models/associations");

const createPost = async (req, res) => {
  try {
    const {categories_id, title, content } = req.body;
    const user_id = req.user.id;
    const post = await Post.create({ user_id, categories_id, title, content });
    res.status(201).json({ message: "Post created", post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({
      include: [
        { model: userModel, as: "author", attributes: ["id", "name", "email"] },
        { model: ForumCategory, as: "category", attributes: ["id", "name"] }
      ]
    });
    res.status(200).json({ posts });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id, {
      include: [
        { model: userModel, as: "author", attributes: ["id", "name", "email"] },
        { model: ForumCategory, as: "category", attributes: ["id", "name"] }
      ]
    });

    if (!post) return res.status(404).json({ message: "Post not found" });

    res.status(200).json({ post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { categories_id, title, content } = req.body;

    const post = await Post.findByPk(id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    // Optional: check if the logged-in user is the post owner
    if (post.user_id !== req.user.id) {
      return res.status(403).json({ message: "Forbidden: Not your post" });
    }

    await post.update({ categories_id, title, content });

    res.status(200).json({ message: "Post updated", post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findByPk(id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    // Optional: check if the logged-in user is the post owner
    if (post.user_id !== req.user.id) {
      return res.status(403).json({ message: "Forbidden: Not your post" });
    }

    await post.destroy();

    res.status(200).json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



module.exports = { createPost, getAllPosts, getPostById ,
  updatePost,
  deletePost,};
