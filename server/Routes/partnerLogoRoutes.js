const express = require("express");
const partnerLogoRouter = express.Router();
const partnerLogoController = require("../Controllers/partnerLogoController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const upload = require("../middlewares/partnerLogoMulter.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");

partnerLogoRouter.post(
  "/create",
  verifyJwt,
  loggerMiddleware,
  upload.single("image"),
  partnerLogoController.createPartnerLogo
);
partnerLogoRouter.get("/", partnerLogoController.getAllPartnerLogos);

module.exports = partnerLogoRouter;
