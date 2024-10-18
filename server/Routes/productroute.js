const express = require("express");
const productRouter = express.Router();
const productController = require("../Controllers/productController");
const { deleteImage } = require("../middlewares/productImageDelete.middleware");
const upload = require("../middlewares/multer.middleware");

productRouter.post(
  "/create",
  upload.array("images", 3),
  productController.createProduct
);
productRouter.get("/", productController.getAllProducts);
productRouter.get("/:id", productController.getProductById);
productRouter.patch("/update/:id", productController.updateProduct);
productRouter.delete("/delete/:id", productController.deleteProduct);
productRouter.delete(
  "/image/:id",
  deleteImage,
  productController.deleteImagePath
);

module.exports = productRouter;
