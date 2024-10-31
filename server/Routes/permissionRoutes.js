const express = require("express");
const permissionRouter = express.Router();
const permissionController = require("../Controllers/permissionController");
const loggerMiddleware = require("../middlewares/logger.middleware");

permissionRouter.post(
  "/create",
  loggerMiddleware,
  permissionController.createPermission
);

permissionRouter.get(
  "/",
  loggerMiddleware,
  permissionController.getAllPermissions
);

permissionRouter.get(
  "/:role",
  loggerMiddleware,
  permissionController.getPermissionsByRole
);
permissionRouter.patch(
  "/:id",
  loggerMiddleware,
  permissionController.updatePermission
);
permissionRouter.delete(
  "/:id",
  loggerMiddleware,
  permissionController.deletePermission
);

module.exports = permissionRouter;
