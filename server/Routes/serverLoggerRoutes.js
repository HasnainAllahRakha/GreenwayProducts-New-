const express = require("express");
const serverLoggerRouter = express.Router();
const serverLoggerController = require("../Controllers/serverLoggerController");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");

serverLoggerRouter.get(
  "/",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  serverLoggerController.getAllLogs
);

module.exports = serverLoggerRouter;
