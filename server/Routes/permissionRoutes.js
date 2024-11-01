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
  "/role/:role",
  loggerMiddleware,
  permissionController.getPermissionsByRole
);

permissionRouter.get(
  "/id/:id",
  loggerMiddleware,
  permissionController.getPermissionsById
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
