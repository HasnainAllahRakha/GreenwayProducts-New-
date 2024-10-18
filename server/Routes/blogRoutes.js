const express = require("express");
const blogRouter = express.Router();
const blogController = require("../Controllers/blogController");
const upload = require("../middlewares/blogMulter.middleware");

blogRouter.post("/create", upload.single("image"), blogController.createBlog);
blogRouter.get("/", blogController.getAllBlogs);
blogRouter.get("/:id", blogController.getBlogById);
blogRouter.patch("/:id", blogController.updateBlogbyId);
blogRouter.delete("/:id", blogController.deleteBlogById);

module.exports = blogRouter;
