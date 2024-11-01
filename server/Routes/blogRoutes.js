const express = require("express");
const blogRouter = express.Router();
const blogController = require("../Controllers/blogController");
const upload = require("../middlewares/blogMulter.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const multer = require("multer");
const { verifyRole } = require("../middlewares/verifyRole.middleware");

blogRouter.post(
  "/create",
  loggerMiddleware,
  verifyJwt,
  (req, res, next) => {
    upload.single("image")(req, res, (err) => {
      if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          success: false,
          message: "File size is too large. Maximum allowed size is 10MB.",
        });
      } else if (err) {
        return res.status(500).json({
          success: false,
          message: "An error occurred during file upload.",
        });
      }
      next();
    });
  },
  blogController.createBlog
);
blogRouter.get("/", blogController.getAllBlogs);
blogRouter.get("/active-blogs", blogController.getActiveBlogs);
blogRouter.get("/:id", blogController.getBlogById);
blogRouter.patch(
  "/change-image/:id",
  verifyJwt,
  upload.single("image"),
  blogController.uploadImage
),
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
  verifyRole("superAdmin"),
  blogController.deleteBlogById
);

module.exports = blogRouter;
