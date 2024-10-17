const express = require("express");
const router = express.Router();

const productRouter = require("./productRoute");
const categoryRouter = require("./categoryRoute");
const adminRouter = require("./adminRoutes");
const blogRouter = require("./blogRoutes");

router.use("/api/v1/product", productRouter);
router.use("/api/v1/category", categoryRouter);
router.use("/api/v1/admin", adminRouter);
router.use("/api/v1/blog", blogRouter);

module.exports = router;
