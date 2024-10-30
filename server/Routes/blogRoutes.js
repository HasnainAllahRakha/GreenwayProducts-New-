const express = require("express");
const blogRouter = express.Router();
const blogController = require("../Controllers/blogController");
const upload = require("../middlewares/blogMulter.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");

blogRouter.post(
  "/create",
  loggerMiddleware,
  verifyJwt,
  upload.single("image"),
  blogController.createBlog
);
blogRouter.get("/", blogController.getAllBlogs);
blogRouter.get("/active-blogs", blogController.getActiveBlogs);
blogRouter.get("/:id", blogController.getBlogById);
blogRouter.patch(
  "/:id",
  loggerMiddleware,
  verifyJwt,
  blogController.updateBlogbyId
);
blogRouter.delete(
  "/:id",
  loggerMiddleware,
  verifyJwt,
  blogController.deleteBlogById
);

module.exports = blogRouter;
