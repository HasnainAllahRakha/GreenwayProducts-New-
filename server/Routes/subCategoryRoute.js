const express = require("express");
const subCategoryRouter = express.Router();
const subCategoryController = require("../Controllers/subCategoryController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const multer = require("multer");
const upload = require("../middlewares/multer.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const checkPermission = require("../middlewares/permissionMiddleware");
const singleFileUploadMulter = require("../middlewares/singleFileUploadMulter.middleware");

subCategoryRouter.post(
  "/create",
  loggerMiddleware,
  verifyJwt,
  checkPermission("create", "subCategory"),
  singleFileUploadMulter(
    "uploads/sub-category-images",
    10 * 1024 * 1024,
    ["jpeg", "jpg", "png", "gif"],
    "image"
  ),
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
