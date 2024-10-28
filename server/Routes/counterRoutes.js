const express = require("express");
const countRouter = express.Router();
const countController = require("../Controllers/countController");

countRouter.get("/", countController.getAllCounts);
countRouter.get(
  "/sub-category-count-by-category-id",
  countController.subCategoryCountByCategory
);

module.exports = countRouter;
