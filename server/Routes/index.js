const express = require("express");
const router = express.Router();

const productRouter = require("./productRoute");
const categoryRouter = require("./categoryRoute");
const adminRouter = require("./adminRoutes");
const blogRouter = require("./blogRoutes");
const quotationRouter = require("./quotationRoutes");
const CatalogRouter = require("./sendCatalogRoutes");
const authRouter = require("./authRoutes");
const PotentialCustomerRouter = require("./potentialCustomerRoutes");
const headingRouter = require("./headingRoutes");
const subCategoryRouter = require("./subCategoryRoute");
const countRouter = require("./counterRoutes");
const serverLoggerRouter = require("./serverLoggerRoutes");
const partnerLogoRouter = require("./partnerLogoRoutes");
const permissionRouter = require("./permissionRoutes");


//Event Route
const eventRouter = require("./eventRoutes");

router.use("/api/v1/product", productRouter);
router.use("/api/v1/category", categoryRouter);
router.use("/api/v1/admin", adminRouter);
router.use("/api/v1/blog", blogRouter);
router.use("/api/v1/quotation", quotationRouter);
router.use("/api/v1/catalog", CatalogRouter);
router.use("/api/v1/auth", authRouter);
router.use("/api/v1/potential-customer", PotentialCustomerRouter);
router.use("/api/v1/heading", headingRouter);
router.use("/api/v1/sub-category", subCategoryRouter);
router.use("/api/v1/count", countRouter);
router.use("/api/v1/server-logger", serverLoggerRouter);
router.use("/api/v1/partner-logo", partnerLogoRouter);
router.use("/api/v1/permission", permissionRouter);
router.use("/api/v1/event", eventRouter);


module.exports = router;
