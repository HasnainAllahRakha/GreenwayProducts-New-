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
  verifyJwt,
  loggerMiddleware,
  adminController.getAdminById
);
adminRouter.patch(
  "/update/:id",
  verifyJwt,
  loggerMiddleware,
  adminController.updateAdmin
);
adminRouter.patch(
  "/update-role/:id",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  adminController.updateAdminRole
);
adminRouter.delete(
  "/:id",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  adminController.deleteAdmin
);
adminRouter.patch(
  "/change-password",
  verifyJwt,
  loggerMiddleware,
  adminController.changeAdminPassword
);

module.exports = adminRouter;
