const express = require("express");
const partnerLogoRouter = express.Router();
const partnerLogoController = require("../Controllers/partnerLogoController");
const loggerMiddleware = require("../Middlewares/logger.middleware");
const upload = require("../Middlewares/partnerLogoMulter.middleware");
const { verifyJwt } = require("../Middlewares/verifyJwt.middleware");

partnerLogoRouter.post(
  "/create",
  verifyJwt,
  loggerMiddleware,
  upload.single("image"),
  partnerLogoController.createPartnerLogo
);
partnerLogoRouter.get("/", partnerLogoController.getAllPartnerLogos);

module.exports = partnerLogoRouter;
