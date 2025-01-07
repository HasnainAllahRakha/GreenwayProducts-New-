const Blog = require("../Models/blogModel");
const fs = require("fs");
const path = require("path");
const uploadToCloudinary = require("../middlewares/cloudinaryUploader.middleware");
const { v2: cloudinary } = require("cloudinary");
const { extractPublicId } = require("cloudinary-build-url");

exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    const author = req.admin.id;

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

    // Save the data and image URL to MongoDB
    const blog = new Blog({
      title,
      content,
      author,
    });

    const folderName = "Greenway";

    // Handle banner image upload
    if (req.files && req.files["image"] && req.files["image"][0]) {
      const bannerFile = req.files["image"][0];
      const localFilePath = path.resolve(bannerFile.path);
      const cloudinaryUrl = await uploadToCloudinary(localFilePath, folderName);
      blog.image = cloudinaryUrl;
    }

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
    const blogs = await Blog.find()
      .populate({
        path: "author",
        select: "fullName -_id",
      })
      .sort({ createdAt: -1 });
    res.status(200).json({ status: true, data: blogs });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};
exports.getActiveBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ isActive: true })
      .populate({
        path: "author",
        select: "fullName -_id",
      })
      .sort({ createdAt: -1 });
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
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }

    // update image on db and cloudinary
    const folderName = "Greenway";

    // Handle banner image upload
    if (req.files && req.files["image"] && req.files["image"][0]) {
      const bannerFile = req.files["image"][0];
      const localFilePath = path.resolve(bannerFile.path);
      const cloudinaryUrl = await uploadToCloudinary(
        localFilePath,
        folderName,
        blog.image
      );
      blog.image = cloudinaryUrl;
      await blog.save();
    }

    const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedBlog) {
      return res.status(404).json({ status: false, message: "Blog not found" });
    }
    res.status(200).json({ status: true, data: updatedBlog });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

// Delete a blog by ID
exports.deleteBlogById = async (req, res) => {
  try {
    // Find the blog to access its image before deletion
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ status: false, message: "Blog not found" });
    }

    // Check if the blog has an image
    if (blog.image) {
      // Delete the image from Cloudinary
      try {
        const publicId = extractPublicId(blog.image); // Extract public_id from the image URL
        await cloudinary.uploader.destroy(publicId);
      } catch (error) {
        console.error("Error deleting image from Cloudinary:", error);
      }
    }

    // Delete the blog document
    await Blog.findByIdAndDelete(req.params.id);

    res
      .status(200)
      .json({ status: true, message: "Blog with image deleted successfully" });
  } catch (error) {
    console.error("Error in deleteBlogById:", error);
    res.status(500).json({ status: false, message: "Internal Server error" });
  }
};

// exports.uploadImage = async (req, res) => {
//   const { id } = req.params;
//   try {
//     // Check if product with the same name or productCode already exists
//     const existingBlog = await Blog.findById(id);
//     if (!existingBlog) {
//       return res.status(400).json({
//         success: false,
//         message: "Blog Not found",
//       });
//     }

//     // Check if images were uploaded
//     if (!req.file) {
//       return res
//         .status(400)
//         .json({ status: false, message: "No image uploaded" });
//     }

//     // Delete the existing image file if it exists
//     if (existingBlog.image) {
//       const existingImagePath = path.join(__dirname, "..", existingBlog.image);
//       fs.unlink(existingImagePath, (err) => {
//         if (err) {
//           console.error("Error deleting existing image:", err.message);
//         }
//       });
//     }

//     // Collect image URL
//     const imageUrl = `/uploads/blog_images/${req.file.filename}`;
//     if (existingBlog) {
//       existingBlog.image = imageUrl;
//       await existingBlog.save();
//       res.status(201).json({
//         status: true,
//         message: "Image uploaded Success",
//         data: existingBlog,
//       });
//     }
//   } catch (error) {
//     console.log(error.message);
//     res.status(500).json({ status: false, message: "Internal Server error" });
//   }
// };
