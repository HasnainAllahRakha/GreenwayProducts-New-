const express = require("express");
const productRouter = express.Router();
const productController = require("../Controllers/productController");

productRouter.post("/create", productController.createProduct);

module.exports = productRouter;
