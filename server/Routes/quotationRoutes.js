const express = require("express");
const quotationRouter = express.Router();
const quotationController = require("../Controllers/quotationController");

quotationRouter.post("/create", quotationController.createQuotation);
quotationRouter.get("/", quotationController.getAllQuotations);
quotationRouter.get("/:id", quotationController.getQuotationById);
quotationRouter.patch("/:id", quotationController.updateQuotation);
// quotationRouter.delete("/:id", quotationController.deleteQuotation);

module.exports = quotationRouter;
