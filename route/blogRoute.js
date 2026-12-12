const express = require("express");
const {
  createBlog,
  getBlogById,
  getAllBlogs,
  deleteBlog,
  updateBlog,
} 
  = require("../controller/blogController.js");
const  protect  = require("../middleware/authmiddleware.js");
const router = express.Router();
router.post("/create", protect, createBlog);

//register user

router.get("/", getAllBlogs);
router.get("/blog/:id", getBlogById);
router.delete("/blog/:id", deleteBlog);
router.put("/blog/:id", updateBlog);

module.exports = router;