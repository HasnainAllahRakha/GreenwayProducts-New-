const express = require("express");
const permissionRouter = express.Router();
const permissionController = require("../Controllers/permissionController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");

permissionRouter.post(
  "/create",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  permissionController.createPermission
);

permissionRouter.get(
  "/",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  permissionController.getAllPermissions
);
permissionRouter.get(
  "/role/:role",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  permissionController.getPermissionsByRole
);

permissionRouter.get(
  "/id/:id",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  permissionController.getPermissionsById
);
permissionRouter.get(
  "/by-admin",
  verifyJwt,
  loggerMiddleware,
  permissionController.getPermissionsByAdminId
);

permissionRouter.patch(
  "/:id",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  permissionController.updatePermission
);

permissionRouter.delete(
  "/:id",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  permissionController.deletePermission
);

module.exports = permissionRouter;
