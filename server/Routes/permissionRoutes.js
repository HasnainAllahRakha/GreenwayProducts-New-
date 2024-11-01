const express = require("express");
const permissionRouter = express.Router();
const permissionController = require("../Controllers/permissionController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");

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
  verifyJwt,
  verifyRole("superAdmin"),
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
