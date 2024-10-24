const express = require("express");
const categoryRouter = express.Router();
const categoryController = require("../Controllers/categoryController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const upload = require("../middlewares/multer.middleware");

categoryRouter.post(
  "/create",
  loggerMiddleware,
  upload.single("image"),
  categoryController.createCategory
);
categoryRouter.get("/", categoryController.getAllCategories);
categoryRouter.get("/:id", categoryController.getCategoryById);
categoryRouter.patch(
  "/update/:id",
  loggerMiddleware,
  categoryController.updateCategory
);
categoryRouter.delete(
  "/delete/:id",
  loggerMiddleware,
  categoryController.deleteCategory
);

module.exports = categoryRouter;
