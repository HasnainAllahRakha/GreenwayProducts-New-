const express = require("express");
const categoryRouter = express.Router();
const categoryController = require("../Controllers/categoryController");

categoryRouter.post("/create", categoryController.createCategory);
categoryRouter.get("/", categoryController.getAllCategories);
categoryRouter.get("/:id", categoryController.getCategoryById);
categoryRouter.patch("/update/:id", categoryController.updateCategory);
categoryRouter.delete("/delete/:id", categoryController.deleteCategory);

module.exports = categoryRouter;
