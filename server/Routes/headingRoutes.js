const express = require("express");
const headingRouter = express.Router();
const headingController = require("../Controllers/headingController");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");

headingRouter.put("/update", verifyJwt, headingController.updateHeading);
headingRouter.get("/", headingController.getHeading);

module.exports = headingRouter;
