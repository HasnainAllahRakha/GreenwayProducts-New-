const express = require("express");
const subCategoryRouter = express.Router();
const subCategoryController = require("../Controllers/subCategoryController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const upload = require("../middlewares/multer.middleware");

subCategoryRouter.post(
  "/create",
  loggerMiddleware,
  upload.single("image"),
  subCategoryController.createSubCategory
);

module.exports = subCategoryRouter;
