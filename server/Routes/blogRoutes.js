const express = require("express");
const blogRouter = express.Router();
const blogController = require("../Controllers/blogController");
const upload = require("../middlewares/blogMulter.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const checkPermission = require("../middlewares/permissionMiddleware");
const fileUploadMulter = require("../middlewares/fileUploadMulter.middleware");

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
  upload.single("image"),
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

//  (req, res, next) => {
//     upload.single("image")(req, res, (err) => {
//       if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
//         return res.status(400).json({
//           success: false,
//           message: "File size is too large. Maximum allowed size is 10MB.",
//         });
//       } else if (err) {
//         return res.status(500).json({
//           success: false,
//           message: "An error occurred during file upload.",
//         });
//       }
//       next();
//     });
//   },
