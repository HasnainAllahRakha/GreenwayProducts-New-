const express = require("express");
const authRouter = express.Router();
const authController = require("../Controllers/authController");
const loggerMiddleware = require("../middlewares/logger.middleware");

authRouter.post("/login", loggerMiddleware, authController.loginAdmin);
authRouter.post("/forgot-password", authController.forgotPassword);
authRouter.post("/reset-password/:GWT_Token", authController.resetPassword);

module.exports = authRouter;
