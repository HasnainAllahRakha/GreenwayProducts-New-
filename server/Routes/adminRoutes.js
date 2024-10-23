const express = require("express");
const adminRouter = express.Router();
const loggerMiddleware = require("../middlewares/logger.middleware");

const adminController = require("../Controllers/adminController");
adminRouter.post("/register", loggerMiddleware, adminController.registerAdmin);
adminRouter.get("/", loggerMiddleware, adminController.getAllAdmins);
adminRouter.get("/:id", loggerMiddleware, adminController.getAdminById);
adminRouter.patch("/:id", loggerMiddleware, adminController.updateAdmin);
adminRouter.delete("/:id", loggerMiddleware, adminController.deleteAdmin);

module.exports = adminRouter;
