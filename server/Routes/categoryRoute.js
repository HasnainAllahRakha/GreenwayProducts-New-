const express = require("express");
const categoryRouter = express.Router();
const categoryController = require("../Controllers/categoryController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const multer = require("multer");
const upload = require("../middlewares/multer.middleware");
const checkPermission = require("../middlewares/permissionMiddleware");

categoryRouter.post(
  "/create",
  loggerMiddleware,
  verifyJwt,
  checkPermission("create", "category"),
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
  categoryController.createCategory
);
categoryRouter.get("/", categoryController.getAllCategories);
categoryRouter.get("/:id", categoryController.getCategoryById);
categoryRouter.patch(
  "/update/:id",
  loggerMiddleware,
  verifyJwt,
  checkPermission("update", "category"),
  categoryController.updateCategory
);
categoryRouter.delete(
  "/delete/:id",
  loggerMiddleware,
  verifyJwt,
  verifyRole("superAdmin"),
  categoryController.deleteCategory
);

module.exports = categoryRouter;
