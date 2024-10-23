const express = require("express");
const quotationRouter = express.Router();
const quotationController = require("../Controllers/quotationController");
const loggerMiddleware = require("../middlewares/logger.middleware");

quotationRouter.post(
  "/create",
  loggerMiddleware,
  quotationController.createQuotation
);
quotationRouter.get("/", quotationController.getAllQuotations);
quotationRouter.get("/:id", quotationController.getQuotationById);
quotationRouter.patch(
  "/:id",
  loggerMiddleware,
  quotationController.updateQuotation
);
quotationRouter.delete(
  "/:id",
  loggerMiddleware,
  quotationController.deleteQuotation
);

module.exports = quotationRouter;
