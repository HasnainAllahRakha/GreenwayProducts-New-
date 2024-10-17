const express = require("express");
const quotationRouter = express.Router();
const quotationController = require("../Controllers/quotationController");

quotationRouter.post("/create", quotationController.createQuotation);
// quotationRouter.get("/", quotationController.getAllBlogs);
// quotationRouter.get("/:id", quotationController.getBlogById);
// quotationRouter.patch("/:id", quotationController.updateBlogbyId);
// quotationRouter.delete("/:id", quotationController.deleteBlogById);

module.exports = quotationRouter;
