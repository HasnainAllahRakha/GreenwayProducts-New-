const express = require("express");
const authRouter = express.Router();
const authController = require("../Controllers/authController");
const loggerMiddleware = require("../middlewares/logger.middleware");

authRouter.post("/login", loggerMiddleware, authController.loginAdmin);
authRouter.post(
  "/forgot-password",
  loggerMiddleware,
  authController.forgotPassword
);
authRouter.post(
  "/reset-password/:token",
  loggerMiddleware,
  authController.resetPassword
);

module.exports = authRouter;
