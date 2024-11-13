const express = require("express");
const productRouter = express.Router();
const productController = require("../Controllers/productcontroller");
const { deleteImage } = require("../middlewares/productImageDelete.middleware");
const upload = require("../middlewares/multer.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const multer = require("multer");
const checkPermission = require("../middlewares/permissionMiddleware");

productRouter.post(
  "/create",
  verifyJwt,
  loggerMiddleware,
  checkPermission("create", "product"),
  (req, res, next) => {
    upload.array("images", 3)(req, res, (err) => {
      if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          success: false,
          message:
            "File size is too large. Maximum allowed size is 10MB per file.",
        });
      } else if (err) {
        return res.status(500).json({
          success: false,
          message: "An error occurred during file upload.",
        });
      }
      next();
    });
  },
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
  productController.deleteImagePath
);

module.exports = productRouter;
