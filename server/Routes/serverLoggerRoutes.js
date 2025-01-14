const express = require("express");
const serverLoggerRouter = express.Router();
const serverLoggerController = require("../Controllers/serverLoggerController");
const { verifyJwt } = require("../Middlewares/verifyJwt.middleware");
const { verifyRole } = require("../Middlewares/verifyRole.middleware");

serverLoggerRouter.get(
  "/",
  verifyJwt,
  verifyRole("superAdmin"),
  serverLoggerController.getAllLogs
);

module.exports = serverLoggerRouter;
