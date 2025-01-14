const express = require("express");
const PotentialCustomerRouter = express.Router();
const PotentialCustomer = require("../Controllers/potentialCustomerController");
const { verifyJwt } = require("../Middlewares/verifyJwt.middleware");
const loggerMiddleware = require("../Middlewares/logger.middleware");

PotentialCustomerRouter.get(
  "/",
  verifyJwt,
  PotentialCustomer.getPotentailCustomers
);

module.exports = PotentialCustomerRouter;
