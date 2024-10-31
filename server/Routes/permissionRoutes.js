const express = require("express");
const permissionRouter = express.Router();
const permissionController = require("../Controllers/permissionController");
const loggerMiddleware = require("../middlewares/logger.middleware");

permissionRouter.post(
  "/create",
  loggerMiddleware,
  permissionController.createPermission
);

module.exports = permissionRouter;
