const express = require("express");
const partnerLogoRouter = express.Router();
const partnerLogoController = require("../Controllers/partnerLogoController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const upload = require("../middlewares/partnerLogoMulter.middleware");

partnerLogoRouter.post(
  "/create",
  loggerMiddleware,
  upload.single("image"),
  partnerLogoController.createPartnerLogo
);
partnerLogoRouter.get(
  "/",
  loggerMiddleware,
  partnerLogoController.getAllPartnerLogos
);

module.exports = partnerLogoRouter;
