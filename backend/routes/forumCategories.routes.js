const express = require("express");
const router = express.Router();
const { userAuth } = require("../middleware/auth.middleware");

const {
    createCategory,
    getAllCategories,
    getCategoryById,
    deleteCategory,
    updateCategory
} = require("../controller/forumCategory.controller");
  

const { createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost } = require("../controller/forumPost.controller");
    
const {
        createComment,
        getCommentsByPost,
    deleteComment,
    updateComment
      } = require("../controller/forumComment.controller");
      

// Forum Categories
router.post("/categories", userAuth, createCategory);          // Create category
router.get("/categories", getAllCategories);                   // Get all categories
router.get("/categories/:id", getCategoryById);                // ✅ Get category by ID
router.delete("/categories/:id", userAuth, deleteCategory);    // ✅ Delete category
router.put("/categories/:id", userAuth, updateCategory); 
// Forum Posts
router.post("/posts", userAuth, createPost);
router.get("/posts", getAllPosts);
router.get("/posts/:id", getPostById);
router.put("/posts/:id", userAuth, updatePost);
router.delete("/posts/:id", userAuth, deletePost);
//Forum comments
  router.post("/comments/", userAuth, createComment);
  router.get("/comments/:postId", getCommentsByPost);
  router.delete("/comments/:id", userAuth, deleteComment);
  router.put("/comments/:id", userAuth, updateComment);

module.exports = router;
