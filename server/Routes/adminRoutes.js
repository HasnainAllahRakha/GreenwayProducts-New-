const express = require("express");
const adminRouter = express.Router();
const loggerMiddleware = require("../middlewares/logger.middleware");
const adminController = require("../Controllers/adminController");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");

adminRouter.post("/register", loggerMiddleware, adminController.registerAdmin);
adminRouter.get("/", loggerMiddleware, verifyJwt, adminController.getAllAdmins);
adminRouter.get(
  "/:id",
  loggerMiddleware,
  verifyJwt,
  adminController.getAdminById
);
adminRouter.patch(
  "/update/:id",
  loggerMiddleware,
  verifyJwt,
  adminController.updateAdmin
);
adminRouter.patch(
  "/update-role/:id",
  loggerMiddleware,
  verifyJwt,
  verifyRole("superAdmin"),
  adminController.updateAdminRole
);
adminRouter.delete(
  "/:id",
  loggerMiddleware,
  verifyJwt,
  verifyRole("superAdmin"),
  adminController.deleteAdmin
);
adminRouter.patch(
  "/change-password",
  verifyJwt,
  adminController.changeAdminPassword
);

module.exports = adminRouter;
