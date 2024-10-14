const express = require("express");
const productRouter = express.Router();
const productController = require("../Controllers/productController");

productRouter.post("/create", productController.createProduct);
productRouter.get("/", productController.getAllProducts);
productRouter.get("/:id", productController.getProductById);
productRouter.patch("/update/:id", productController.updateProduct);
productRouter.delete("/delete/:id", productController.deleteProduct);

module.exports = productRouter;
