const express = require("express");
const categoryRouter = express.Router();
const categoryController = require("../Controllers/categoryController");
const loggerMiddleware = require("../Middlewares/logger.middleware");
const { verifyJwt } = require("../Middlewares/verifyJwt.middleware");
const { verifyRole } = require("../Middlewares/verifyRole.middleware");
const checkPermission = require("../Middlewares/permissionMiddleware");
const fileUploadMulter = require("../Middlewares/fileUploadMulter.middleware");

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
