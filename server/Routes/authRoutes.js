const express = require("express");
const authRouter = express.Router();
const authController = require("../Controllers/authController");

authRouter.post("/login", authController.loginAdmin);

module.exports = authRouter;
