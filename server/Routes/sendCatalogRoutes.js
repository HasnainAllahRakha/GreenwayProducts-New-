"/api/send-catalog";
const express = require("express");
const CatalogRouter = express.Router();
const PotentialCustomer = require("../Controllers/potentialCustomerController");

CatalogRouter.post("/send-catalog", PotentialCustomer.sendCatalogUsingEmail);

module.exports = CatalogRouter;
