const express = require("express");
const PotentialCustomerRouter = express.Router();
const PotentialCustomer = require("../Controllers/potentialCustomerController");

PotentialCustomerRouter.get("/", PotentialCustomer.getPotentailCustomers);

module.exports = PotentialCustomerRouter;
