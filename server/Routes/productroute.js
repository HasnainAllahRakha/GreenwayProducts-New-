const express = require("express");
const productRouter = express.Router();
const productController = require("../Controllers/productcontroller");
const { deleteImage } = require("../middlewares/productImageDelete.middleware");
const upload = require("../middlewares/multer.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");

productRouter.post(
  "/create",
  loggerMiddleware,
  verifyJwt,
  upload.array("images", 3),
  productController.createProduct
);

productRouter.patch(
  "/change-image/:id",
  verifyJwt,
  upload.single("images"),
  productController.uploadImage
),
  productRouter.get("/", productController.getAllProducts);
productRouter.get("/active-products", productController.getActiveProducts);
productRouter.get("/:id", productController.getProductById);
productRouter.patch(
  "/update/:id",
  loggerMiddleware,
  verifyJwt,
  productController.updateProduct
);
productRouter.delete(
  "/delete/:id",
  loggerMiddleware,
  verifyJwt,
  productController.deleteProduct
);
productRouter.delete(
  "/image/:id",
  deleteImage,
  loggerMiddleware,
  verifyJwt,
  productController.deleteImagePath
);

module.exports = productRouter;
