const express = require("express");
const productRouter = express.Router();
const productController = require("../Controllers/productController");
const { deleteImage } = require("../middlewares/productImageDelete.middleware");
const upload = require("../middlewares/multer.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");

productRouter.post(
  "/create",
  loggerMiddleware,
  upload.array("images", 3),
  productController.createProduct
);

productRouter.patch(
  "/change-image/:id",
  upload.single("images"),
  productController.uploadImage
),
  productRouter.get("/", productController.getAllProducts);
productRouter.get("/active-products", productController.getActiveProducts);
productRouter.get("/:id", productController.getProductById);
productRouter.patch(
  "/update/:id",
  loggerMiddleware,
  productController.updateProduct
);
productRouter.delete(
  "/delete/:id",
  loggerMiddleware,
  productController.deleteProduct
);
productRouter.delete(
  "/image/:id",
  deleteImage,
  loggerMiddleware,
  productController.deleteImagePath
);

module.exports = productRouter;
