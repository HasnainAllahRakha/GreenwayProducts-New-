const express = require("express");
const headingRouter = express.Router();
const headingController = require("../Controllers/headingController");

headingRouter.put("/update", headingController.updateHeading);
headingRouter.get("/", headingController.getHeading);

module.exports = headingRouter;
