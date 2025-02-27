const express = require("express");
const partnerLogoRouter = express.Router();
const partnerLogoController = require("../Controllers/partnerLogoController");
const loggerMiddleware = require("../middlewares/logger.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");

partnerLogoRouter.post(
  "/create",
  verifyJwt,
  loggerMiddleware,
  partnerLogoController.createPartnerLogo
);

partnerLogoRouter.get("/", partnerLogoController.getAllPartnerLogos);
partnerLogoRouter.get("/:id", partnerLogoController.getPartnerLogoById);
partnerLogoRouter.patch(
  "/:id",
  verifyJwt,
  loggerMiddleware,
  partnerLogoController.updatePartnerLogo
);
partnerLogoRouter.delete(
  "/:id",
  verifyJwt,
  loggerMiddleware,
  partnerLogoController.deletePartnerLogo
);

module.exports = partnerLogoRouter;
