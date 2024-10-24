const express = require("express");
const countRouter = express.Router();
const countController = require("../Controllers/countController");

countRouter.get("/", countController.getAllCounts);

module.exports = countRouter;
