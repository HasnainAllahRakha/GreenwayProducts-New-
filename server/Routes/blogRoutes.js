const express = require("express");
const blogRouter = express.Router();
const blogController = require("../Controllers/blogController");
const upload = require("../middlewares/blogMulter.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");

blogRouter.post(
  "/create",
  loggerMiddleware,
  upload.single("image"),
  blogController.createBlog
);
blogRouter.get("/", blogController.getAllBlogs);
blogRouter.get("/active-blogs", blogController.getActiveBlogs);
blogRouter.get("/:id", blogController.getBlogById);
blogRouter.patch("/:id", loggerMiddleware, blogController.updateBlogbyId);
blogRouter.delete("/:id", loggerMiddleware, blogController.deleteBlogById);

module.exports = blogRouter;
