const express = require("express");
const adminRouter = express.Router();

const adminController = require("../Controllers/adminController");
adminRouter.post("/register", adminController.registerAdmin);
adminRouter.get("/", adminController.getAllAdmins);
adminRouter.get("/:id", adminController.getAdminById);
adminRouter.patch("/:id", adminController.updateAdmin);
adminRouter.delete("/:id", adminController.deleteAdmin);

module.exports = adminRouter;
