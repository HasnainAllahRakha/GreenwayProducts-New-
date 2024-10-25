const express = require("express");
const serverLoggerRouter = express.Router();
const serverLoggerController = require("../Controllers/serverLoggerController");

serverLoggerRouter.get("/", serverLoggerController.getAllLogs);

module.exports = serverLoggerRouter;
