const express = require("express");
const router = express.Router();

const productRouter = require("./productRoute");
const categoryRouter = require("./categoryRoute");
const adminRouter = require("./adminRoutes");
const blogRouter = require("./blogRoutes");
const quotationRouter = require("./quotationRoutes");

router.use("/api/v1/product", productRouter);
router.use("/api/v1/category", categoryRouter);
router.use("/api/v1/admin", adminRouter);
router.use("/api/v1/blog", blogRouter);
router.use("/api/v1/quotation", quotationRouter);

module.exports = router;
