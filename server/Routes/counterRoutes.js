const express = require("express");
const countRouter = express.Router();
const countController = require("../Controllers/countController");

countRouter.get("/", countController.getAllCounts);
countRouter.get(
  "/sub-category-count-by-category-id",
  countController.subCategoryCountByCategory
);
countRouter.get(
  "/products-count-by-sub-category-id",
  countController.productCountBySubCategory
);
// countRouter.get(
//   "/products-count-by-category-id",
//   countController.productCountByCategory
// );

module.exports = countRouter;
