"/api/send-catalog";
const express = require("express");
const CatalogRouter = express.Router();
const PotentialCustomer = require("../Controllers/potentialCustomerController");
const requestRateLimiter = require("../Middlewares/requestRateLimiter.middleware");

CatalogRouter.post(
  "/send-catalog",
  requestRateLimiter,
  PotentialCustomer.sendCatalogUsingEmail
);

module.exports = CatalogRouter;
