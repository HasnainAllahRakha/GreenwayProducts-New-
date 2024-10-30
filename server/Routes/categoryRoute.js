const express = require("express");
const categoryRouter = express.Router();
const categoryController = require("../Controllers/categoryController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const upload = require("../middlewares/multer.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");

categoryRouter.post(
  "/create",
  loggerMiddleware,
  verifyJwt,
  upload.single("image"),
  categoryController.createCategory
);
categoryRouter.get("/", categoryController.getAllCategories);
categoryRouter.get("/:id", categoryController.getCategoryById);
categoryRouter.patch(
  "/update/:id",
  loggerMiddleware,
  verifyJwt,
  categoryController.updateCategory
);
categoryRouter.delete(
  "/delete/:id",
  loggerMiddleware,
  verifyJwt,
  categoryController.deleteCategory
);

module.exports = categoryRouter;
