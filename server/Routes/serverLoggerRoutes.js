const express = require("express");
const serverLoggerRouter = express.Router();
const serverLoggerController = require("../Controllers/serverLoggerController");
const { verifyRole } = require("../middlewares/verifyRole.middleware");

serverLoggerRouter.get(
  "/",
  verifyJwt,
  verifyRole("superAdmin"),
  serverLoggerController.getAllLogs
);

module.exports = serverLoggerRouter;
