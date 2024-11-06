const express = require("express");
const PotentialCustomerRouter = express.Router();
const PotentialCustomer = require("../Controllers/potentialCustomerController");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");

PotentialCustomerRouter.get(
  "/",
  verifyJwt,
  loggerMiddleware,
  PotentialCustomer.getPotentailCustomers
);

module.exports = PotentialCustomerRouter;
