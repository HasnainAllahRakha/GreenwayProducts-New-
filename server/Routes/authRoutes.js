const express = require("express");
const authRouter = express.Router();
const authController = require("../Controllers/authController");
const loggerMiddleware = require("../middlewares/logger.middleware");

authRouter.post("/login", loggerMiddleware, authController.loginAdmin);

module.exports = authRouter;
