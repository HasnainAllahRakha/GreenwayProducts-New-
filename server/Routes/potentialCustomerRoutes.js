const express = require("express");
const PotentialCustomerRouter = express.Router();
const PotentialCustomer = require("../Controllers/potentialCustomerController");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");

PotentialCustomerRouter.get(
  "/",
  verifyJwt,
  PotentialCustomer.getPotentailCustomers
);

module.exports = PotentialCustomerRouter;
