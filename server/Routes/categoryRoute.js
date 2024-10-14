const express = require("express");
const categoryRouter = express.Router();
const categoryController = require("../Controllers/categoryController");

categoryRouter.post("/create", categoryController.createCategory);

module.exports = categoryRouter;
