const Blog = require("../Models/blogModel");

exports.createBlog = async (req, res) => {
  try {
    const { title, content, author, image } = req.body;

    if (!title) {
      return res
        .status(400)
        .json({ status: false, messsage: "Title is required" });
    }
    if (!content) {
      return res
        .status(400)
        .json({ status: false, messsage: "Content is required" });
    }
    if (!author) {
      return res
        .status(400)
        .json({ status: false, messsage: "author is required" });
    }

    const imageURL = `/uploads/blog_images/${req.file.filename}`;
    const blog = new Blog({
      title,
      content,
      author,
      image: imageURL,
    });

    await blog.save();
    res.status(201).json({
      status: true,
      message: "Blog created successfully",
      data: blog,
    });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate({
      path: "author",
      select: "fullName -_id",
    });
    res.status(200).json({ status: true, data: blogs });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

exports.getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);
    res.status(200).json({ status: true, data: blog });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

exports.updateBlogbyId = async (req, res) => {
  try {
    console.log(req.params.id);
    console.log(req.body);
    const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedBlog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }
    res.status(200).json({ status: true, data: updatedBlog });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

exports.deleteBlogById = async (req, res) => {
  try {
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id);

    if (!deletedBlog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};
