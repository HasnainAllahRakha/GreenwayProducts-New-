const express = require("express");
const subCategoryRouter = express.Router();
const subCategoryController = require("../Controllers/subCategoryController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const upload = require("../middlewares/multer.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");

subCategoryRouter.post(
  "/create",
  loggerMiddleware,
  verifyJwt,
  upload.single("image"),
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
  subCategoryController.updateSubCategory
);
subCategoryRouter.delete(
  "/delete/:id",
  loggerMiddleware,
  verifyJwt,
  subCategoryController.deleteSubCategory
);
// subCategoryRouter.delete(
//   "/delete-image:id",
//   loggerMiddleware,
//   subCategoryController.deleteSubCategoryImage
// );

module.exports = subCategoryRouter;
