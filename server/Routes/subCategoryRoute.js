const express = require("express");
const subCategoryRouter = express.Router();
const subCategoryController = require("../Controllers/subCategoryController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const multer = require("multer");
const upload = require("../middlewares/multer.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const checkPermission = require("../middlewares/permissionMiddleware");

subCategoryRouter.post(
  "/create",
  loggerMiddleware,
  verifyJwt,
  checkPermission("create", "subCategory"),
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
  subCategoryController.createSubCategory
);
subCategoryRouter.get(
  "/",
  loggerMiddleware,
  subCategoryController.getAllSubCategories
);
subCategoryRouter.get(
  "/:id",
  loggerMiddleware,
  subCategoryController.getSubCategoryById
);
subCategoryRouter.get(
  "/by-category-id/:id",
  subCategoryController.getSubCatByCatId
);
subCategoryRouter.patch(
  "/:id",
  loggerMiddleware,
  verifyJwt,
  checkPermission("update", "subCategory"),
  subCategoryController.updateSubCategory
);
subCategoryRouter.delete(
  "/delete/:id",
  loggerMiddleware,
  verifyJwt,
  verifyRole("superAdmin"),
  subCategoryController.deleteSubCategory
);
// subCategoryRouter.delete(
//   "/delete-image:id",
//   loggerMiddleware,
//   subCategoryController.deleteSubCategoryImage
// );

module.exports = subCategoryRouter;
