const express = require("express");
const quotationRouter = express.Router();
const quotationController = require("../Controllers/quotationController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const checkPermission = require("../middlewares/permissionMiddleware");

quotationRouter.post(
  "/create",
  loggerMiddleware,
  quotationController.createQuotation
);
quotationRouter.get("/", verifyJwt, quotationController.getAllQuotations);
quotationRouter.get("/:id", verifyJwt, quotationController.getQuotationById);
quotationRouter.patch(
  "/:id",
  loggerMiddleware,
  verifyJwt,
  checkPermission("update", "quotations"),
  quotationController.updateQuotation
);
quotationRouter.delete(
  "/:id",
  loggerMiddleware,
  verifyJwt,
  verifyRole("superAdmin"),
  quotationController.deleteQuotation
);

module.exports = quotationRouter;
