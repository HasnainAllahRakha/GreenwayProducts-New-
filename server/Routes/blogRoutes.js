const express = require("express");
const blogRouter = express.Router();
const blogController = require("../Controllers/blogController");
const loggerMiddleware = require("../Middlewares/logger.middleware");
const { verifyJwt } = require("../Middlewares/verifyJwt.middleware");
const { verifyRole } = require("../Middlewares/verifyRole.middleware");
const checkPermission = require("../Middlewares/permissionMiddleware");
const fileUploadMulter = require("../Middlewares/fileUploadMulter.middleware");

blogRouter.post(
  "/create",
  verifyJwt,
  loggerMiddleware,
  checkPermission("create", "blog"),
  fileUploadMulter(),
  blogController.createBlog
);
blogRouter.get("/", blogController.getAllBlogs);
blogRouter.get("/active-blogs", blogController.getActiveBlogs);
blogRouter.get("/:id", blogController.getBlogById);
blogRouter.patch(
  "/change-image/:id",
  verifyJwt,
  loggerMiddleware,
  checkPermission("update", "blog"),
  fileUploadMulter(),
  blogController.uploadImage
),
  blogRouter.patch(
    "/:id",
    verifyJwt,
    loggerMiddleware,
    checkPermission("update", "blog"),
    fileUploadMulter(),
    blogController.updateBlogbyId
  );
blogRouter.delete(
  "/:id",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  blogController.deleteBlogById
);

module.exports = blogRouter;
