const express = require("express");
const categoryRouter = express.Router();
const categoryController = require("../Controllers/categoryController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const checkPermission = require("../middlewares/permissionMiddleware");
const fileUploadMulter = require("../middlewares/fileUploadMulter.middleware");

categoryRouter.post(
  "/create",
  verifyJwt,
  loggerMiddleware,
  fileUploadMulter(),
  checkPermission("create", "category"),
  categoryController.createCategory
);
categoryRouter.get("/", categoryController.getAllCategories);
categoryRouter.get("/:id", categoryController.getCategoryById);
categoryRouter.patch(
  "/update/:id",
  verifyJwt,
  loggerMiddleware,
  checkPermission("update", "category"),
  fileUploadMulter(),
  categoryController.updateCategory
);
categoryRouter.delete(
  "/delete/:id",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  categoryController.deleteCategory
);

module.exports = categoryRouter;
