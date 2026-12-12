const blogMode = require("../model/blogModel.js");
// create a new blog
const createBlog = async (req, res) => {
  try {
    const { title, content, image } = req.body;

    // Check required fields
    if (!title || !content) {
      return res.status(400).json({
        message: "Please fill all fields",
      });
    }
    const blog = await blogMode.create({
      title,
      content,
      image,
      author: req.user.id,
    });
    const populatedBlog = await blog.populate("author", "-password -phonumber");
    res
      .status(201)
      .json({ message: "Blog created successfully", blog: populatedBlog });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// get all blogs
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await blogMode.find().populate("author", "-password ");
    res.status(200).json({ blogs });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// get a single blog
const getBlogById = async (req, res) => {
  try {
    const blog = await blogMode
      .findById(req.params.id)
      .populate("author", "-password ");
    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }
    res.status(200).json({ message: "Blog found", blog });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// delete a blog
const deleteBlog = async (req, res) => {
  try {
    const blog = await blogMode.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
//update a blog
const updateBlog = async (req, res) => {
  try {
    const blog = await blogMode.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }
    const { title, content, image } = req.body;
    if (title) blog.title = title;
    if (content) blog.content = content;
    if (image) blog.image = image;
    await blog.save();
    res.status(200).json({ message: "Blog updated successfully", blog });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  deleteBlog,
  updateBlog,
};