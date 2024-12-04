const express = require("express");
const productRouter = express.Router();
const productController = require("../Controllers/productcontroller");
const { deleteImage } = require("../middlewares/productImageDelete.middleware");
const upload = require("../middlewares/multer.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const checkPermission = require("../middlewares/permissionMiddleware");
const fileUploadMulter = require("../middlewares/fileUploadMulter.middleware");

const multipleFileUploads = fileUploadMulter(
  "../uploads",
  10 * 1024 * 1024,
  ["jpeg", "jpg", "jpeg", "png", "gif"],
  "images",
  3,
  true
);

productRouter.post(
  "/create",
  verifyJwt,
  loggerMiddleware,
  checkPermission("create", "product"),
  multipleFileUploads,
  productController.createProduct
);

productRouter.patch(
  "/change-image/:id",
  verifyJwt,
  loggerMiddleware,
  checkPermission("update", "product"),
  upload.single("images"),
  productController.uploadImage
),
  productRouter.get("/", productController.getAllProducts);
productRouter.get(
  "/products-by-category-id/:id",
  productController.getProductByCategoryId
);
productRouter.get(
  "/active-products-by-category-id/:id",
  productController.getActiveProductByCategoryId
);
productRouter.get(
  "/active-products-by-sub-category-id/:id",
  productController.getActiveProductBySubCategoryId
);
productRouter.get("/active-products", productController.getActiveProducts);
productRouter.get("/:id", productController.getProductById);
productRouter.patch(
  "/update/:id",
  verifyJwt,
  loggerMiddleware,
  checkPermission("update", "product"),
  productController.updateProduct
);
productRouter.patch(
  "/status-change/:id",
  verifyJwt,
  loggerMiddleware,
  checkPermission("statusChange", "product"),
  productController.statusChangeOfProduct
);
productRouter.delete(
  "/delete/:id",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  productController.deleteProduct
);
productRouter.delete(
  "/image/:id",
  deleteImage,
  verifyJwt,
  loggerMiddleware,
  productController.deleteProductImage
);

module.exports = productRouter;
