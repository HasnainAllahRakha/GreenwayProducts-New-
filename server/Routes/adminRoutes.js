const express = require("express");
const adminRouter = express.Router();

const adminController = require("../Controllers/adminController");
adminRouter.post("/register", adminController.registerAdmin);
adminRouter.get("/", adminController.getAllAdmins);
adminRouter.get("/:id", adminController.getAdminById);

module.exports = adminRouter;
