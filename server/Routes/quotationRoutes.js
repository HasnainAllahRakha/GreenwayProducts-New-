const express = require("express");
const quotationRouter = express.Router();
const quotationController = require("../Controllers/quotationController");
const loggerMiddleware = require("../Middlewares/logger.middleware");
const { verifyJwt } = require("../Middlewares/verifyJwt.middleware");
const { verifyRole } = require("../Middlewares/verifyRole.middleware");
const checkPermission = require("../Middlewares/permissionMiddleware");
const requestRateLimiter = require("../Middlewares/requestRateLimiter.middleware");

quotationRouter.post(
  "/create",
  requestRateLimiter,
  loggerMiddleware,
  quotationController.createQuotation
);
quotationRouter.get("/", verifyJwt, quotationController.getAllQuotations);
quotationRouter.get("/:id", verifyJwt, quotationController.getQuotationById);
quotationRouter.patch(
  "/:id",
  verifyJwt,
  loggerMiddleware,
  checkPermission("statusChange", "quotations"),
  quotationController.updateQuotation
);
quotationRouter.delete(
  "/:id",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  quotationController.deleteQuotation
);

module.exports = quotationRouter;
