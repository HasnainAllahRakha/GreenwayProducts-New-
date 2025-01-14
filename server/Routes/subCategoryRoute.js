const express = require("express");
const subCategoryRouter = express.Router();
const subCategoryController = require("../Controllers/subCategoryController");
const loggerMiddleware = require("../Middlewares/logger.middleware");
const { verifyJwt } = require("../Middlewares/verifyJwt.middleware");
const { verifyRole } = require("../Middlewares/verifyRole.middleware");
const checkPermission = require("../Middlewares/permissionMiddleware");
const fileUploadMulter = require("../Middlewares/fileUploadMulter.middleware");

subCategoryRouter.post(
  "/create",
  verifyJwt,
  loggerMiddleware,
  checkPermission("create", "subCategory"),
  fileUploadMulter(),
  subCategoryController.createSubCategory
);

subCategoryRouter.get("/", subCategoryController.getAllSubCategories);
subCategoryRouter.get("/:id", subCategoryController.getSubCategoryById);
subCategoryRouter.get(
  "/by-category-id/:id",
  subCategoryController.getSubCatByCatId
);
subCategoryRouter.patch(
  "/:id",
  verifyJwt,
  loggerMiddleware,
  checkPermission("update", "subCategory"),
  fileUploadMulter(),
  subCategoryController.updateSubCategory
);
subCategoryRouter.delete(
  "/delete/:id",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  subCategoryController.deleteSubCategory
);
// subCategoryRouter.delete(
//   "/delete-image:id",
//   loggerMiddleware,
//   subCategoryController.deleteSubCategoryImage
// );

module.exports = subCategoryRouter;
