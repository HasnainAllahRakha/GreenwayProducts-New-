const express = require("express");
const permissionRouter = express.Router();
const permissionController = require("../Controllers/permissionController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");

permissionRouter.post(
  "/create",
  loggerMiddleware,
  verifyJwt,
  verifyRole("superAdmin"),
  permissionController.createPermission
);

permissionRouter.get(
  "/",
  loggerMiddleware,
  verifyJwt,
  verifyRole("superAdmin"),
  permissionController.getAllPermissions
);
permissionRouter.get(
  "/role/:role",
  loggerMiddleware,
  verifyJwt,
  verifyRole("superAdmin"),
  permissionController.getPermissionsByRole
);

permissionRouter.get(
  "/id/:id",
  loggerMiddleware,
  verifyJwt,
  verifyRole("superAdmin"),
  permissionController.getPermissionsById
);
permissionRouter.get(
  "/by-admin",
  loggerMiddleware,
  verifyJwt,
  permissionController.getPermissionsByAdminId
);

permissionRouter.patch(
  "/:id",
  loggerMiddleware,
  verifyJwt,
  verifyRole("superAdmin"),
  permissionController.updatePermission
);

permissionRouter.delete(
  "/:id",
  loggerMiddleware,
  verifyJwt,
  verifyRole("superAdmin"),
  permissionController.deletePermission
);

module.exports = permissionRouter;
