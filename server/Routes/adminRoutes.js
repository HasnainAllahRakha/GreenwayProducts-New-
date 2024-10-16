const express = require("express");
const adminRouter = express.Router();

const adminController = require("../Controllers/adminController");
adminRouter.post("/register", adminController.registerAdmin);

module.exports = adminRouter;
